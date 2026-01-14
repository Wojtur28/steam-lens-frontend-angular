import { Component, input, computed } from '@angular/core';
import { StatCardComponent } from '../../../../shared/components/stat-card/stat-card';
import { DashboardStatisticResponse } from '../../../../models/api-responses.model';

@Component({
  selector: 'app-dashboard-stats',
  standalone: true,
  imports: [StatCardComponent],
  templateUrl: './dashboard-stats.html',
  styleUrl: './dashboard-stats.css'
})
export class DashboardStatsComponent {
  readonly stats = input.required<DashboardStatisticResponse>();

  readonly totalPlaytimeFormatted = computed(() => {
    const playtime = this.stats().total_last_2weeks_playtime;
    if (playtime.total_last_2weeks_playtime_hours > 0) {
      return `${playtime.total_last_2weeks_playtime_hours}h ${playtime.total_last_2weeks_playtime_minutes}m`;
    }
    return `${playtime.total_last_2weeks_playtime_minutes}m`;
  });
}
