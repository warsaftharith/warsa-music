# Warsa Music — Music Streaming Web App

\<p align="center">   \<strong>Your Personal Music Space.\</strong>   \<br />   A modern, personal music streaming experience built with React. \</p>

\<p align="center">   \<img src="[https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white](https://img.shields.io/badge/React-19-61DAFB?logo=react\&logoColor=white)" alt="React" />   \<img src="[https://img.shields.io/badge/Vite-Build%20Tool-646CFF?logo=vite&logoColor=white](https://img.shields.io/badge/Vite-Build%20Tool-646CFF?logo=vite\&logoColor=white)" alt="Vite" />   \<img src="[https://img.shields.io/badge/Tailwind%20CSS-v4-06B6D4?logo=tailwindcss&logoColor=white](https://img.shields.io/badge/Tailwind%20CSS-v4-06B6D4?logo=tailwindcss\&logoColor=white)" alt="Tailwind CSS" />   \<img src="[https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript\&logoColor=black)" alt="JavaScript" />   \<img src="[https://img.shields.io/badge/Status-In%20Development-orange](https://img.shields.io/badge/Status-In%20Development-orange)" alt="Project Status" /> \</p>

---

## Overview

**Warsa Music** is a personal music streaming web application designed to provide a clean, modern, and comfortable music listening experience.

Built with React and Vite, Warsa Music features a modern dark interface, interactive music player, playlist management, favorite tracks, artist exploration, and persistent local storage.

The application uses a modular architecture to make future development, maintenance, and customization easier.

## Live Demo

| Description       | Link                                      |
| ----------------- | ----------------------------------------- |
| Live Application  | [View Demo](https://warsaftharith.github.io/warsa-music/)               |
| GitHub Repository | [View Repository](https://github.com/warsaftharith/warsa-music) |

## Features

### Music Player

- Play and pause music.
- Previous and next track controls.
- Seek through track duration.
- Volume adjustment and mute/unmute.
- Playback speed control.
- Shuffle and repeat modes.
- Keyboard shortcuts.
- Expanded music player interface.
- 10-second rewind and forward controls.

### Music Library

- Browse available music tracks.
- Explore artists and their music.
- View album artwork.
- Search for music.
- Organize and access your music collection.

### Playlist Management

- Create custom playlists.
- Rename existing playlists.
- Delete playlists.
- Add and remove tracks from playlists.
- Store playlist data locally.

### Favorites

- Add tracks to favorites.
- Remove tracks from favorites.
- Access favorite music from a dedicated page.

### User Experience

- Modern dark-themed interface.
- Responsive layout for desktop and mobile.
- Persistent data using Local Storage.
- Customizable accent colors.
- Modular and maintainable component structure.

## Tech Stack

| Technology      | Purpose                           |
| --------------- | --------------------------------- |
| React           | User interface development        |
| Vite            | Development server and build tool |
| JavaScript      | Application logic                 |
| Tailwind CSS v4 | Styling and responsive design     |
| Lucide React    | Icon library                      |
| Local Storage   | Client-side data persistence      |

## Getting Started

Follow these steps to run Warsa Music locally.

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Git

### Installation

**1. Clone the repository**

```bash
gh repo clone warsaftharith/warsa-music
```

**2. Navigate to the project directory**

```bash
cd warsa-music
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

**5. Open the application**

Visit the local URL provided by Vite, usually:

```text
http://localhost:5173
```

## Project Structure

```text
warsa-music/
├── public/
│   ├── banners/
│   ├── covers/
│   ├── music/
│   └── favicon.svg
│
├── src/
│   ├── components/
│   │   ├── common/
│   │   ├── Sidebar.jsx
│   │   ├── MusicPlayer.jsx
│   │   ├── MobileNavigation.jsx
│   │   ├── SearchBar.jsx
│   │   └── AddToPlaylistMenu.jsx
│   │
│   ├── layouts/
│   │   └── MainLayout.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Discover.jsx
│   │   ├── Library.jsx
│   │   ├── Favorites.jsx
│   │   ├── Playlist.jsx
│   │   ├── Playlists.jsx
│   │   ├── Artist.jsx
│   │   └── Settings.jsx
│   │
│   ├── hooks/
│   │   ├── useMusicPlayer.js
│   │   ├── useFavorites.js
│   │   ├── usePlaylists.js
│   │   ├── useLocalStorage.js
│   │   ├── useAppLoading.js
│   │   └── useSettings.js
│   │
│   ├── data/
│   │   ├── tracks.js
│   │   └── artists.js
│   │
│   ├── styles/
│   │   └── index.css
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

*Note: The project structure may evolve as development continues.*

## Available Scripts

| Command           | Description                      |
| ----------------- | -------------------------------- |
| `npm run dev`     | Start development server         |
| `npm run build`   | Build application for production |
| `npm run preview` | Preview production build         |

## Data Storage

Warsa Music currently uses browser **Local Storage** to persist application data, including:

- Favorite tracks.
- Custom playlists.
- Application settings.
- Selected accent color.

No backend database is required for the current implementation.

**Important:** Local Storage data belongs to the browser and device being used. Clearing browser data may remove locally stored playlists, favorites, and settings.

## Design Philosophy

Warsa Music focuses on simplicity, usability, and a consistent visual experience.

- Dark interface with a clean layout.
- Minimal visual distractions.
- Clear navigation and accessible controls.
- Reusable React components.
- Consistent accent color system.
- Responsive experience across screen sizes.

## Roadmap

Planned improvements and future development:

- [ ] Automatic MP3 metadata reading.
- [ ] Automatic embedded album artwork extraction.
- [ ] Improved music upload and library management.
- [ ] Playlist backup and restore.
- [ ] Additional player improvements.
- [ ] Production deployment and optimization.

## Disclaimer

Warsa Music is an independent personal project created for learning, experimentation, and development purposes.

It is not affiliated with, endorsed by, or associated with Spotify or any other music streaming service.

All music, artwork, and other media used in the application should be owned, licensed, or otherwise authorized for use by the project owner.

## Author

**Wahyu (Warsa)**

Fullstack Developer & UI/UX Designer

- GitHub: [@warsaftharith](https://github.com/warsaftharith)
- Portfolio: [Visit Portfolio](https://portofolio-warsa.my.id)

---

\<p align="center">
&#x20; Made with care by \<strong>Warsa\</strong>
&#x20; \<br />
&#x20; \<sub>Warsa Music — Your Personal Music Space.\</sub>
\</p>
