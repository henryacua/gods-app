import type { FetchResult } from '@apollo/client';
import { CombinedGraphQLErrors } from '@apollo/client/errors';

import { Role } from '@/constants/roles';
import { apolloClient } from '@/services/apollo-client';
import * as tokenService from '@/services/auth/token.service';
import {
  ADD_NEW_USER,
  LOGIN,
  REFRESH_TOKEN,
} from '@/services/graphql/auth.operations';
import { useAuthStore } from '@/stores/auth/useAuthStore';
import type { LoginInput, RegisterInput } from '@/types/auth.types';

function messageFromApollo(err: unknown, fallback: string): string {
  if (CombinedGraphQLErrors.is(err)) {
    const first = err.errors[0];
    const ext = first?.extensions?.originalError as
      | { message?: string | string[] }
      | undefined;
    const orig = ext?.message;
    if (Array.isArray(orig) && orig[0]) return String(orig[0]);
    if (typeof orig === 'string') return orig;
    if (first?.message) return first.message;
  }
  if (err instanceof Error) return err.message;
  return fallback;
}

export async function login(credentials: LoginInput): Promise<string> {
  try {
    const { data } = await apolloClient.query<{
      login: { token: string };
    }>({
      query: LOGIN,
      variables: { loginData: credentials },
      fetchPolicy: 'no-cache',
    });
    const token = data?.login?.token;
    if (!token) {
      throw new Error('Credenciales incorrectas');
    }
    await tokenService.setToken(token);
    useAuthStore.getState().setTokenFromRaw(token);
    return token;
  } catch (e) {
    throw new Error(messageFromApollo(e, 'Credenciales incorrectas'));
  }
}

export async function register(input: RegisterInput): Promise<FetchResult> {
  const userData = {
    name: input.name,
    surname: input.surname,
    email: input.email,
    password: input.password,
    phone: input.phone,
    birthday: input.birthday,
    terms: input.terms,
    roles: input.roles ?? [Role.User],
  };

  try {
    return await apolloClient.mutate({
      mutation: ADD_NEW_USER,
      variables: { userData },
    });
  } catch (e) {
    throw new Error(messageFromApollo(e, 'Error al registrar'));
  }
}

export async function refreshSession(): Promise<string | null> {
  const { data } = await apolloClient.query<{
    refreshToken: { token: string };
  }>({
    query: REFRESH_TOKEN,
    fetchPolicy: 'no-cache',
  });
  const token = data?.refreshToken?.token;
  if (!token) return null;
  await tokenService.setToken(token);
  useAuthStore.getState().setTokenFromRaw(token);
  return token;
}

export async function logout(): Promise<void> {
  await tokenService.deleteToken();
  useAuthStore.getState().clear();
  await apolloClient.clearStore();
}
