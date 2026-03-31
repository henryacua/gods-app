# home-app — React Native Mobile App

React Native + Expo + NativeWind + expo-router. App movil para la plataforma Welcome Home.

## Stack

- **Framework**: React Native 0.81 + Expo SDK 54 (managed workflow)
- **Routing**: expo-router 6.x (file-based) — grupos `(auth)` y `(tabs)`
- **API**: Apollo Client 4 → mismo GraphQL que **home-ms** (sin BFF; JWT en `expo-secure-store`)
- **Estado**: Zustand (`useAuthStore`) para token en memoria
- **Styling**: NativeWind 4.x + Tailwind CSS 3.4 (`global.css`, preset `nativewind/preset`)
- **Testing**: Jest + @testing-library/react-native + Detox (E2E)
- **Linting**: ESLint (Airbnb config) + Prettier
- **Language**: TypeScript (strict mode)

## Estructura de carpetas

```
app/
├── _layout.tsx             # Apollo + SafeArea + splash + hidratación auth
├── index.tsx               # Redirect a (tabs) o (auth)/login
├── (auth)/                 # Login / registro (sin tabs)
└── (tabs)/                 # App principal: Home + placeholders + Profile (logout)

src/
├── components/             # auth/, home/
├── config/                 # graphql-endpoint
├── hooks/                  # useAuth, useHomeData
├── services/               # apollo-client, auth/, graphql/, home/
├── stores/                 # auth (Zustand)
├── constants/              # theme, roles
└── types/                  # auth.types, etc.
```

## Variables de entorno

- **`EXPO_PUBLIC_GRAPHQL_ENDPOINT`** — URL del GraphQL de home-ms (ej. `http://localhost:3001/graphql`). Si no está definida, se usa `expo.extra.graphqlEndpoint` en `app.json`. Ver `.env.example`.

## Parte del ecosistema Welcome Home

Este repo es la app movil del proyecto Welcome Home (PropTech):
- **home-ms** — Backend NestJS + GraphQL + PostgreSQL
- **home-wa** — Frontend web Next.js + Apollo Client
- **home-app** — Esta app movil (este repo)

Los 3 repos comparten el mismo backend GraphQL. El agente de este repo es `home-mobile`.

## Agent skills (`.claude/skills`)

Guías detalladas en formato Claude Code: leer los `SKILL.md` y referencias según el tema al implementar o revisar código.

| Ruta | Uso |
|------|-----|
| `.claude/skills/react-native-best-practices/` | Optimización (FPS, TTI, bundle, memoria), listas, animaciones, profiling |
| `.claude/skills/expo-best-practices/` | Índice con sub-skills: UI nativa, API routes, CI/CD EAS, despliegue, dev client, Tailwind, upgrades, etc. |

Complementan este documento; no reemplazan las reglas críticas de abajo.

## Reglas criticas

- **NativeWind first** — usar `className` siempre, `style` solo para valores dinamicos/animados
- **expo-router** — routing basado en archivos en `app/`
- **SafeAreaView** — siempre usar safe areas, nunca hardcodear offsets
- **FlatList** — para listas >10 items, nunca .map() en ScrollView
- **Tokens seguros** — usar expo-secure-store, nunca AsyncStorage sin encriptar
- **Platform.select()** — para diferencias iOS/Android

## Scripts

```bash
npm start          # Expo dev server
npm test           # Jest tests
npm run lint       # ESLint
npm run check-types # TypeScript check
npm run e2e:ios    # Detox E2E (iOS)
npm run e2e:android # Detox E2E (Android)
```
