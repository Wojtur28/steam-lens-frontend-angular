import { signal, computed } from '@angular/core';
import { Game } from '../models/game.model';
import { PaginationMeta } from '../models/api-responses.model';

const DEFAULT_PAGINATION: PaginationMeta = {
  page: 0,
  pageSize: 20,
  totalPages: 0,
  totalItems: 0
};

const _games = signal<Game[]>([]);
const _loading = signal<boolean>(false);
const _error = signal<string | null>(null);
const _pagination = signal<PaginationMeta>(DEFAULT_PAGINATION);

export const gamesState = {
  games: _games.asReadonly(),
  loading: _loading.asReadonly(),
  error: _error.asReadonly(),
  pagination: _pagination.asReadonly(),

  hasGames: computed(() => _games().length > 0),
  currentPage: computed(() => _pagination().page),
  totalPages: computed(() => _pagination().totalPages),
  totalItems: computed(() => _pagination().totalItems),

  setGames: (games: Game[], meta: PaginationMeta) => {
    _games.set(games);
    _pagination.set(meta);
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
    _games.set([]);
    _pagination.set(DEFAULT_PAGINATION);
    _error.set(null);
    _loading.set(false);
  }
};
