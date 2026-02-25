# 🎬 MovieApp — React Native Movie Browser

A fully functional, dark-themed mobile movie browsing app built with **React Native** and powered by the **TMDB (The Movie Database) API**. Browse trending, popular, top-rated, now playing, and upcoming movies. Search by keyword or genre, view full movie details with cast info, and save your favorites locally.

---

## 📱 Screens

| Screen | Description |
|--------|-------------|
| **Home** | Hero banner (auto-rotating) + horizontal carousels for Trending, Now Playing, Top Rated, Popular, and Upcoming movies |
| **Search** | Search movies by keyword or browse by genre chips |
| **Movie Detail** | Full details: backdrop, poster, rating, runtime, release date, tagline, overview, budget/revenue, cast list, and similar movies |
| **Favorites** | Grid of saved favorite movies, persisted locally on device |

---

## ✅ Features & Functionality

### 🏠 Home Screen
- **Auto-rotating hero banner** — cycles through top 5 trending movies every 5 seconds with backdrop image, title, overview, rating, and dot indicators
- **5 movie sections** (horizontal scrollable carousels):
  - 🔥 Trending This Week
  - 🎬 Now Playing
  - ⭐ Top Rated
  - 🎯 Popular
  - 📅 Upcoming
- **Pull-to-refresh** — swipe down to reload all data
- **Favorite toggle** — tap the heart icon on any movie card to save/unsave

### 🔍 Search Screen
- **Keyword search** — type and hit enter to search across all TMDB movies
- **Browse by Genre** — tap genre chips (Action, Comedy, Horror, Sci-Fi, etc.) to discover movies by category
- **Clear search** — tap the X to reset and go back to genre browsing
- **Empty state** — friendly message when no results found

### 🎥 Movie Detail Screen
- **Full backdrop + poster** display
- **Movie metadata**: rating (stars), vote count, release date, runtime
- **Tagline** (if available)
- **Genre chips** with accent styling
- **Overview/synopsis** — full movie description
- **Stats bar** — Budget, Revenue, and Status
- **Cast section** — horizontal scrollable list with profile photos, actor names, and character names (top 20 cast members)
- **Similar Movies** — horizontal list of related movies you can tap to navigate
- **Back navigation** and **Favorite toggle** buttons overlaid on backdrop
- **Deep navigation** — tap a similar movie to drill into its details (stack-based)

### ❤️ Favorites Screen
- **Persistent storage** — favorites saved locally using AsyncStorage (survives app restarts)
- **Grid layout** — 2-column grid of saved movies
- **Empty state** — heart icon with guidance text when no favorites saved
- **Movie count** displayed at the top
- **Tap to view details** — navigate to any favorited movie's detail page
- **Remove favorites** — tap the heart icon to unfavorite

### 🧭 Navigation
- **Bottom tab bar** with 3 tabs: Home, Search, Favorites (with icons)
- **Stack navigation** for movie details (with slide animation)
- **Active tab highlighting** with accent color

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **React Native 0.76.9** | Cross-platform mobile framework |
| **TypeScript** | Type-safe development |
| **React Navigation 7** | Tab + Stack navigation |
| **AsyncStorage** | Local persistence for favorites |
| **React Native Vector Icons** | Ionicons for UI icons |
| **TMDB API v3** | Movie data source (free) |
| **Native Fetch** | HTTP requests |

---

## 📁 Project Structure

```
MovieApp/
├── App.tsx                          # Root component
├── src/
│   ├── components/
│   │   ├── MovieCard.tsx            # Movie poster card (rating badge, favorite button)
│   │   ├── MovieSection.tsx         # Horizontal movie carousel with title
│   │   ├── LoadingSpinner.tsx       # Loading indicator with message
│   │   └── ErrorView.tsx            # Error state with retry button
│   ├── screens/
│   │   ├── HomeScreen.tsx           # Main screen with hero + 5 sections
│   │   ├── SearchScreen.tsx         # Search + genre browsing
│   │   ├── MovieDetailScreen.tsx    # Full movie details + cast + similar
│   │   └── FavoritesScreen.tsx      # Saved favorites grid
│   ├── navigation/
│   │   └── AppNavigator.tsx         # Tab + Stack navigator setup
│   ├── services/
│   │   └── movieService.ts          # TMDB API wrapper using fetch
│   ├── hooks/
│   │   └── useFavorites.ts          # Custom hook for favorites (AsyncStorage)
│   ├── types/
│   │   └── movie.ts                 # TypeScript interfaces (Movie, Cast, etc.)
│   └── constants/
│       └── config.ts                # API keys, colors, image sizes, genre map
└── android/                         # Android native project
```

---

## 🚀 How to Run

### Prerequisites
- **Node.js v18** (use `fnm use 18` to switch)
- **JDK 17** (Microsoft OpenJDK)
- **Android Studio** with an emulator or a physical device
- **TMDB API Key** (free at https://www.themoviedb.org/settings/api)

### Step 1: Set Environment Variables (every new terminal)
```powershell
$env:JAVA_HOME = "C:\Program Files\Microsoft\jdk-17.0.18.8-hotspot"
$env:ANDROID_HOME = "C:\Users\User\AppData\Local\Android\Sdk"
$env:PATH = "$env:JAVA_HOME\bin;$env:ANDROID_HOME\platform-tools;$env:ANDROID_HOME\emulator;" + $env:PATH
```

### Step 2: Switch to Node 18
```powershell
fnm use 18
```

### Step 3: Start Android Emulator
```powershell
Start-Process "$env:ANDROID_HOME\emulator\emulator.exe" -ArgumentList "-avd Medium_Phone_API_36.1"
```
Wait ~30 seconds, then verify: `adb devices`

### Step 4: Run the App
```powershell
cd C:\xampp\htdocs\MOVIES\MovieApp
npx react-native run-android
```

### Step 5: If Metro Server Crashes, Restart It
```powershell
npx react-native start --reset-cache
```

---

## 🔑 API Configuration

The TMDB API key is stored in `src/constants/config.ts`:

```typescript
export const TMDB_API_KEY = 'your_api_key_here';
```

Get your free key at: https://www.themoviedb.org/settings/api

---

## 🎨 Design

- **Dark theme** inspired by Netflix/TMDB with a `#0d1117` background
- **Accent color**: `#01b4e4` (TMDB blue)
- **Star rating**: `#f5c518` (IMDb gold)
- **Card-based UI** with rounded corners and shadow elevation
- **Smooth animations** and transitions between screens

---

## 📡 API Endpoints Used

| Endpoint | Usage |
|----------|-------|
| `/trending/movie/week` | Hero banner + Trending section |
| `/movie/popular` | Popular movies carousel |
| `/movie/top_rated` | Top Rated carousel |
| `/movie/now_playing` | Now Playing carousel |
| `/movie/upcoming` | Upcoming carousel |
| `/movie/{id}` | Movie detail page |
| `/movie/{id}/credits` | Cast list |
| `/movie/{id}/similar` | Similar movies |
| `/search/movie` | Search functionality |
| `/discover/movie` | Genre-based browsing |

---

## 📋 Troubleshooting

| Issue | Solution |
|-------|----------|
| `JAVA_HOME not set` | Run the environment variable commands from Step 1 |
| `No connected devices` | Start the emulator first (Step 3), wait 30s, verify with `adb devices` |
| `Port 8081 in use` | Kill it: `Get-NetTCPConnection -LocalPort 8081 \| % { Stop-Process -Id $_.OwningProcess -Force }` |
| `Red error screen` | Press R twice in emulator to reload, or run `npx react-native start --reset-cache` |
| `Node version mismatch` | Run `fnm use 18` before building |

---

## 📄 License

This project is for educational/personal use. Movie data provided by [TMDB](https://www.themoviedb.org/).
