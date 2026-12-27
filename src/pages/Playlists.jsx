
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
    <div className="space-y-8 pb-10">

      {/* Header */}
      <section className="flex flex-wrap items-center justify-between gap-4 pt-4">
        <div>
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-zinc-500">
            YOUR MUSIC COLLECTION
          </p>

          <h1
            className="text-3xl font-bold tracking-tight md:text-4xl"
            style={accentStyle}
          >
            My Playlists
          </h1>

          <p className="mt-2 text-sm text-zinc-400">
            All your playlists in one place.
          </p>
        </div>

        <button
          onClick={onCreatePlaylist}
          className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-zinc-300"
        >
          <Plus size={18} />
          Create Playlist
        </button>
      </section>

      {/* Playlist Collection */}
      {playlists.length > 0 ? (
        <section>
          <div className="mb-5 flex items-center justify-between">
            <h2
              className="text-sm font-semibold"
              style={accentStyle}
            >
              Your Collection
            </h2>

            <span className="text-xs text-zinc-500">
              {playlists.length} playlists
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {playlists.map((playlist) => (
              <article
                key={playlist.id}
                className="group relative rounded-2xl border border-white/[0.07] bg-white/[0.035] p-3 transition hover:border-white/20 hover:bg-white/[0.07]"
              >
                {/* Playlist Cover */}
                <button
                  onClick={() => setActivePage(`playlist-${playlist.id}`)}
                  className="block w-full text-left"
                >
                  <div className="mb-4 flex aspect-square items-center justify-center overflow-hidden rounded-xl border border-white/[0.06] bg-gradient-to-br from-[#303030] to-[#111111]">
                    <ListMusic
                      size={54}
                      strokeWidth={1.2}
                      className="text-zinc-500 transition group-hover:text-white"
                    />
                  </div>

                  <h3
                    className="truncate text-sm font-semibold"
                    style={accentStyle}
                  >
                    {playlist.name}
                  </h3>

                  <p className="mt-1 text-xs text-zinc-500">
                    {playlist.trackIds?.length || 0} songs
                  </p>
                </button>

                {/* More Options */}
                <div className="absolute right-5 top-5">
                  <button
                    onClick={() =>
                      setOpenMenuId(
                        openMenuId === playlist.id ? null : playlist.id
                      )
                    }
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-black/70 text-zinc-300 opacity-100 transition hover:bg-white/15 hover:text-white md:opacity-0 md:group-hover:opacity-100"
                    aria-label="Playlist options"
                  >
                    <MoreHorizontal size={19} />
                  </button>

                  {openMenuId === playlist.id && (
                    <div className="absolute right-0 top-11 z-20 w-44 rounded-xl border border-white/10 bg-[#181818] p-1 shadow-2xl">
                      <button
                        onClick={() => startRename(playlist)}
                        className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-xs text-zinc-300 transition hover:bg-white/[0.06] hover:text-white"
                      >
                        <Pencil size={15} />
                        Rename Playlist
                      </button>

                      <button
                        onClick={() => {
                          setPlaylistToDelete(playlist);
                          setOpenMenuId(null);
                        }}
                        className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-xs text-red-400 transition hover:bg-white/[0.06]"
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
        <section className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/10 bg-white/[0.025] px-6 py-20 text-center">
          <div
            className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05]"
            style={accentStyle}
          >
            <Music2 size={30} />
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
            onClick={onCreatePlaylist}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-zinc-300"
          >
            <Plus size={17} />
            Create Your First Playlist
          </button>
        </section>
      )}

      {/* Rename Modal */}
      {playlistToRename && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/70 px-4 backdrop-blur-md">
          <div
            role="dialog"
            aria-modal="true"
            className="w-full max-w-sm rounded-2xl border border-white/10 bg-[#181818] p-6 shadow-2xl"
          >
            <div
              className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05]"
              style={accentStyle}
            >
              <Pencil size={22} />
            </div>

            <h2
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
              className="mt-5 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-white/30"
            />

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={cancelRename}
                className="rounded-xl px-4 py-2.5 text-sm text-zinc-400 hover:bg-white/[0.06] hover:text-white"
              >
                Cancel
              </button>

              <button
                onClick={saveRename}
                disabled={!editName.trim()}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-black transition hover:bg-zinc-300 disabled:cursor-not-allowed disabled:opacity-40"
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
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/70 px-4 backdrop-blur-md">
          <div
            role="dialog"
            aria-modal="true"
            className="w-full max-w-sm rounded-2xl border border-white/10 bg-[#181818] p-6 shadow-2xl"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-red-500/20 bg-red-500/10 text-red-400">
              <AlertTriangle size={23} />
            </div>

            <h2 className="text-lg font-semibold text-white">
              Delete Playlist?
            </h2>

            <p className="mt-2 text-sm leading-6 text-zinc-400">
              Are you sure you want to delete{" "}
              <span
                className="font-semibold"
                style={accentStyle}
              >
                {playlistToDelete.name}
              </span>
              ? This action cannot be undone.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setPlaylistToDelete(null)}
                className="rounded-xl px-4 py-2.5 text-sm text-zinc-400 hover:bg-white/[0.06] hover:text-white"
              >
                Cancel
              </button>

              <button
                onClick={confirmDelete}
                className="rounded-xl bg-red-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-600"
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
