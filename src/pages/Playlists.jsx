
import { useState } from "react";

import {
  ListMusic,
  Plus,
  Music2,
  MoreHorizontal,
  Trash2,
  Pencil,
  AlertTriangle,
  Check,
} from "lucide-react";

export default function PlaylistsPage({
  playlists = [],
  setActivePage,
  onCreatePlaylist,
  onRenamePlaylist,
  onDeletePlaylist,
}) {
  const [playlistToDelete, setPlaylistToDelete] = useState(null);
  const [playlistToRename, setPlaylistToRename] = useState(null);
  const [editName, setEditName] = useState("");
  const [openMenuId, setOpenMenuId] = useState(null);

  const accentStyle = {
    color: "var(--accent-color)",
  };

  function startRename(playlist) {
    setPlaylistToRename(playlist);
    setEditName(playlist.name);
    setOpenMenuId(null);
  }

  function saveRename() {
    const cleanName = editName.trim();

    if (!playlistToRename || !cleanName) return;

    onRenamePlaylist?.(playlistToRename.id, cleanName);
    setPlaylistToRename(null);
    setEditName("");
  }

  function cancelRename() {
    setPlaylistToRename(null);
    setEditName("");
  }

  function confirmDelete() {
    if (!playlistToDelete) return;

    onDeletePlaylist?.(playlistToDelete.id);
    setPlaylistToDelete(null);
  }

  return (
    <div className="space-y-7 pb-10 sm:space-y-8">
      {/* Header */}
      <section className="flex flex-col gap-5 pt-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:pt-4">
        <div className="min-w-0">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-500 sm:text-[11px] sm:tracking-[0.25em]">
            YOUR MUSIC COLLECTION
          </p>

          <h1
            className="text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl"
            style={accentStyle}
          >
            My Playlists
          </h1>

          <p className="mt-2 text-sm text-zinc-400">
            All your playlists in one place.
          </p>
        </div>

        <button
          type="button"
          onClick={onCreatePlaylist}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-black transition-colors hover:bg-zinc-300 sm:w-auto"
        >
          <Plus size={18} />
          Create Playlist
        </button>
      </section>

      {/* Playlist Collection */}
      {playlists.length > 0 ? (
        <section>
          <div className="mb-4 flex items-center justify-between gap-3 sm:mb-5">
            <h2
              className="text-sm font-semibold"
              style={accentStyle}
            >
              Your Collection
            </h2>

            <span className="shrink-0 text-xs text-zinc-500">
              {playlists.length} playlists
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
            {playlists.map((playlist) => (
              <article
                key={playlist.id}
                className="group relative min-w-0 rounded-xl border border-white/[0.07] bg-white/[0.035] p-2.5 transition-colors hover:border-white/20 hover:bg-white/[0.07] sm:rounded-2xl sm:p-3"
              >
                {/* Playlist Cover */}
                <button
                  type="button"
                  onClick={() => setActivePage(`playlist-${playlist.id}`)}
                  className="block w-full min-w-0 text-left"
                >
                  <div className="relative mb-3 flex aspect-square w-full items-center justify-center overflow-hidden rounded-lg border border-white/[0.06] bg-gradient-to-br from-[#303030] to-[#111111] sm:mb-4 sm:rounded-xl">
                    {playlist.cover ? (
                      <img
                        src={playlist.cover}
                        alt={`${playlist.name} cover`}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                    ) : (
                      <ListMusic
                        size={42}
                        strokeWidth={1.2}
                        className="text-zinc-500 transition-colors group-hover:text-white sm:size-[54px]"
                      />
                    )}
                  </div>

                  <h3
                    className="truncate text-sm font-semibold"
                    style={accentStyle}
                    title={playlist.name}
                  >
                    {playlist.name}
                  </h3>

                  <p className="mt-1 text-xs text-zinc-500">
                    {playlist.trackIds?.length || 0} songs
                  </p>
                </button>

                {/* More Options */}
                <div className="absolute right-3 top-3 sm:right-4 sm:top-4">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenMenuId(
                        openMenuId === playlist.id ? null : playlist.id
                      )
                    }
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-black/70 text-zinc-300 transition-colors hover:bg-white/15 hover:text-white md:opacity-0 md:group-hover:opacity-100"
                    aria-label="Playlist options"
                    aria-expanded={openMenuId === playlist.id}
                  >
                    <MoreHorizontal size={19} />
                  </button>

                  {openMenuId === playlist.id && (
                    <div className="absolute right-0 top-11 z-30 w-44 rounded-xl border border-white/10 bg-[#181818] p-1 shadow-2xl">
                      <button
                        type="button"
                        onClick={() => startRename(playlist)}
                        className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-xs text-zinc-300 transition-colors hover:bg-white/[0.06] hover:text-white"
                      >
                        <Pencil size={15} />
                        Rename Playlist
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setPlaylistToDelete(playlist);
                          setOpenMenuId(null);
                        }}
                        className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-xs text-red-400 transition-colors hover:bg-white/[0.06]"
                      >
                        <Trash2 size={15} />
                        Delete Playlist
                      </button>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : (
        /* Empty State */
        <section className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 bg-white/[0.025] px-5 py-14 text-center sm:rounded-3xl sm:px-6 sm:py-20">
          <div
            className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] sm:h-16 sm:w-16 sm:rounded-2xl"
            style={accentStyle}
          >
            <Music2 size={28} />
          </div>

          <h2
            className="text-lg font-semibold"
            style={accentStyle}
          >
            No playlists yet
          </h2>

          <p className="mt-2 max-w-xs text-sm leading-6 text-zinc-500">
            Create your first playlist and start collecting the music you love.
          </p>

          <button
            type="button"
            onClick={onCreatePlaylist}
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-black transition-colors hover:bg-zinc-300"
          >
            <Plus size={17} />
            Create Your First Playlist
          </button>
        </section>
      )}

      {/* Rename Modal */}
      {playlistToRename && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center overflow-y-auto bg-black/70 px-4 py-6 backdrop-blur-md">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="rename-playlist-title"
            className="my-auto w-full max-w-sm rounded-2xl border border-white/10 bg-[#181818] p-5 shadow-2xl sm:p-6"
          >
            <div
              className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] sm:h-12 sm:w-12"
              style={accentStyle}
            >
              <Pencil size={21} />
            </div>

            <h2
              id="rename-playlist-title"
              className="text-lg font-semibold"
              style={accentStyle}
            >
              Rename Playlist
            </h2>

            <p className="mt-2 text-sm text-zinc-400">
              Enter a new name for your playlist.
            </p>

            <input
              type="text"
              autoFocus
              value={editName}
              onChange={(event) => setEditName(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") saveRename();
                if (event.key === "Escape") cancelRename();
              }}
              placeholder="Playlist name"
              className="mt-5 w-full min-w-0 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-base text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-white/30 sm:text-sm"
            />

            <div className="mt-6 flex justify-end gap-2 sm:gap-3">
              <button
                type="button"
                onClick={cancelRename}
                className="rounded-xl px-4 py-2.5 text-sm text-zinc-400 transition-colors hover:bg-white/[0.06] hover:text-white"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={saveRename}
                disabled={!editName.trim()}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-zinc-300 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Check size={16} />
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      {playlistToDelete && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center overflow-y-auto bg-black/70 px-4 py-6 backdrop-blur-md">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-playlist-title"
            className="my-auto w-full max-w-sm rounded-2xl border border-white/10 bg-[#181818] p-5 shadow-2xl sm:p-6"
          >
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-red-500/20 bg-red-500/10 text-red-400 sm:h-12 sm:w-12">
              <AlertTriangle size={22} />
            </div>

            <h2
              id="delete-playlist-title"
              className="text-lg font-semibold text-white"
            >
              Delete Playlist?
            </h2>

            <p className="mt-2 break-words text-sm leading-6 text-zinc-400">
              Are you sure you want to delete{" "}
              <span
                className="font-semibold"
                style={accentStyle}
              >
                {playlistToDelete.name}
              </span>
              ? This action cannot be undone.
            </p>

            <div className="mt-6 flex justify-end gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => setPlaylistToDelete(null)}
                className="rounded-xl px-4 py-2.5 text-sm text-zinc-400 transition-colors hover:bg-white/[0.06] hover:text-white"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={confirmDelete}
                className="rounded-xl bg-red-500 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
