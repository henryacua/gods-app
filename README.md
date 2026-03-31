<div align="center">
  <img src="https://seeklogo.com/images/E/expo-logo-01BB2BCFC3-seeklogo.com.png" alt="Expo Logo" width="100" />
  
  <h1>📱 HOME-APP (Mobile Client)</h1>
  <p><strong>High-Performance cross-platform Mobile App Template</strong></p>

  <p>
    <img src="https://img.shields.io/badge/react_native-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB" alt="React Native" />
    <img src="https://img.shields.io/badge/Expo-1B1F23?style=for-the-badge&logo=expo&logoColor=white" alt="Expo" />
    <img src="https://img.shields.io/badge/NativeWind-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="NativeWind" />
    <img src="https://img.shields.io/badge/Detox-333333?style=for-the-badge&logoColor=white" alt="Detox E2E" />
  </p>
</div>

---

## 🚀 Overview

`home-app` is a premium architectural template and boilerplate for building cross-platform (iOS & Android) mobile applications. Utilizing the power of **Expo**, **React Native**, and **NativeWind** (Tailwind CSS for React Native), this starter kit provides a flawless developer experience and a snappy, native-feeling end-user product.

## ✨ Core Features & Included Modules

This template is not just a UI shell; it includes fully wired services and state management representing a real-world application structure:

- 📱 **Real-World Service Integrations:** Comes equipped with domain-specific services demonstrating best practices for integrating **Visitors**, **News**, **Requests**, and **Profiles**.
- 📡 **Robust Data Layer:** Pre-configured with **Apollo Client** for seamless interaction with GraphQL backends.
- 💨 **Rapid UI Development:** Leverage **NativeWind** to style your native components using standard Tailwind utility classes. Total parity with web styling!
- 🧪 **Enterprise Testing:** Shipped with **Jest** for unit tests and **Detox** configured for native End-to-End (E2E) testing on simulators/emulators.

## 🛠️ Tech Stack

| Category | Technology |
|---|---|
| **Framework** | Expo, React Native |
| **Routing** | Expo Router |
| **Styling** | NativeWind |
| **Communication** | Apollo Client (GraphQL) |
| **Animations** | React Native Reanimated, Gesture Handler |

## 🕹️ Getting Started

### 1. Installation

```bash
# Install dependencies
npm install
```

### 2. Run Locally

Ensure you have an iOS Simulator or Android Emulator configured, then start the Expo Dev Server:

```bash
# Start the server
npm run dev

# Or launch directly to device
npm run dev:ios
npm run dev:android
```

## 🏗️ Usage as a Template

To pivot this project into an entirely new mobile application:
1. Update `app.json` (change the `name`, `slug`, and `bundleIdentifier`/`package` to create a fresh native signature).
2. Clean out the example business logic found in `src/services/` (e.g., `visitors`, `news`) and replace them with your own GraphQL operations.
3. Update brand assets (splash screens and icons) within the `assets/` directory.
