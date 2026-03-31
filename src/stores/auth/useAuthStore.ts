import { jwtDecode } from 'jwt-decode';
import { create } from 'zustand';

import * as tokenService from '@/services/auth/token.service';
import type { DecodedToken } from '@/types/auth.types';

interface AuthState {
  token: string | null;
  decodedToken: DecodedToken | null;
  hydrated: boolean;
  /** True when token exists and is not expired */
  isAuthenticated: boolean;
  setTokenFromRaw: (rawToken: string) => void;
  clear: () => void;
  hydrate: () => Promise<void>;
}

function isTokenExpired(decoded: DecodedToken): boolean {
  const now = Math.floor(Date.now() / 1000);
  return decoded.exp < now;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  token: null,
  decodedToken: null,
  hydrated: false,
  isAuthenticated: false,

  setTokenFromRaw: (rawToken: string) => {
    const decodedToken = jwtDecode<DecodedToken>(rawToken);
    if (isTokenExpired(decodedToken)) {
      get().clear();
      return;
    }
    set({
      token: rawToken,
      decodedToken,
      isAuthenticated: true,
    });
  },

  clear: () => {
    set({
      token: null,
      decodedToken: null,
      isAuthenticated: false,
    });
  },

  hydrate: async () => {
    const raw = await tokenService.getToken();
    if (!raw) {
      set({ hydrated: true, isAuthenticated: false });
      return;
    }
    try {
      const decodedToken = jwtDecode<DecodedToken>(raw);
      if (isTokenExpired(decodedToken)) {
        await tokenService.deleteToken();
        set({
          hydrated: true,
          token: null,
          decodedToken: null,
          isAuthenticated: false,
        });
        return;
      }
      set({
        hydrated: true,
        token: raw,
        decodedToken,
        isAuthenticated: true,
      });
    } catch {
      await tokenService.deleteToken();
      set({
        hydrated: true,
        token: null,
        decodedToken: null,
        isAuthenticated: false,
      });
    }
  },
}));
