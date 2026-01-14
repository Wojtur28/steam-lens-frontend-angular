import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import {SuccessResponse, DashboardStatisticResponse, RecentPlayedGame} from '../../../models/api-responses.model';

@Injectable({ providedIn: 'root' })
export class DashboardService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.apiUrl;

  getDashboard(steamId: string): Observable<SuccessResponse<DashboardStatisticResponse>> {
    return this.http.get<SuccessResponse<DashboardStatisticResponse>>(
      `${this.baseUrl}/api/v1/players/${steamId}/dashboard`
    );
  }


}

function mapGame(rawGame: any): RecentPlayedGame {
  return {
    name: rawGame.name,
    imgIconUrl: rawGame.img_icon_url,
    playtimeForeverHours: rawGame.playtime_forever_hours,
    playtimeForeverMinutes: rawGame.playtime_forever_minutes,
    playtime2WeeksHours: rawGame.playtime_2weeks_hours,
    playtime2WeeksMinutes: rawGame.playtime_2weeks_minutes
  };
}

export function mapDashboardResponse(raw: any): DashboardStatisticResponse {
  return {
    total_last_2weeks_playtime: {
      total_last_2weeks_playtime_hours: raw.total_last_2weeks_playtime.total_last_2weeks_playtime_hours,
      total_last_2weeks_playtime_minutes: raw.total_last_2weeks_playtime.total_last_2weeks_playtime_minutes
    },
    number_of_recent_played_games: raw.number_of_recent_played_games,
    recent_played_games: (raw.recent_played_games || []).map(mapGame)
  };
}
