import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, timer, switchMap, takeWhile, tap } from 'rxjs';
import { environment } from '../../../../environments/environment';
import {
  SuccessResponse,
  FamilyGroupForUserResponse,
  FamilyGroupDetailsResponse,
  AsyncRequestAcceptedResponse,
  AsyncRequestStatusResponse
} from '../../../models/api-responses.model';
import { familyState } from '../../../state/family.state';

@Injectable({ providedIn: 'root' })
export class FamilyService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.apiUrl;

  getMyFamilyGroup(steamId: string): Observable<SuccessResponse<FamilyGroupForUserResponse>> {
    const params = new HttpParams().set('steamId', steamId);
    return this.http.get<SuccessResponse<FamilyGroupForUserResponse>>(
      `${this.baseUrl}/api/v1/family/my-group`,
      { params }
    );
  }

  getFamilyDetails(familyGroupId: string): Observable<SuccessResponse<FamilyGroupDetailsResponse>> {
    return this.http.get<SuccessResponse<FamilyGroupDetailsResponse>>(
      `${this.baseUrl}/api/v1/family`,
      {
        headers: { 'X-Family-Id': familyGroupId }
      }
    );
  }

  initiateSharedLibrary(
    familyGroupId: string,
    steamId: string,
    page = 0,
    pageSize = 20
  ): Observable<SuccessResponse<AsyncRequestAcceptedResponse>> {
    const params = new HttpParams()
      .set('steamId', steamId)
      .set('page', page.toString())
      .set('size', pageSize.toString());

    return this.http.get<SuccessResponse<AsyncRequestAcceptedResponse>>(
      `${this.baseUrl}/api/v1/family/${familyGroupId}/shared-library`,
      { params }
    );
  }

  getRequestStatus(requestId: string): Observable<SuccessResponse<AsyncRequestStatusResponse>> {
    return this.http.get<SuccessResponse<AsyncRequestStatusResponse>>(
      `${this.baseUrl}/api/v1/family/status/${requestId}`
    );
  }

  pollRequestStatus(requestId: string, intervalMs = 2000): Observable<SuccessResponse<AsyncRequestStatusResponse>> {
    return timer(0, intervalMs).pipe(
      switchMap(() => this.getRequestStatus(requestId)),
      tap(response => {
        if (response.success) {
          familyState.setAsyncStatus(response.data.status);
        }
      }),
      takeWhile(
        response =>
          response.success &&
          (response.data.status === 'PENDING' || response.data.status === 'PROCESSING'),
        true
      )
    );
  }
}
