
import { useEffect, useMemo, useRef, useState } from "react";
import { Music2, X } from "lucide-react";

// Layout
import MainLayout from "./layouts/MainLayout";

// Common
import LoadingScreen from "./components/common/LoadingScreen";

// Hooks
import useFavorites from "./hooks/useFavorites";
import usePlaylists from "./hooks/usePlaylists";
import useMusicPlayer from "./hooks/useMusicPlayer";
import useAppLoading from "./hooks/useAppLoading";
import useSettings from "./hooks/useSettings";

// Pages
import Home from "./pages/Home";
import DiscoverPage from "./pages/Discover";
import LibraryPage from "./pages/Library";
import FavoritesPage from "./pages/Favorites";
import PlaylistPage from "./pages/Playlist";
import SettingsPage from "./pages/Settings";
import PlaylistsPage from "./pages/Playlists";
import ArtistPage from "./pages/Artist";

// Data
import { tracks } from "./data/tracks";
import { artists } from "./data/artists";

const STORAGE_URL =
  "https://raw.githubusercontent.com/warsaftharith/music-storage/main/data";

export default function App() {
  // App Loading
  const {
    isLoading,
    progress,
    isFadingOut,
  } = useAppLoading();

  // Settings
  const {
    settings,
    setTheme,
    setAccentColor,
    replaceSettings,
    resetSettings,
  } = useSettings();

  // Application State
  const [activePage, setActivePage] = useState("home");
  const [search, setSearch] = useState("");

  // Additional Music Storage Data
  const [additionalTracks, setAdditionalTracks] = useState([]);
  const [additionalArtists, setAdditionalArtists] = useState([]);
  const [additionalAlbums, setAdditionalAlbums] = useState([]);

  // Music Storage Loading States
  const [isTracksLoading, setIsTracksLoading] = useState(true);

  const [isArtistsAlbumsLoading, setIsArtistsAlbumsLoading] =
    useState(true);

  const isStorageLoading =
    isTracksLoading || isArtistsAlbumsLoading;

  // Fetch Additional Tracks
  useEffect(() => {
    const controller = new AbortController();

    async function loadAdditionalTracks() {
      try {
        const response = await fetch(
          `${STORAGE_URL}/tracks.json`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Gagal mengambil data musik tambahan.");
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
          throw new Error("Format tracks.json tidak valid.");
        }

        const validTracks = data.filter(
          (track) =>
            track &&
            track.id !== undefined &&
            track.title &&
            track.src
        );

        setAdditionalTracks(validTracks);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Additional music error:", error);
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsTracksLoading(false);
        }
      }
    }

    loadAdditionalTracks();

    return () => controller.abort();
  }, []);

  // Fetch Additional Artists and Albums
  useEffect(() => {
    const controller = new AbortController();

    async function loadAdditionalData() {
      try {
        const [artistsResponse, albumsResponse] =
          await Promise.all([
            fetch(`${STORAGE_URL}/artists.json`, {
              signal: controller.signal,
            }),
            fetch(`${STORAGE_URL}/albums.json`, {
              signal: controller.signal,
            }),
          ]);

        if (!artistsResponse.ok || !albumsResponse.ok) {
          throw new Error(
            "Gagal mengambil data artis atau album."
          );
        }

        const [artistsData, albumsData] = await Promise.all([
          artistsResponse.json(),
          albumsResponse.json(),
        ]);

        if (
          !Array.isArray(artistsData) ||
          !Array.isArray(albumsData)
        ) {
          throw new Error(
            "Format data artis atau album tidak valid."
          );
        }

        const validArtists = artistsData.filter(
          (artist) => artist?.id && artist?.name
        );

        const validAlbums = albumsData.filter(
          (album) => album?.id && album?.title
        );

        setAdditionalArtists(validArtists);
        setAdditionalAlbums(validAlbums);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(
            "Additional artist/album error:",
            error
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsArtistsAlbumsLoading(false);
        }
      }
    }

    loadAdditionalData();

    return () => controller.abort();
  }, []);

  // Combine Built-in and Additional Artists
  const allArtists = useMemo(
    () => [...artists, ...additionalArtists],
    [additionalArtists]
  );

  // Additional Albums
  const allAlbums = useMemo(
    () => additionalAlbums,
    [additionalAlbums]
  );

  // Combine Built-in and Additional Tracks
  const allTracks = useMemo(() => {
    const storageTracks = additionalTracks.map((track) => {
      const album = allAlbums.find((item) => {
        const sameTitle =
          item.title?.toLowerCase() ===
          track.album?.toLowerCase();

        const sameArtist = item.artistId
          ? track.artistIds?.includes(item.artistId)
          : item.artist?.toLowerCase() ===
            track.artist?.toLowerCase();

        return sameTitle && sameArtist;
      });

      return {
        ...track,
        cover: track.cover || album?.cover || "",
      };
    });

    return [...tracks, ...storageTracks];
  }, [additionalTracks, allAlbums]);

  // Create Playlist Modal State
  const [showCreatePlaylist, setShowCreatePlaylist] =
    useState(false);

  const [newPlaylistName, setNewPlaylistName] =
    useState("");

  // Preserve Main Content Scroll Position
  const mainScrollPosition = useRef(0);

  useEffect(() => {
    if (!showCreatePlaylist) return;

    const main = document.getElementById(
      "main-scroll-container"
    );

    if (!main) return;

    // Save Current Scroll Position
    mainScrollPosition.current = main.scrollTop;

    // Prevent Background Scrolling
    const previousOverflow = main.style.overflowY;
    main.style.overflowY = "hidden";

    return () => {
      // Restore Previous Scroll Behavior
      main.style.overflowY = previousOverflow;

      // Restore Scroll Position
      requestAnimationFrame(() => {
        main.scrollTop = mainScrollPosition.current;
      });
    };
  }, [showCreatePlaylist]);

  // Music Player Hook
  const {
    currentTrack,
    playTrack,
    nextTrack,
    previousTrack,
  } = useMusicPlayer(allTracks);

  // Favorites Hook
  const {
    favorites,
    toggleFavorite,
    isFavorite,
    replaceFavorites,
    resetFavorites,
  } = useFavorites();

  // Playlists Hook
  const {
    playlists,
    createPlaylist: addNewPlaylist,
    renamePlaylist,
    deletePlaylist,
    addTrackToPlaylist,
    replacePlaylists,
    resetPlaylists,
  } = usePlaylists();

  // Search Music
  const filteredTracks = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    if (!keyword) return allTracks;

    return allTracks.filter((track) =>
      [track.title, track.artist, track.album]
        .filter(Boolean)
        .some((value) =>
          value.toLowerCase().includes(keyword)
        )
    );
  }, [search, allTracks]);

  // Search Artists
  const filteredArtists = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    if (!keyword) return [];

    return allArtists.filter((artist) =>
      artist.name.toLowerCase().includes(keyword)
    );
  }, [search, allArtists]);

  // Current Favorite Status
  const currentFavorite = isFavorite(currentTrack?.id);

  // Favorite Tracks
  const favoriteTracks = allTracks.filter((track) =>
    isFavorite(track.id)
  );

  // Open Create Playlist Modal
  function createPlaylist() {
    setNewPlaylistName("");
    setShowCreatePlaylist(true);
  }

  // Close Create Playlist Modal
  function closeCreatePlaylist() {
    document.getElementById("playlist-name")?.blur();

    setShowCreatePlaylist(false);
    setNewPlaylistName("");
  }

  // Save New Playlist
  function handleCreatePlaylist() {
    const name = newPlaylistName.trim();

    if (!name) return;

    addNewPlaylist(name);
    closeCreatePlaylist();
  }

  // Delete Playlist
  function handleDeletePlaylist(playlistId) {
    deletePlaylist(playlistId);

    if (activePage === `playlist-${playlistId}`) {
      setActivePage("home");
    }
  }

  // Restore Application Data
  function handleRestoreData(data) {
    replacePlaylists(data.playlists);
    replaceFavorites(data.favorites);
    replaceSettings(data.settings);

    setActivePage("home");
  }

  // Reset All Personal Data
  function handleResetData() {
    resetPlaylists();
    resetFavorites();
    resetSettings();

    setActivePage("home");
  }

  // Selected Playlist
  const selectedPlaylist = playlists.find(
    (playlist) =>
      `playlist-${playlist.id}` === activePage
  );

  // Selected Artist
  const selectedArtist = allArtists.find(
    (artist) =>
      `artist-${artist.id}` === activePage
  );

  // Page Rendering
  function renderPage() {
    // Home
    if (activePage === "home") {
      return (
        <Home
          tracks={allTracks}
          artists={allArtists}
          isStorageLoading={isStorageLoading}
          onPlay={playTrack}
          playlists={playlists}
          onAddTrackToPlaylist={addTrackToPlaylist}
          onCreatePlaylist={createPlaylist}
          onOpenArtist={(artistId) =>
            setActivePage(`artist-${artistId}`)
          }
        />
      );
    }

    // Discover
    if (activePage === "discover") {
      return (
        <DiscoverPage
          tracks={filteredTracks}
          artists={filteredArtists}
          searchQuery={search}
          onPlay={playTrack}
          onOpenArtist={(artistId) => {
            setSearch("");
            setActivePage(`artist-${artistId}`);
          }}
        />
      );
    }

    // Library
    if (activePage === "library") {
      return (
        <LibraryPage
          tracks={allTracks}
          onPlay={playTrack}
        />
      );
    }

    // Favorites
    if (activePage === "favorites") {
      return (
        <FavoritesPage
          tracks={favoriteTracks}
          onPlay={playTrack}
        />
      );
    }

    // Playlists
    if (activePage === "playlists") {
      return (
        <PlaylistsPage
          playlists={playlists}
          setActivePage={setActivePage}
          onCreatePlaylist={createPlaylist}
          onRenamePlaylist={renamePlaylist}
          onDeletePlaylist={handleDeletePlaylist}
        />
      );
    }

    // Artist Page
    if (selectedArtist) {
      const artistTracks = allTracks.filter((track) =>
        track.artistIds?.includes(selectedArtist.id)
      );

      return (
        <ArtistPage
          artist={selectedArtist}
          tracks={artistTracks}
          onPlay={(track) => playTrack(track, artistTracks)}
          onBack={() => setActivePage("home")}
        />
      );
    }

    // Playlist Page
    if (selectedPlaylist) {
      const playlistTracks = allTracks.filter((track) =>
        selectedPlaylist.trackIds.includes(track.id)
      );

      return (
        <PlaylistPage
          playlist={selectedPlaylist}
          tracks={playlistTracks}
          onPlay={playTrack}
        />
      );
    }

    // Settings
    if (activePage === "settings") {
      return (
        <SettingsPage
          settings={settings}
          playlists={playlists}
          favorites={favorites}
          onThemeChange={setTheme}
          onAccentColorChange={setAccentColor}
          onRestoreData={handleRestoreData}
          onResetData={handleResetData}
        />
      );
    }

    // Default Page
    return (
      <Home
        tracks={allTracks}
        artists={allArtists}
        isStorageLoading={isStorageLoading}
        onPlay={playTrack}
        playlists={playlists}
        onAddTrackToPlaylist={addTrackToPlaylist}
        onCreatePlaylist={createPlaylist}
        onOpenArtist={(artistId) =>
          setActivePage(`artist-${artistId}`)
        }
      />
    );
  }

  return (
    <>
      {/* WARSA MUSIC Loading Screen */}
      {isLoading && (
        <LoadingScreen
          progress={progress}
          fadingOut={isFadingOut}
        />
      )}

      {/* Main Layout */}
      <MainLayout
        activePage={activePage}
        setActivePage={setActivePage}
        playlists={playlists}
        onCreatePlaylist={createPlaylist}
        onRenamePlaylist={renamePlaylist}
        onDeletePlaylist={handleDeletePlaylist}
        search={search}
        onSearchChange={(event) => {
          const value = event.target.value;

          setSearch(value);

          if (value.trim()) {
            setActivePage("discover");
          }
        }}
        currentTrack={currentTrack}
        onNext={nextTrack}
        onPrevious={previousTrack}
        isFavorite={currentFavorite}
        onToggleFavorite={() =>
          toggleFavorite(currentTrack?.id)
        }
      >
        {renderPage()}
      </MainLayout>

      {/* Create Playlist Modal */}
      {showCreatePlaylist && (
        <div
          className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto overscroll-contain bg-black/70 px-4 backdrop-blur-md sm:items-center"
          style={{
            paddingTop: "max(24px, env(safe-area-inset-top))",
            paddingBottom: "max(24px, env(safe-area-inset-bottom))",
          }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeCreatePlaylist();
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="create-playlist-title"
            className="relative mt-0 mb-4 w-full max-w-md shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-[#181818] p-6 shadow-2xl sm:my-auto"
          >
            {/* Close Button */}
            <button
              onClick={closeCreatePlaylist}
              className="absolute right-4 top-4 rounded-lg p-2 text-zinc-500 transition hover:bg-white/10 hover:text-white"
              aria-label="Close modal"
            >
              <X size={18} />
            </button>

            {/* Header */}
            <div className="mb-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.07] text-white">
                <Music2 size={23} />
              </div>

              <h2
                id="create-playlist-title"
                className="text-xl font-semibold text-white"
              >
                Create Playlist
              </h2>

              <p className="mt-1 text-sm leading-relaxed text-zinc-500">
                Give your new playlist a name and start collecting
                your favorite tracks.
              </p>
            </div>

            {/* Playlist Name Input */}
            <form
              onSubmit={(event) => {
                event.preventDefault();
                handleCreatePlaylist();
              }}
            >
              <div className="mb-6">
                <label
                  htmlFor="playlist-name"
                  className="mb-2 block text-xs font-medium uppercase tracking-wider text-zinc-400"
                >
                  Playlist Name
                </label>

                <input
                  id="playlist-name"
                  type="text"
                  value={newPlaylistName}
                  onChange={(event) =>
                    setNewPlaylistName(event.target.value)
                  }
                  placeholder="My awesome playlist..."
                  maxLength={50}
                  className="w-full rounded-xl border border-white/10 bg-white/[0.05] px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-white/30 focus:bg-white/[0.08]"
                />

                <p className="mt-2 text-right text-xs text-zinc-600">
                  {newPlaylistName.length}/50
                </p>
              </div>

              {/* Actions */}
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={closeCreatePlaylist}
                  className="rounded-xl px-4 py-2.5 text-sm text-zinc-400 transition hover:bg-white/[0.06] hover:text-white"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={!newPlaylistName.trim()}
                  className="rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Create Playlist
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
