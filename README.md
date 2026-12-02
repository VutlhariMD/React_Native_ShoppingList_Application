#Shopping List App

A shopping list application built with **React**, **TypeScript** and **Redux Toolkit**. Users can add, edit, delete and tick off items.

## Features
- Add items with a name and a quantity
- Edit an item's name or quantity
- Delete items
- Mark items as purchased with a checkbox
- Counter showing how many items are purchased
- Success and error messages after every action
- List saved automatically in `localStorage` and reloaded on start
- Accessible labels, roles and aria attributes

## Tech Stack
React Native (Expo) · TypeScript · Redux Toolkit + React-Redux · AsyncStorage · Jest (`jest-expo`)

---

## Getting Started


### Prerequisites
- Node.js 18+ and npm
- Expo Go app on your phone, or an Android emulator / iOS simulator


## Setup

1. Clone the repository and open the folder:

   ```bash
   git clone <your-repo-url>
   cd React_Native_ShoppingList_App
   ```
  2. Install the dependencies:

   ```bash
   npm install
   ```

   If `expo-checkbox` or AsyncStorage are missing, install them with Expo so the versions match your Expo SDK:

   ```bash
   npx expo install expo-checkbox @react-native-async-storage/async-storage
   ```
  
## Running the app

Start the development server:

```bash
npx expo start
```

If your phone and computer are not on the same network, use a tunnel:

```bash
npx expo start --tunnel
```

Then open the app:

- **Phone:** scan the QR code shown in the terminal with Expo Go (Android) or the Camera app (iOS).
- **Android emulator:** press `a` in the terminal.
- **iOS simulator:** press `i` in the terminal (macOS only).
- Press `r` in the terminal to reload the app after changes.
