# What's Cooking - Frontend

A React Native mobile application frontend for the What's Cooking recipe management system. This app provides a user-friendly interface for managing recipes, user authentication, and exploring culinary content.

## Description

What's Cooking Frontend is a cross-platform mobile application built with Expo that serves as the client interface for a recipe management system. The app allows users to register, login, add recipes, browse their recipe collection, and explore new culinary ideas. It features a clean, modern UI with tab-based navigation and authentication flows.

## Technologies Used

- **Framework**: Expo ~52.0.39
- **Language**: TypeScript 5.3.3
- **React Native**: 0.76.7
- **React**: 18.3.1
- **Navigation**: 
  - Expo Router ~4.0.19
  - @react-navigation/native 7.0.15
  - @react-navigation/bottom-tabs 7.2.0
  - @react-navigation/native-stack 7.2.1
- **Storage**: @react-native-async-storage/async-storage 1.24.0
- **HTTP Client**: Axios 1.8.3
- **UI Components**:
  - expo-blur ~14.0.3
  - expo-haptics ~14.0.1
- **Icons**: @expo/vector-icons 14.0.2
- **Web Integration**: react-native-webview 13.12.5
- **Additional Libraries**:
  - react-native-gesture-handler ~2.20.2
  - react-native-reanimated ~3.16.1
  - react-native-safe-area-context ^4.12.0
  - react-native-screens ~4.4.0
  - expo-constants ~17.0.8
  - expo-linking ~7.0.5
  - expo-web-browser ~14.0.2
- **Testing**: Jest 29.2.1, jest-expo ~52.0.6

## Features

- **User Authentication**: Login and registration functionality
- **Recipe Management**: Add, view, and manage recipes
- **Recipe Library**: Browse and search through your recipe collection
- **Explore Tab**: Discover new recipes and culinary ideas
- **Modern UI**: Clean, intuitive interface with smooth animations
- **Cross-Platform**: Works on iOS, Android, and Web

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure backend API**
   - Update API endpoints in your configuration files
   - Ensure backend server is running

4. **Start the development server**
   ```bash
   npm start
   ```

5. **Run on device/simulator**
   ```bash
   # iOS
   npm run ios
   
   # Android
   npm run android
   
   # Web
   npm run web
   ```

## Project Structure

```
frontend/
├── app/                    # Expo Router pages
│   ├── (auth)/            # Authentication screens
│   │   ├── login.js
│   │   └── register.js
│   ├── (app)/             # Main app screens
│   │   ├── index.js       # Home screen
│   │   ├── add-recipe.js  # Add recipe screen
│   │   └── recipe-list.js # Recipe list screen
│   └── (tabs)/            # Tab navigation
├── screens/                # Screen components
│   ├── HomeScreen.js
│   ├── LoginScreen.js
│   ├── RegisterScreen.js
│   ├── AddRecipeScreen.js
│   └── RecipeListScreen.js
├── components/             # Reusable components
├── context/                # React contexts
│   └── AuthContext.js
├── constants/              # App constants
│   └── Colors.ts
└── hooks/                  # Custom hooks
```

## Development Scripts

- `npm start` - Start the Expo development server
- `npm run ios` - Run on iOS simulator
- `npm run android` - Run on Android emulator
- `npm run web` - Run on web browser
- `npm test` - Run tests with Jest
- `npm run lint` - Run ESLint

## Configuration

Make sure to configure your backend API endpoints in the appropriate configuration files. The app expects a backend API for authentication and recipe management.

## License

This project is licensed under the MIT License.
