import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { PagedResponse, GameResponse } from '../../../models/api-responses.model';

@Injectable({ providedIn: 'root' })
export class GamesService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.apiUrl;

  getGames(
    steamId: string,
    page = 0,
    pageSize = 20
  ): Observable<PagedResponse<GameResponse[]>> {
    const params = new HttpParams()
      .set('page', page.toString())
      .set('size', pageSize.toString());

    return this.http.get<PagedResponse<GameResponse[]>>(
      `${this.baseUrl}/api/v1/players/${steamId}/games`,
      { params }
    );
  }
}
