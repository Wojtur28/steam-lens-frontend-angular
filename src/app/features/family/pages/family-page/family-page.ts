import { Component, inject, OnInit, OnDestroy, signal } from '@angular/core';
import { Subscription } from 'rxjs';
import { FamilyService } from '../../services/family.service';
import { PlayerService } from '../../../overview/services/player.service';
import { AuthSettingsService } from '../../../../core/services/auth-settings.service';
import { FamilyMembersComponent } from '../../components/family-members/family-members';
import { SharedLibraryComponent } from '../../components/shared-library/shared-library';
import { LoadingSpinnerComponent } from '../../../../shared/components/loading-spinner/loading-spinner';
import { familyState } from '../../../../state/family.state';
import { mapFamilyFromResponse, mapFamilyMemberFromResponse, FamilyMember } from '../../../../models/family.model';
import { mapPlayerFromResponse } from '../../../../models/player.model';

@Component({
  selector: 'app-family-page',
  standalone: true,
  imports: [FamilyMembersComponent, SharedLibraryComponent, LoadingSpinnerComponent],
  templateUrl: './family-page.html',
  styleUrl: './family-page.css'
})
export class FamilyPage implements OnInit, OnDestroy {
  private readonly familyService = inject(FamilyService);
  private readonly playerService = inject(PlayerService);
  private readonly authSettings = inject(AuthSettingsService);

  private pollingSubscription?: Subscription;

  readonly family = familyState.family;
  readonly sharedLibrary = familyState.sharedLibrary;
  readonly loading = familyState.loading;
  readonly error = familyState.error;
  readonly isPolling = familyState.isPolling;
  readonly asyncStatus = familyState.asyncStatus;

  readonly familyGroupId = signal<string | null>(null);

  ngOnInit(): void {
    this.loadFamily();
  }

  ngOnDestroy(): void {
    this.pollingSubscription?.unsubscribe();
  }

  private loadFamily(): void {
    const steamId = this.authSettings.steamId();
    if (!steamId) {
      familyState.setError('Steam ID not configured');
      return;
    }

    familyState.setLoading(true);

    this.familyService.getMyFamilyGroup(steamId).subscribe({
      next: response => {
        if (response.success && response.data.family_groupid) {
          const familyGroupId = response.data.family_groupid;
          this.familyGroupId.set(familyGroupId);
          this.loadFamilyDetails(familyGroupId);
        } else {
          familyState.setError('No family group found');
          familyState.setLoading(false);
        }
      },
      error: err => {
        familyState.setError(err.message || 'Failed to load family group');
      }
    });
  }

  private loadFamilyDetails(familyGroupId: string): void {
    this.familyService.getFamilyDetails(familyGroupId).subscribe({
      next: response => {
        if (response.success) {
          const family = mapFamilyFromResponse(familyGroupId, response.data);
          familyState.setFamily(family);
          this.loadMemberDetails(family.members);
        }
        familyState.setLoading(false);
      },
      error: err => {
        familyState.setError(err.message || 'Failed to load family details');
      }
    });
  }

  private loadMemberDetails(members: FamilyMember[]): void {
    const steamIds = members.map(m => m.steamId);
    if (steamIds.length === 0) return;

    this.playerService.getPlayerSummaries(steamIds).subscribe({
      next: response => {
        if (response.success) {
          const players = response.data.response.players.map(mapPlayerFromResponse);
          const currentFamily = this.family();
          if (currentFamily) {
            const updatedMembers = currentFamily.members.map(member => {
              const player = players.find(p => p.steamId === member.steamId);
              return player ? { ...member, player } : member;
            });
            familyState.setFamily({ ...currentFamily, members: updatedMembers });
          }
        }
      },
      error: () => {
        // Silently fail - member details are optional
      }
    });
  }

  loadSharedLibrary(page = 0): void {
    const familyGroupId = this.familyGroupId();
    const steamId = this.authSettings.steamId();

    if (!familyGroupId || !steamId) return;

    familyState.clearSharedLibrary();
    familyState.setLoading(true);

    this.familyService.initiateSharedLibrary(familyGroupId, steamId, page).subscribe({
      next: response => {
        if (response.success) {
          familyState.setAsyncRequest(response.data.requestId);
          this.startPolling(response.data.requestId);
        }
      },
      error: err => {
        familyState.setError(err.message || 'Failed to initiate shared library request');
      }
    });
  }

  onSharedLibraryPageChange(page: number): void {
    this.loadSharedLibrary(page);
  }

  private startPolling(requestId: string): void {
    this.pollingSubscription?.unsubscribe();

    this.pollingSubscription = this.familyService.pollRequestStatus(requestId).subscribe({
      next: response => {
        if (response.success) {
          if (response.data.status === 'COMPLETED' && response.data.result) {
            familyState.setSharedLibrary(response.data.result);
          } else if (response.data.status === 'FAILED') {
            familyState.setError(response.data.errorMessage || 'Request failed');
          }
        }
      },
      error: err => {
        familyState.setError(err.message || 'Polling failed');
      }
    });
  }

  retry(): void {
    familyState.clear();
    this.loadFamily();
  }
}
