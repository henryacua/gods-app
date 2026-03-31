---
name: expo-best-practices
description: Comprehensive Expo SDK best practices covering native UI, API routes, CI/CD workflows, deployment, dev clients, Tailwind setup, Jetpack Compose, SwiftUI, data fetching, SDK upgrades, and DOM components.
version: 1.0.0
license: MIT
---

# Expo Best Practices

This skill consolidates best practices for building production Expo apps. Each section references a detailed sub-skill with its own SKILL.md and optional reference files.

## Sub-Skills

### 1. Building Native UI
> `skills/building-native-ui/SKILL.md`

Complete guide for building beautiful apps with Expo Router. Covers fundamentals, styling, components, navigation, animations, patterns, and native tabs.

**References:** animations, controls, form-sheet, gradients, icons, media, route-structure, search, storage, tabs, toolbar-and-headers, visual-effects, webgpu-three, zoom-transitions

### 2. Expo API Routes
> `skills/expo-api-routes/SKILL.md`

Guidelines for creating API routes in Expo Router with EAS Hosting.

### 3. Expo CI/CD Workflows
> `skills/expo-cicd-workflows/SKILL.md`

Understanding and writing EAS workflow YAML files for Expo projects. Covers CI/CD pipelines and deployment automation.

**Scripts:** fetch.js, validate.js, package.json

### 4. Expo Deployment
> `skills/expo-deployment/SKILL.md`

Deploying Expo apps to iOS App Store, Android Play Store, web hosting, and API routes.

**References:** app-store-metadata, ios-app-store, play-store, testflight, workflows

### 5. Expo Dev Client
> `skills/expo-dev-client/SKILL.md`

Build and distribute Expo development clients locally or via TestFlight.

### 6. Expo Tailwind Setup
> `skills/expo-tailwind-setup/SKILL.md`

Set up Tailwind CSS v4 in Expo with react-native-css and NativeWind v5 for universal styling.

### 7. Expo UI Jetpack Compose
> `skills/expo-ui-jetpack-compose/SKILL.md`

Use `@expo/ui/jetpack-compose` to leverage Jetpack Compose Views and modifiers in your app.

### 8. Expo UI SwiftUI
> `skills/expo-ui-swift-ui/SKILL.md`

Use `@expo/ui/swift-ui` to leverage SwiftUI Views and modifiers in your app.

### 9. Native Data Fetching
> `skills/native-data-fetching/SKILL.md`

Covers fetch API, React Query, SWR, error handling, caching, offline support, and Expo Router data loaders (`useLoaderData`).

**References:** expo-router-loaders

### 10. Upgrading Expo
> `skills/upgrading-expo/SKILL.md`

Guidelines for upgrading Expo SDK versions and fixing dependency issues.

**References:** expo-av-to-audio, expo-av-to-video, native-tabs, new-architecture, react-19, react-compiler

### 11. Use DOM Components
> `skills/use-dom/SKILL.md`

Use Expo DOM components to run web code in a webview on native and as-is on web. Migrate web code to native incrementally.
