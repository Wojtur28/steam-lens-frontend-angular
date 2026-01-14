import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthSettingsService } from '../services/auth-settings.service';

export const settingsConfiguredGuard: CanActivateFn = () => {
  const authSettings = inject(AuthSettingsService);
  const router = inject(Router);

  if (authSettings.isConfigured()) {
    return true;
  }

  return router.createUrlTree(['/settings']);
};
