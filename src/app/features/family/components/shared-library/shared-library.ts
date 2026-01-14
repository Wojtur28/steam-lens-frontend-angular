import { Component, input, output, computed } from '@angular/core';
import { SharedLibraryPriceResponse, OwnerGameValue } from '../../../../models/api-responses.model';
import { StatCardComponent } from '../../../../shared/components/stat-card/stat-card';
import { PaginationComponent } from '../../../../shared/components/pagination/pagination';

@Component({
  selector: 'app-shared-library',
  standalone: true,
  imports: [StatCardComponent, PaginationComponent],
  templateUrl: './shared-library.html',
  styleUrl: './shared-library.css'
})
export class SharedLibraryComponent {
  readonly library = input.required<SharedLibraryPriceResponse>();
  readonly pageChange = output<number>();

  readonly currentPage = computed(() => this.library().games.meta.page);
  readonly totalPages = computed(() => this.library().games.meta.totalPages);

  private readonly ownersMap = computed(() => {
    const map = new Map<string, OwnerGameValue>();
    for (const owner of this.library().owners) {
      map.set(owner.steamId, owner);
    }
    return map;
  });

  getGameOwners(ownerSteamIds: string[]): OwnerGameValue[] {
    const map = this.ownersMap();
    return ownerSteamIds
      .map(steamId => map.get(steamId))
      .filter((owner): owner is OwnerGameValue => owner !== undefined);
  }

  onPageChange(page: number): void {
    this.pageChange.emit(page);
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  }
}
