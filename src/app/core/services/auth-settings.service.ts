import { Injectable, inject, computed } from '@angular/core';
import { StorageService } from './storage.service';
import { settingsState } from '../../state/settings.state';
import { UserSettings } from '../../models/settings.model';

const SETTINGS_KEY = 'steam-family-lens-settings';

@Injectable({ providedIn: 'root' })
export class AuthSettingsService {
  private readonly storage = inject(StorageService);

  readonly settings = settingsState.settings;
  readonly isConfigured = settingsState.isConfigured;
  readonly steamId = settingsState.steamId;
  readonly accessToken = settingsState.accessToken;
  readonly apiKey = settingsState.apiKey;

  constructor() {
    this.loadSettings();
  }

  private loadSettings(): void {
    const saved = this.storage.get<UserSettings>(SETTINGS_KEY);
    if (saved) {
      settingsState.setSettings(saved);
    }
  }

  saveSettings(settings: UserSettings): void {
    this.storage.set(SETTINGS_KEY, settings);
    settingsState.setSettings(settings);
  }

  clearSettings(): void {
    this.storage.remove(SETTINGS_KEY);
    settingsState.clearSettings();
  }
}
