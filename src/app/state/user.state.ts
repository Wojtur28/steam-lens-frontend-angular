import { signal, computed } from '@angular/core';
import { SteamPlayer } from '../models/player.model';

const _currentUser = signal<SteamPlayer | null>(null);
const _loading = signal<boolean>(false);
const _error = signal<string | null>(null);

export const userState = {
  currentUser: _currentUser.asReadonly(),
  loading: _loading.asReadonly(),
  error: _error.asReadonly(),

  avatarUrl: computed(() => _currentUser()?.avatarFull ?? null),
  displayName: computed(() => _currentUser()?.personaName ?? 'User'),
  isLoaded: computed(() => _currentUser() !== null),

  setUser: (user: SteamPlayer) => {
    _currentUser.set(user);
    _error.set(null);
    _loading.set(false);
  },

  setLoading: (loading: boolean) => {
    _loading.set(loading);
  },

  setError: (error: string) => {
    _error.set(error);
    _loading.set(false);
  },

  clear: () => {
    _currentUser.set(null);
    _error.set(null);
    _loading.set(false);
  }
};
