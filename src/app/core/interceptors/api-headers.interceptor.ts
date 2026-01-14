import { HttpInterceptorFn, HttpRequest, HttpHandlerFn } from '@angular/common/http';
import { settingsState } from '../../state/settings.state';
import { environment } from '../../../environments/environment';

export const apiHeadersInterceptor: HttpInterceptorFn = (
  req: HttpRequest<unknown>,
  next: HttpHandlerFn
) => {
  if (!req.url.startsWith(environment.apiUrl)) {
    return next(req);
  }

  const settings = settingsState.settings();

  let headers = req.headers;

  if (settings.apiKey) {
    headers = headers.set('X-API-KEY', settings.apiKey);
  }

  if (settings.accessToken) {
    headers = headers.set('X-Steam-Access-Token', settings.accessToken);
  }

  if (settings.steamId) {
    headers = headers.set('X-Steam-Id', settings.steamId);
  }

  const clonedRequest = req.clone({ headers });
  return next(clonedRequest);
};
