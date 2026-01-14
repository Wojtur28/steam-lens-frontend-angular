import { signal, computed } from '@angular/core';
import { UserSettings, EMPTY_SETTINGS } from '../models/settings.model';

const _settings = signal<UserSettings>(EMPTY_SETTINGS);

export const settingsState = {
  settings: _settings.asReadonly(),

  steamId: computed(() => _settings().steamId),
  accessToken: computed(() => _settings().accessToken),
  apiKey: computed(() => _settings().apiKey),

  isConfigured: computed(() => {
    const s = _settings();
    return !!(s.steamId && s.accessToken && s.apiKey);
  }),

  updateSettings: (settings: Partial<UserSettings>) => {
    _settings.update(current => ({ ...current, ...settings }));
  },

  setSettings: (settings: UserSettings) => {
    _settings.set(settings);
  },

  clearSettings: () => {
    _settings.set(EMPTY_SETTINGS);
  }
};
