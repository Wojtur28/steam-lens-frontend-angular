import { Component, inject, OnInit } from '@angular/core';
import { GamesService } from '../../services/games.service';
import { AuthSettingsService } from '../../../../core/services/auth-settings.service';
import { GamesGridComponent } from '../../components/games-grid/games-grid';
import { PaginationComponent } from '../../../../shared/components/pagination/pagination';
import { LoadingSpinnerComponent } from '../../../../shared/components/loading-spinner/loading-spinner';
import { gamesState } from '../../../../state/games.state';
import { mapGameFromResponse } from '../../../../models/game.model';

@Component({
  selector: 'app-games-page',
  standalone: true,
  imports: [GamesGridComponent, PaginationComponent, LoadingSpinnerComponent],
  templateUrl: './games-page.html',
  styleUrl: './games-page.css'
})
export class GamesPage implements OnInit {
  private readonly gamesService = inject(GamesService);
  private readonly authSettings = inject(AuthSettingsService);

  readonly games = gamesState.games;
  readonly loading = gamesState.loading;
  readonly error = gamesState.error;
  readonly pagination = gamesState.pagination;
  readonly currentPage = gamesState.currentPage;
  readonly totalPages = gamesState.totalPages;
  readonly totalItems = gamesState.totalItems;

  ngOnInit(): void {
    if (!gamesState.hasGames()) {
      this.loadGames(0);
    }
  }

  loadGames(page: number): void {
    const steamId = this.authSettings.steamId();
    if (!steamId) return;

    gamesState.setLoading(true);

    this.gamesService.getGames(steamId, page).subscribe({
      next: response => {
        if (response.success) {
          const games = response.data.map(mapGameFromResponse);
          gamesState.setGames(games, response.meta);
        }
      },
      error: err => {
        gamesState.setError(err.message || 'Failed to load games');
      }
    });
  }

  onPageChange(page: number): void {
    this.loadGames(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  retry(): void {
    this.loadGames(this.currentPage());
  }
}
