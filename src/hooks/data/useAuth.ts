import { useCallback, useState } from 'react';

import * as authService from '@/services/auth/auth.service';
import type { LoginInput, RegisterInput } from '@/types/auth.types';

export function useAuth() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = useCallback(async (input: LoginInput) => {
    setLoading(true);
    setError(null);
    try {
      await authService.login(input);
    } catch (e) {
      const message =
        e instanceof Error ? e.message : 'No se pudo iniciar sesión';
      setError(message);
      throw e;
    } finally {
      setLoading(false);
    }
  }, []);

  const register = useCallback(async (input: RegisterInput) => {
    setLoading(true);
    setError(null);
    try {
      await authService.register(input);
    } catch (e) {
      const message = e instanceof Error ? e.message : 'No se pudo registrar';
      setError(message);
      throw e;
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    setLoading(true);
    try {
      await authService.logout();
    } finally {
      setLoading(false);
    }
  }, []);

  return { login, register, logout, loading, error, setError };
}
