import { Component, input } from '@angular/core';
import { Game } from '../../../../models/game.model';
import { GameCardComponent } from '../../../../shared/components/game-card/game-card';

@Component({
  selector: 'app-games-grid',
  standalone: true,
  imports: [GameCardComponent],
  templateUrl: './games-grid.html',
  styleUrl: './games-grid.css'
})
export class GamesGridComponent {
  readonly games = input.required<Game[]>();
}
