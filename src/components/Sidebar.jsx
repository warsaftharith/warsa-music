
import { useEffect, useState } from "react";

import {
  AudioLines,
  House,
  Compass,
  Library,
  Heart,
  Plus,
  Settings,
  MoreHorizontal,
  Pencil,
  Trash2,
  Check,
  X,
  AlertTriangle,
} from "lucide-react";

const navigation = [
  { id: "home", label: "Home", icon: House },
  { id: "discover", label: "Discover", icon: Compass },
  { id: "library", label: "My Collection", icon: Library },
];

export default function Sidebar({
  activePage,
  setActivePage,
  playlists = [],
  onCreatePlaylist,
  onRenamePlaylist,
  onDeletePlaylist,
}) {
  const [openMenuId, setOpenMenuId] = useState(null);
  const [editingPlaylistId, setEditingPlaylistId] = useState(null);
  const [editName, setEditName] = useState("");
  const [playlistToDelete, setPlaylistToDelete] = useState(null);

  // Active accent color
  const activeStyle = {
    color: "var(--accent-color)",
  };

  const dotStyle = {
    backgroundColor: "var(--accent-color)",
  };

  // Close confirmation with Escape
  useEffect(() => {
    if (!playlistToDelete) return;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setPlaylistToDelete(null);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [playlistToDelete]);

  function startRename(playlist) {
    setEditingPlaylistId(playlist.id);
    setEditName(playlist.name);
    setOpenMenuId(null);
  }

  function saveRename(playlistId) {
    const cleanName = editName.trim();

    if (!cleanName) return;

    onRenamePlaylist?.(playlistId, cleanName);
    setEditingPlaylistId(null);
    setEditName("");
  }

  function cancelRename() {
    setEditingPlaylistId(null);
    setEditName("");
  }

  function confirmDelete() {
    if (!playlistToDelete) return;

    onDeletePlaylist?.(playlistToDelete.id);
    setPlaylistToDelete(null);
    setOpenMenuId(null);
  }

  return (
    <>
      <aside className="flex h-full w-[250px] shrink-0 flex-col border-r border-white/[0.08] bg-black/50 px-5 py-7 backdrop-blur-2xl">

        {/* Logo */}
        <div className="mb-12 flex items-center gap-3 px-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.08] text-white">
            <AudioLines size={23} />
          </div>

          <div>
            <h1 className="text-xl font-bold tracking-wide text-white">
              Warsa
            </h1>
            <p className="text-[10px] tracking-[0.25em] text-zinc-500">
              MUSIC EXPERIENCE
            </p>
          </div>
        </div>

        {/* Navigation Header */}
        <div className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500">
          Menu
        </div>

        {/* Navigation */}
        <nav className="space-y-2">
          {navigation.map((item) => {
            const Icon = item.icon;
            const active = activePage === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setActivePage(item.id)}
                style={active ? activeStyle : undefined}
                className={`flex w-full items-center gap-3 rounded-xl border px-3 py-3 text-sm transition-colors duration-200 ${
                  active
                    ? "border-white/10 bg-white/[0.09] font-semibold"
                    : "border-transparent text-zinc-400 hover:bg-white/[0.05] hover:text-white"
                }`}
              >
                <Icon size={19} />
                {item.label}

                {active && (
                  <span
                    className="ml-auto h-1.5 w-1.5 rounded-full"
                    style={dotStyle}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Settings */}
        <div className="mt-3">
          <button
            onClick={() => setActivePage("settings")}
            style={
              activePage === "settings" ? activeStyle : undefined
            }
            className={`flex w-full items-center gap-3 rounded-xl border px-3 py-3 text-sm transition-colors ${
              activePage === "settings"
                ? "border-white/10 bg-white/[0.09] font-semibold"
                : "border-transparent text-zinc-400 hover:bg-white/[0.05] hover:text-white"
            }`}
          >
            <Settings size={19} />
            Settings

            {activePage === "settings" && (
              <span
                className="ml-auto h-1.5 w-1.5 rounded-full"
                style={dotStyle}
              />
            )}
          </button>
        </div>

        {/* Playlists Header */}
        <div className="mb-3 mt-10 flex items-center justify-between px-3">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500">
            Your Playlists
          </span>

          <button
            onClick={onCreatePlaylist}
            className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-white/10 hover:text-white"
            aria-label="Create playlist"
          >
            <Plus size={18} />
          </button>
        </div>

        {/* Playlist List */}
        <div className="flex-1 space-y-1 overflow-y-auto">

          {/* Liked Songs */}
          <button
            onClick={() => setActivePage("favorites")}
            style={
              activePage === "favorites" ? activeStyle : undefined
            }
            className={`flex w-full items-center gap-3 rounded-xl border px-3 py-3 text-sm transition-colors ${
              activePage === "favorites"
                ? "border-white/10 bg-white/[0.09] font-semibold"
                : "border-transparent text-zinc-400 hover:bg-white/[0.05] hover:text-white"
            }`}
          >
            <Heart size={18} />
            Liked Songs

            {activePage === "favorites" && (
              <span
                className="ml-auto h-1.5 w-1.5 rounded-full"
                style={dotStyle}
              />
            )}
          </button>

          {/* User Playlists */}
          {playlists.map((playlist) => {
            const isActive = activePage === `playlist-${playlist.id}`;
            const isEditing = editingPlaylistId === playlist.id;
            const isMenuOpen = openMenuId === playlist.id;

            return (
              <div
                key={playlist.id}
                className={`group relative flex items-center rounded-xl transition ${
                  isActive ? "bg-white/[0.09]" : "hover:bg-white/[0.05]"
                }`}
              >
                {isEditing ? (
                  <div className="flex min-w-0 flex-1 items-center gap-2 px-3 py-2">
                    <input
                      autoFocus
                      value={editName}
                      maxLength={50}
                      onChange={(event) => setEditName(event.target.value)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter") saveRename(playlist.id);
                        if (event.key === "Escape") cancelRename();
                      }}
                      className="min-w-0 flex-1 rounded-md border border-white/15 bg-white/[0.06] px-2 py-1.5 text-sm text-white outline-none focus:border-white/40"
                    />

                    <button
                      onClick={() => saveRename(playlist.id)}
                      className="text-zinc-400 hover:text-white"
                      aria-label="Save playlist name"
                    >
                      <Check size={17} />
                    </button>

                    <button
                      onClick={cancelRename}
                      className="text-zinc-400 hover:text-white"
                      aria-label="Cancel rename"
                    >
                      <X size={17} />
                    </button>
                  </div>
                ) : (
                  <>
                    <button
                      onClick={() => setActivePage(`playlist-${playlist.id}`)}
                      style={isActive ? activeStyle : undefined}
                      className={`flex min-w-0 flex-1 items-center gap-3 rounded-xl px-3 py-3 text-left text-sm transition ${
                        isActive
                          ? "font-medium"
                          : "text-zinc-400 hover:text-white"
                      }`}
                    >
                      <Library size={17} className="shrink-0" />
                      <span className="truncate">{playlist.name}</span>

                      {isActive && (
                        <span
                          className="ml-auto h-1.5 w-1.5 shrink-0 rounded-full"
                          style={dotStyle}
                        />
                      )}
                    </button>

                    {/* Three Dot Menu */}
                    <button
                      onClick={() =>
                        setOpenMenuId(isMenuOpen ? null : playlist.id)
                      }
                      className={`mr-2 rounded-lg p-1.5 text-zinc-500 transition hover:bg-white/10 hover:text-white ${
                        isMenuOpen
                          ? "opacity-100"
                          : "opacity-0 group-hover:opacity-100 focus:opacity-100"
                      }`}
                      aria-label={`Options for ${playlist.name}`}
                    >
                      <MoreHorizontal size={18} />
                    </button>

                    {/* Dropdown Menu */}
                    {isMenuOpen && (
                      <div className="absolute right-2 top-full z-50 mt-1 w-40 rounded-xl border border-white/10 bg-[#191919] p-1.5 shadow-xl">
                        <button
                          onClick={() => startRename(playlist)}
                          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm text-zinc-300 transition hover:bg-white/[0.08] hover:text-white"
                        >
                          <Pencil size={15} />
                          Rename
                        </button>

                        <button
                          onClick={() => {
                            setPlaylistToDelete(playlist);
                            setOpenMenuId(null);
                          }}
                          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm text-red-400 transition hover:bg-red-500/10"
                        >
                          <Trash2 size={15} />
                          Delete
                        </button>
                      </div>
                    )}
                  </>
                )}
              </div>
            );
          })}
        </div>
      </aside>

      {/* Delete Confirmation Modal */}
      {playlistToDelete && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/70 px-4 backdrop-blur-md"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setPlaylistToDelete(null);
            }
          }}
        >
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-playlist-title"
            className="w-full max-w-sm rounded-2xl border border-white/10 bg-[#181818] p-6 shadow-2xl"
          >
            {/* Warning Icon */}
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-red-400/15 bg-red-400/[0.08] text-red-400">
              <AlertTriangle size={23} />
            </div>

            {/* Modal Content */}
            <h2
              id="delete-playlist-title"
              className="text-lg font-semibold text-white"
            >
              Delete Playlist?
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-zinc-400">
              Are you sure you want to delete{" "}
              <span className="font-medium text-white">
                "{playlistToDelete.name}"
              </span>
              ? This action cannot be undone.
            </p>

            {/* Modal Actions */}
            <div className="mt-7 flex justify-end gap-3">
              <button
                onClick={() => setPlaylistToDelete(null)}
                className="rounded-xl px-4 py-2.5 text-sm text-zinc-400 transition hover:bg-white/[0.06] hover:text-white"
              >
                Cancel
              </button>

              <button
                onClick={confirmDelete}
                className="flex items-center gap-2 rounded-xl bg-red-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-600"
              >
                <Trash2 size={15} />
                Delete Playlist
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
