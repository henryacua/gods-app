import { ApolloClient, from, HttpLink, InMemoryCache } from '@apollo/client';
import { CombinedGraphQLErrors } from '@apollo/client/errors';
import { setContext } from '@apollo/client/link/context';
import { ErrorLink } from '@apollo/client/link/error';

import { getGraphqlEndpoint } from '@/config/graphql-endpoint';
import * as tokenService from '@/services/auth/token.service';
import { useAuthStore } from '@/stores/auth/useAuthStore';

const httpLink = new HttpLink({
  uri: getGraphqlEndpoint(),
});

const authLink = setContext((_, { headers }) => {
  const { token } = useAuthStore.getState();
  return {
    headers: {
      ...headers,
      ...(token ? { authorization: `Bearer ${token}` } : {}),
    },
  };
});

const errorLink = new ErrorLink(({ error }) => {
  if (CombinedGraphQLErrors.is(error)) {
    for (const ge of error.errors) {
      const code = ge.extensions?.code;
      if (
        code === 'UNAUTHENTICATED' ||
        /unauthorized|invalid token|token not found/i.test(ge.message)
      ) {
        tokenService.deleteToken().finally(() => {
          useAuthStore.getState().clear();
        });
        break;
      }
    }
  }
});

export const apolloClient = new ApolloClient({
  link: from([errorLink, authLink, httpLink]),
  cache: new InMemoryCache(),
  defaultOptions: {
    watchQuery: { fetchPolicy: 'cache-and-network' },
    query: { fetchPolicy: 'network-only' },
    mutate: { fetchPolicy: 'network-only' },
  },
});
