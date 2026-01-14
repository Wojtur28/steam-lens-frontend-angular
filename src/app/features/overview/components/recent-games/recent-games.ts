import { Component, input } from '@angular/core';
import { RecentPlayedGame } from '../../../../models/api-responses.model';

@Component({
  selector: 'app-recent-games',
  standalone: true,
  templateUrl: './recent-games.html',
  styleUrl: './recent-games.css'
})
export class RecentGamesComponent {
  readonly games = input.required<RecentPlayedGame[]>();

  getIconUrl(imgIconUrl: string): string {
    return imgIconUrl || '';
  }

  formatPlaytime(hours: number, minutes: number): string {
    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
  }
}
