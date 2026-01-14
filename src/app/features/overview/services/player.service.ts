import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { SuccessResponse, SteamPlayerSummariesResponse } from '../../../models/api-responses.model';

@Injectable({ providedIn: 'root' })
export class PlayerService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.apiUrl;

  getPlayerSummaries(steamIds: string[]): Observable<SuccessResponse<SteamPlayerSummariesResponse>> {
    const params = new HttpParams().set('steamids', steamIds.join(','));
    return this.http.get<SuccessResponse<SteamPlayerSummariesResponse>>(
      `${this.baseUrl}/api/v1/players/summaries`,
      { params }
    );
  }
}
