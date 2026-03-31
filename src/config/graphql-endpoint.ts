import Constants from 'expo-constants';

/**
 * On physical iOS/Android devices, `localhost` and `127.0.0.1` resolve to the
 * device itself, not the dev machine. When the configured URL uses a local host,
 * we swap it for the Metro bundler host (the Mac's LAN IP that Expo already knows).
 */
function rewriteLocalHostForNative(url: string): string {
  const isLocalHost = url.includes('localhost') || url.includes('127.0.0.1');
  if (!isLocalHost) {
    return url;
  }

  const hostUri = Constants.expoConfig?.hostUri;
  if (!hostUri) {
    return url;
  }

  const hostname = hostUri.split(':')[0];
  if (!hostname) {
    return url;
  }

  return url.replace(/localhost/g, hostname).replace(/127\.0\.0\.1/g, hostname);
}

/**
 * GraphQL HTTP endpoint resolved from environment or app.json config.
 *
 * Priority: EXPO_PUBLIC_GRAPHQL_ENDPOINT > app.json extra.graphqlEndpoint > fallback.
 * On native, localhost URLs are rewritten to the dev machine's LAN IP.
 */
export function getGraphqlEndpoint(): string {
  const fromEnv = process.env.EXPO_PUBLIC_GRAPHQL_ENDPOINT;
  const extra = Constants.expoConfig?.extra as
    | { graphqlEndpoint?: string }
    | undefined;
  const fromExtra = extra?.graphqlEndpoint;

  const base = fromEnv ?? fromExtra ?? 'http://localhost:3000/graphql';

  return rewriteLocalHostForNative(base);
}
