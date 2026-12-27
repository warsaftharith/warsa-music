
import { useState } from "react";
import { MoreHorizontal, ListMusic, Check } from "lucide-react";

export default function AddToPlaylistMenu({
  track,
  playlists = [],
  onAddTrackToPlaylist,
  onCreatePlaylist,
}) {
  const [isOpen, setIsOpen] = useState(false);

  const accentStyle = {
    color: "var(--accent-color)",
  };

  function handleAdd(playlist) {
    if (playlist.trackIds?.includes(track.id)) return;

    onAddTrackToPlaylist?.(playlist.id, track.id);
    setIsOpen(false);
  }

  function handleCreatePlaylist() {
    setIsOpen(false);
    onCreatePlaylist?.();
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((current) => !current)}
        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-black/60 text-zinc-300 transition hover:bg-white/15"
        style={isOpen ? accentStyle : undefined}
        aria-label={`More options for ${track.title}`}
        aria-expanded={isOpen}
      >
        <MoreHorizontal size={20} />
      </button>

      {isOpen && (
        <>
          <button
            type="button"
            aria-label="Close menu"
            className="fixed inset-0 z-20 cursor-default"
            onClick={() => setIsOpen(false)}
          />

          <div className="absolute right-0 top-11 z-30 w-56 overflow-hidden rounded-xl border border-white/10 bg-[#181818] p-2 shadow-2xl">
            {/* Header */}
            <div className="flex items-center gap-2 border-b border-white/[0.07] px-3 py-2">
              <ListMusic size={16} style={accentStyle} />

              <span
                className="text-xs font-semibold"
                style={accentStyle}
              >
                Add to Playlist
              </span>
            </div>

            {/* Playlist List */}
            <div className="max-h-48 overflow-y-auto py-1">
              {playlists.length > 0 ? (
                playlists.map((playlist) => {
                  const alreadyAdded =
                    playlist.trackIds?.includes(track.id);

                  return (
                    <button
                      key={playlist.id}
                      type="button"
                      disabled={alreadyAdded}
                      onClick={() => handleAdd(playlist)}
                      className="flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-xs text-zinc-300 transition hover:bg-white/[0.07] disabled:cursor-default disabled:text-zinc-600"
                      style={
                        alreadyAdded ? undefined : accentStyle
                      }
                    >
                      <span className="truncate">
                        {playlist.name}
                      </span>

                      {alreadyAdded && (
                        <Check
                          size={15}
                          className="shrink-0"
                          style={accentStyle}
                        />
                      )}
                    </button>
                  );
                })
              ) : (
                <p className="px-3 py-3 text-xs text-zinc-500">
                  Belum ada playlist.
                </p>
              )}
            </div>

            {/* Create Playlist */}
            <div className="border-t border-white/[0.07] pt-1">
              <button
                type="button"
                onClick={handleCreatePlaylist}
                className="w-full rounded-lg px-3 py-2.5 text-left text-xs font-medium transition hover:bg-white/[0.07]"
                style={accentStyle}
              >
                + Create New Playlist
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
