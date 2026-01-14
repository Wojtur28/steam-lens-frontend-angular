import { Component, inject, OnInit, signal } from '@angular/core';
import {DashboardService, mapDashboardResponse} from '../../services/dashboard.service';
import { AuthSettingsService } from '../../../../core/services/auth-settings.service';
import { DashboardStatsComponent } from '../../components/dashboard-stats/dashboard-stats';
import { RecentGamesComponent } from '../../components/recent-games/recent-games';
import { LoadingSpinnerComponent } from '../../../../shared/components/loading-spinner/loading-spinner';
import { DashboardStatisticResponse } from '../../../../models/api-responses.model';

@Component({
  selector: 'app-overview-page',
  standalone: true,
  imports: [DashboardStatsComponent, RecentGamesComponent, LoadingSpinnerComponent],
  templateUrl: './overview-page.html',
  styleUrl: './overview-page.css'
})
export class OverviewPage implements OnInit {
  private readonly dashboardService = inject(DashboardService);
  private readonly authSettings = inject(AuthSettingsService);

  readonly loading = signal(true);
  readonly error = signal<string | null>(null);
  readonly dashboard = signal<DashboardStatisticResponse | null>(null);

  ngOnInit(): void {
    this.loadDashboard();
  }

  private loadDashboard(): void {
    const steamId = this.authSettings.steamId();
    if (!steamId) {
      this.error.set('Steam ID not configured');
      this.loading.set(false);
      return;
    }

    this.loading.set(true);
    this.dashboardService.getDashboard(steamId).subscribe({
      next: response => {
        if (response.success) {
          const cleanData = mapDashboardResponse(response.data);
          this.dashboard.set(cleanData);
        }
        this.loading.set(false);
      },
      error: err => {
        this.error.set(err.message || 'Failed to load dashboard');
        this.loading.set(false);
      }
    });
  }

  retry(): void {
    this.error.set(null);
    this.loadDashboard();
  }
}
