
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Music2,
  X,
  ImagePlus,
  Trash2,
} from "lucide-react";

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
import useDownloads from "./hooks/useDownloads";

// Pages
import Home from "./pages/Home";
import DiscoverPage from "./pages/Discover";
import LibraryPage from "./pages/Library";
import FavoritesPage from "./pages/Favorites";
import PlaylistPage from "./pages/Playlist";
import SettingsPage from "./pages/Settings";
import PlaylistsPage from "./pages/Playlists";
import ArtistPage from "./pages/Artist";
import DownloadManager from "./pages/DownloadManager";

// Data
import { tracks } from "./data/tracks";
import { artists } from "./data/artists";

const STORAGE_URL =
  "https://raw.githubusercontent.com/warsaftharith/music-storage/main/data";

const API_CACHE_KEY = "warsa_music_api_cache_v1";

// Read API Cache
function readStorageCache() {
  try {
    const cached = localStorage.getItem(API_CACHE_KEY);

    if (!cached) {
      return {
        tracks: [],
        artists: [],
        albums: [],
      };
    }

    const data = JSON.parse(cached);

    return {
      tracks: Array.isArray(data.tracks) ? data.tracks : [],
      artists: Array.isArray(data.artists) ? data.artists : [],
      albums: Array.isArray(data.albums) ? data.albums : [],
    };
  } catch (error) {
    console.error("Gagal membaca API cache:", error);

    return {
      tracks: [],
      artists: [],
      albums: [],
    };
  }
}

// Save API Cache
function saveStorageCache(partialData) {
  try {
    const currentCache = readStorageCache();

    const updatedCache = {
      ...currentCache,
      ...partialData,
    };

    localStorage.setItem(
      API_CACHE_KEY,
      JSON.stringify(updatedCache)
    );

    return true;
  } catch (error) {
    console.error("Gagal menyimpan API cache:", error);
    return false;
  }
}

// Compress Playlist Image
function compressPlaylistImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      const image = new Image();

      image.onload = () => {
        const maxSize = 640;

        const scale = Math.min(
          1,
          maxSize / Math.max(image.width, image.height)
        );

        const canvas = document.createElement("canvas");

        canvas.width = Math.max(
          1,
          Math.round(image.width * scale)
        );

        canvas.height = Math.max(
          1,
          Math.round(image.height * scale)
        );

        const context = canvas.getContext("2d");

        if (!context) {
          reject(new Error("Gagal memproses gambar."));
          return;
        }

        context.drawImage(
          image,
          0,
          0,
          canvas.width,
          canvas.height
        );

        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };

      image.onerror = () => {
        reject(new Error("Gambar tidak dapat dibaca."));
      };

      image.src = reader.result;
    };

    reader.onerror = () => {
      reject(new Error("Gagal membaca gambar."));
    };

    reader.readAsDataURL(file);
  });
}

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

  // PWA Installed Detection
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(display-mode: standalone)"
    );

    const checkInstalled = () => {
      const installed =
        mediaQuery.matches ||
        window.navigator.standalone === true;

      setIsInstalled(installed);
    };

    checkInstalled();

    mediaQuery.addEventListener("change", checkInstalled);
    window.addEventListener("appinstalled", checkInstalled);

    return () => {
      mediaQuery.removeEventListener("change", checkInstalled);
      window.removeEventListener("appinstalled", checkInstalled);
    };
  }, []);

  // Additional Music Storage Data
  const [initialStorageCache] = useState(readStorageCache);

  const [additionalTracks, setAdditionalTracks] = useState(
    initialStorageCache.tracks
  );

  const [additionalArtists, setAdditionalArtists] = useState(
    initialStorageCache.artists
  );

  const [additionalAlbums, setAdditionalAlbums] = useState(
    initialStorageCache.albums
  );

  // Music Storage Loading States
  const [isTracksLoading, setIsTracksLoading] = useState(
    initialStorageCache.tracks.length === 0
  );

  const [isArtistsAlbumsLoading, setIsArtistsAlbumsLoading] =
    useState(
      initialStorageCache.artists.length === 0 &&
      initialStorageCache.albums.length === 0
    );

  const isStorageLoading =
    isTracksLoading || isArtistsAlbumsLoading;
  
  // Download Manager
  const {
    downloads,
    storage,
    totalDownloadSize,
    isLoading: isDownloadsLoading,
    refreshDownloads,
    download: downloadTrackFromApp,
    isDownloaded,
    isDownloading,
    getDownloadProgress,
    removeDownload,
    removeAllDownloads,
  } = useDownloads();


  // Artist Download State
  const [downloadingArtistId, setDownloadingArtistId] =
    useState(null);

  // Handle Track Download
  async function handleDownloadTrack(track) {
    try {
      await downloadTrackFromApp(track);
    } catch (error) {
      console.error("Download track error:", error);
      alert(error.message || "Gagal mengunduh lagu.");
    }
  }

  // Download All Artist Tracks
  async function handleDownloadAllArtist(artist, artistTracks) {
    if (
      !artist ||
      !Array.isArray(artistTracks) ||
      artistTracks.length === 0 ||
      downloadingArtistId
    ) {
      return;
    }

    setDownloadingArtistId(artist.id);

    let successCount = 0;
    let skippedCount = 0;
    const failedTracks = [];

    try {
      // Download satu per satu agar tidak membebani koneksi.
      for (const track of artistTracks) {
        // Lewati lagu yang sudah ada di Download Manager.
        if (isDownloaded(track.id)) {
          skippedCount++;
          continue;
        }

        try {
          await downloadTrackFromApp(track);
          successCount++;
        } catch (error) {
          console.error(
            `Gagal mengunduh ${track.title}:`,
            error
          );

          failedTracks.push(track.title);
        }
      }

      await refreshDownloads();

      // Tampilkan hasil setelah seluruh proses selesai.
      if (failedTracks.length > 0) {
        alert(
          `Download ${artist.name} selesai.\n\n` +
          `Berhasil: ${successCount} lagu\n` +
          `Sudah tersedia: ${skippedCount} lagu\n` +
          `Gagal: ${failedTracks.length} lagu\n\n` +
          `Lagu yang gagal:\n${failedTracks.join("\n")}`
        );
      } else {
        alert(
          `Download ${artist.name} selesai!\n\n` +
          `Berhasil diunduh: ${successCount} lagu\n` +
          `Sudah tersedia: ${skippedCount} lagu`
        );
      }
    } catch (error) {
      console.error("Artist download error:", error);
      alert(
        error.message ||
        `Gagal mengunduh lagu dari ${artist.name}.`
      );
    } finally {
      setDownloadingArtistId(null);
    }
  }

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

        saveStorageCache({
          tracks: validTracks,
        });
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

        saveStorageCache({
          artists: validArtists,
          albums: validAlbums,
        });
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

  const [newPlaylistImage, setNewPlaylistImage] =
    useState(null);

  const [newPlaylistPreview, setNewPlaylistPreview] =
    useState("");

  const [isCreatingPlaylist, setIsCreatingPlaylist] =
    useState(false);

  const imageInputRef = useRef(null);

  // Preserve Main Content Scroll Position
  const mainScrollPosition = useRef(0);

  useEffect(() => {
    if (!showCreatePlaylist) return;

    const main = document.getElementById(
      "main-scroll-container"
    );

    if (!main) return;

    mainScrollPosition.current = main.scrollTop;

    const previousOverflow = main.style.overflowY;
    main.style.overflowY = "hidden";

    return () => {
      main.style.overflowY = previousOverflow;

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
    setNewPlaylistImage(null);
    setNewPlaylistPreview("");
    setShowCreatePlaylist(true);
  }

  // Close Create Playlist Modal
  function closeCreatePlaylist() {
    document.getElementById("playlist-name")?.blur();

    setShowCreatePlaylist(false);
    setNewPlaylistName("");
    setNewPlaylistImage(null);
    setNewPlaylistPreview("");
    setIsCreatingPlaylist(false);

    if (imageInputRef.current) {
      imageInputRef.current.value = "";
    }
  }

  // Handle Playlist Image Selection
  function handlePlaylistImageChange(event) {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("File harus berupa gambar.");
      event.target.value = "";
      return;
    }

    if (file.size > 8 * 1024 * 1024) {
      alert("Ukuran gambar maksimal 8 MB.");
      event.target.value = "";
      return;
    }

    setNewPlaylistImage(file);

    const reader = new FileReader();

    reader.onload = () => {
      setNewPlaylistPreview(reader.result);
    };

    reader.onerror = () => {
      alert("Gagal membaca gambar.");
      setNewPlaylistImage(null);
      setNewPlaylistPreview("");
    };

    reader.readAsDataURL(file);
  }

  // Remove Selected Playlist Image
  function removePlaylistImage() {
    setNewPlaylistImage(null);
    setNewPlaylistPreview("");

    if (imageInputRef.current) {
      imageInputRef.current.value = "";
    }
  }

  // Save New Playlist
  async function handleCreatePlaylist() {
    const name = newPlaylistName.trim();

    if (!name || isCreatingPlaylist) return;

    setIsCreatingPlaylist(true);

    try {
      let cover = "";

      if (newPlaylistImage) {
        cover = await compressPlaylistImage(newPlaylistImage);
      }

      addNewPlaylist(name, cover);

      closeCreatePlaylist();
    } catch (error) {
      console.error("Create playlist error:", error);
      alert(error.message || "Gagal membuat playlist.");
      setIsCreatingPlaylist(false);
    }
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

  // Open Download Manager
  function handleOpenDownloads() {
    setSearch("");
    setActivePage("downloads");
    refreshDownloads();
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

  // Shared Home Props
  const homeProps = {
    tracks: allTracks,
    artists: allArtists,
    isStorageLoading,
    onPlay: playTrack,
    onDownload: handleDownloadTrack,
    isDownloaded,
    isDownloading,
    getDownloadProgress,
    isInstalled,
    playlists,
    onAddTrackToPlaylist: addTrackToPlaylist,
    onCreatePlaylist: createPlaylist,
    onOpenArtist: (artistId) =>
      setActivePage(`artist-${artistId}`),
  };

  // Page Rendering
  function renderPage() {
    // Home
    if (activePage === "home") {
      return <Home {...homeProps} />;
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

          // Download - khusus PWA
          onDownload={handleDownloadTrack}
          isDownloaded={isDownloaded}
          isDownloading={isDownloading}
          getDownloadProgress={getDownloadProgress}
          isInstalled={isInstalled}

          // Favorites - website dan PWA
          isFavorite={isFavorite}
          onToggleFavorite={toggleFavorite}
        />
      );
    }


    // Library
    if (activePage === "library") {
      return (
        <LibraryPage
          tracks={downloads}
          onPlay={playTrack}
          playlists={playlists}
          onAddTrackToPlaylist={addTrackToPlaylist}
          onCreatePlaylist={createPlaylist}
        />
      );
    }

    // Favorites
    if (activePage === "favorites") {
      return (
        <FavoritesPage
          tracks={favoriteTracks}
          onPlay={playTrack}
          onDownload={handleDownloadTrack}
          isDownloaded={isDownloaded}
          isDownloading={isDownloading}
          getDownloadProgress={getDownloadProgress}
          isInstalled={isInstalled}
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

    // Download Manager
    if (activePage === "downloads") {
      return (
        <DownloadManager
          downloads={downloads}
          storage={storage}
          totalDownloadSize={totalDownloadSize}
          isLoading={isDownloadsLoading}
          onDelete={removeDownload}
          onDeleteAll={removeAllDownloads}
          onRefresh={refreshDownloads}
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
          onDownload={handleDownloadTrack}
          onDownloadAll={(tracksToDownload) =>
            handleDownloadAllArtist(
              selectedArtist,
              tracksToDownload
            )
          }
          isDownloaded={isDownloaded}
          isDownloading={isDownloading}
          getDownloadProgress={getDownloadProgress}
          isDownloadingAll={
            downloadingArtistId === selectedArtist.id
          }
          isInstalled={isInstalled}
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
          onDownload={handleDownloadTrack}
          isDownloaded={isDownloaded}
          isDownloading={isDownloading}
          getDownloadProgress={getDownloadProgress}
          isInstalled={isInstalled}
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
    return <Home {...homeProps} />;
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
        onOpenDownloads={handleOpenDownloads}
        downloadCount={downloads.length}
        onDownload={handleDownloadTrack}
        isDownloaded={isDownloaded}
        isDownloading={isDownloading}
        getDownloadProgress={getDownloadProgress}
        isInstalled={isInstalled}
        theme={settings.theme}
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
              type="button"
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

            
              {/* Create Playlist Form */}
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  handleCreatePlaylist();
                }}
              >
                {/* Playlist Cover Upload */}
                <div className="mb-6">
                  <div className="mb-3 flex items-center justify-between">
                    <label className="block text-xs font-medium uppercase tracking-wider text-zinc-400">
                      Playlist Cover
                    </label>

                    <span className="text-[10px] text-zinc-600">
                      Optional
                    </span>
                  </div>

                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                    {/* Image Preview */}
                    <div className="relative flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-white/[0.05]">
                      {newPlaylistPreview ? (
                        <img
                          src={newPlaylistPreview}
                          alt="Playlist cover preview"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex flex-col items-center gap-2 text-zinc-600">
                          <Music2 size={30} />
                          <span className="text-[9px]">
                            No Cover
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Upload Controls */}
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-zinc-300">
                        {newPlaylistImage
                          ? newPlaylistImage.name
                          : "Choose your cover"}
                      </p>

                      <p className="mt-1 text-xs leading-relaxed text-zinc-600">
                        JPG, PNG, WEBP
                        <br />
                        Maximum size 8 MB
                      </p>

                      <div className="mt-3 flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => imageInputRef.current?.click()}
                          className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.06] px-3 py-2 text-xs font-medium text-zinc-300 transition hover:bg-white/[0.12] hover:text-white"
                        >
                          <ImagePlus size={15} />
                          {newPlaylistImage ? "Change Image" : "Choose Image"}
                        </button>

                        {newPlaylistImage && (
                          <button
                            type="button"
                            onClick={removePlaylistImage}
                            className="inline-flex items-center gap-2 rounded-lg border border-red-500/20 bg-red-500/10 px-3 py-2 text-xs font-medium text-red-400 transition hover:bg-red-500/20"
                          >
                            <Trash2 size={14} />
                            Remove
                          </button>
                        )}
                      </div>

                      <input
                        ref={imageInputRef}
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={handlePlaylistImageChange}
                        className="hidden"
                      />
                    </div>
                  </div>
                </div>

                {/* Playlist Name Input */}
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
                    autoComplete="off"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.05] px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-white/30 focus:bg-white/[0.08]"
                  />

                  <p className="mt-2 text-right text-xs text-zinc-600 tabular-nums">
                    {newPlaylistName.length}/50
                  </p>
                </div>

                {/* Actions */}
                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={closeCreatePlaylist}
                    disabled={isCreatingPlaylist}
                    className="rounded-xl px-4 py-2.5 text-sm text-zinc-400 transition hover:bg-white/[0.06] hover:text-white disabled:opacity-40"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={
                      !newPlaylistName.trim() ||
                      isCreatingPlaylist
                    }
                    className="rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {isCreatingPlaylist
                      ? "Creating..."
                      : "Create Playlist"}
                  </button>
                </div>
              </form>
          </div>
        </div>
      )}
    </>
  );
}
