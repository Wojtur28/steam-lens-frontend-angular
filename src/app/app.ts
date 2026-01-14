import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './layout/header/header';
import { AuthSettingsService } from './core/services/auth-settings.service';
import { PlayerService } from './features/overview/services/player.service';
import { userState } from './state/user.state';
import { mapPlayerFromResponse } from './models/player.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  private readonly authSettings = inject(AuthSettingsService);
  private readonly playerService = inject(PlayerService);

  ngOnInit(): void {
    this.loadCurrentUser();
  }

  private loadCurrentUser(): void {
    const steamId = this.authSettings.steamId();
    if (!steamId) return;

    userState.setLoading(true);
    this.playerService.getPlayerSummaries([steamId]).subscribe({
      next: response => {
        if (response.success && response.data.response.players.length > 0) {
          const player = mapPlayerFromResponse(response.data.response.players[0]);
          userState.setUser(player);
        } else {
          userState.setLoading(false);
        }
      },
      error: err => {
        userState.setError(err.message || 'Failed to load user');
      }
    });
  }
}
