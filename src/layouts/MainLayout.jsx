
import { Music2 } from "lucide-react";

// Components
import Sidebar from "../components/Sidebar";
import MusicPlayer from "../components/MusicPlayer";
import SearchBar from "../components/SearchBar";
import MobileNavigation from "../components/MobileNavigation";
import InstallPWA from "../components/InstallPWA";

export default function MainLayout({
  children,
  activePage,
  setActivePage,
  playlists,
  onCreatePlaylist,
  onRenamePlaylist,
  onDeletePlaylist,
  search,
  onSearchChange,
  currentTrack,
  onNext,
  onPrevious,
  isFavorite,
  onToggleFavorite,
  theme = "dark",
}) {
  const isLight = theme === "light";

  return (
    <div
      className={`flex h-[100dvh] overflow-hidden transition-colors duration-300 ${
        isLight
          ? "bg-[#f5f5f5] text-[#171717]"
          : "bg-[#101014] text-white"
      }`}
    >
      {/* Desktop Sidebar */}
      <div className="hidden h-full md:block">
        <Sidebar
          activePage={activePage}
          setActivePage={setActivePage}
          playlists={playlists}
          onCreatePlaylist={onCreatePlaylist}
          onRenamePlaylist={onRenamePlaylist}
          onDeletePlaylist={onDeletePlaylist}
          theme={theme}
        />
      </div>

      {/* Main Content */}
      <main
        id="main-scroll-container"
        className={`min-h-0 min-w-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-32 transition-colors duration-300 md:px-8 ${
          isLight ? "bg-[#f5f5f5]" : "bg-[#101014]"
        }`}
      >
        {/* Header */}
        <header
          className={`sticky top-0 z-20 -mx-5 mb-8 flex items-center justify-between gap-4 border-b px-5 py-4 backdrop-blur-xl transition-colors duration-300 md:-mx-8 md:px-8 ${
            isLight
              ? "border-black/[0.08] bg-[#f5f5f5]/90"
              : "border-white/[0.05] bg-[#101014]/90"
          }`}
        >
          <div className="flex shrink-0 items-center gap-3">
            {/* Mobile Logo */}
            <div
              className={`flex h-9 w-9 items-center justify-center rounded-xl md:hidden ${
                isLight ? "bg-black/[0.06]" : "bg-white/[0.08]"
              }`}
            >
              <Music2
                size={19}
                className={isLight ? "text-[#171717]" : "text-white"}
              />
            </div>

            <span
              className={`text-sm font-semibold md:hidden ${
                isLight ? "text-[#171717]" : "text-white"
              }`}
            >
              Warsa
            </span>

            {/* Breadcrumb */}
            <span
              className={`hidden text-sm md:block ${
                isLight ? "text-zinc-500" : "text-zinc-500"
              }`}
            >
              Music /{" "}
              <span
                className={`capitalize ${
                  isLight ? "text-[#171717]" : "text-white"
                }`}
              >
                {activePage.replace("playlist-", "Playlist ")}
              </span>
            </span>
          </div>

          {/* Search and Install */}
          <div className="flex min-w-0 flex-1 items-center gap-2">
            <div className="min-w-0 flex-1">
              <SearchBar
                value={search}
                onChange={onSearchChange}
              />
            </div>

            <div className="shrink-0">
              <InstallPWA />
            </div>
          </div>
        </header>

        {/* Page Content */}
        {children}
      </main>

      {/* Music Player */}
      <MusicPlayer
        currentTrack={currentTrack}
        onNext={onNext}
        onPrevious={onPrevious}
        isFavorite={isFavorite}
        onToggleFavorite={onToggleFavorite}
      />

      {/* Mobile Navigation */}
      <MobileNavigation
        activePage={activePage}
        setActivePage={setActivePage}
        playlists={playlists}
      />
    </div>
  );
}
