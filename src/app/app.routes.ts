import { Routes } from '@angular/router';
import { settingsConfiguredGuard } from './core/guards/settings-configured.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'overview',
    pathMatch: 'full'
  },
  {
    path: 'overview',
    loadComponent: () =>
      import('./features/overview/pages/overview-page/overview-page').then(
        m => m.OverviewPage
      ),
    canActivate: [settingsConfiguredGuard],
    title: 'Overview - Steam Family Lens'
  },
  {
    path: 'games',
    loadComponent: () =>
      import('./features/games/pages/games-page/games-page').then(
        m => m.GamesPage
      ),
    canActivate: [settingsConfiguredGuard],
    title: 'Games - Steam Family Lens'
  },
  {
    path: 'family',
    loadComponent: () =>
      import('./features/family/pages/family-page/family-page').then(
        m => m.FamilyPage
      ),
    canActivate: [settingsConfiguredGuard],
    title: 'Family - Steam Family Lens'
  },
  {
    path: 'settings',
    loadComponent: () =>
      import('./features/settings/pages/settings-page/settings-page').then(
        m => m.SettingsPage
      ),
    title: 'Settings - Steam Family Lens'
  },
  {
    path: '**',
    redirectTo: 'overview'
  }
];
