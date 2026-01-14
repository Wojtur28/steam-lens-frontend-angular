import { signal, computed } from '@angular/core';
import { Family } from '../models/family.model';
import {
  SharedLibraryPriceResponse,
  RequestStatus
} from '../models/api-responses.model';

const _family = signal<Family | null>(null);
const _sharedLibrary = signal<SharedLibraryPriceResponse | null>(null);
const _loading = signal<boolean>(false);
const _error = signal<string | null>(null);
const _asyncRequestId = signal<string | null>(null);
const _asyncStatus = signal<RequestStatus | null>(null);

export const familyState = {
  family: _family.asReadonly(),
  sharedLibrary: _sharedLibrary.asReadonly(),
  loading: _loading.asReadonly(),
  error: _error.asReadonly(),
  asyncRequestId: _asyncRequestId.asReadonly(),
  asyncStatus: _asyncStatus.asReadonly(),

  hasFamily: computed(() => _family() !== null),
  familyName: computed(() => _family()?.name ?? ''),
  members: computed(() => _family()?.members ?? []),
  isPolling: computed(() =>
    _asyncStatus() === 'PENDING' || _asyncStatus() === 'PROCESSING'
  ),

  setFamily: (family: Family) => {
    _family.set(family);
    _error.set(null);
  },

  setSharedLibrary: (library: SharedLibraryPriceResponse) => {
    _sharedLibrary.set(library);
    _asyncStatus.set('COMPLETED');
    _loading.set(false);
  },

  setAsyncRequest: (requestId: string) => {
    _asyncRequestId.set(requestId);
    _asyncStatus.set('PENDING');
  },

  setAsyncStatus: (status: RequestStatus) => {
    _asyncStatus.set(status);
  },

  setLoading: (loading: boolean) => {
    _loading.set(loading);
  },

  setError: (error: string) => {
    _error.set(error);
    _loading.set(false);
    _asyncStatus.set('FAILED');
  },

  clearSharedLibrary: () => {
    _sharedLibrary.set(null);
    _asyncRequestId.set(null);
    _asyncStatus.set(null);
  },

  clear: () => {
    _family.set(null);
    _sharedLibrary.set(null);
    _loading.set(false);
    _error.set(null);
    _asyncRequestId.set(null);
    _asyncStatus.set(null);
  }
};
