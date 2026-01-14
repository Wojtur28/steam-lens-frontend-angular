import { Component, input } from '@angular/core';
import { Game } from '../../../models/game.model';
import { PlaytimePipe } from '../../pipes/playtime.pipe';

@Component({
  selector: 'app-game-card',
  standalone: true,
  imports: [PlaytimePipe],
  templateUrl: './game-card.html',
  styleUrl: './game-card.css'
})
export class GameCardComponent {
  readonly game = input.required<Game>();

  onImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="460" height="215" viewBox="0 0 460 215"%3E%3Crect fill="%23242c35" width="460" height="215"/%3E%3Ctext fill="%235f6368" font-family="sans-serif" font-size="14" x="50%25" y="50%25" text-anchor="middle" dominant-baseline="middle"%3ENo Image%3C/text%3E%3C/svg%3E';
  }
}
