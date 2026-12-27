
import { Music2, ListMusic } from "lucide-react";

export default function PlaylistPage({ playlist, tracks, onPlay }) {
  if (!playlist) return null;

  const accentStyle = {
    color: "var(--accent-color)",
  };

  return (
    <section>
      {/* Playlist Header */}
      <div className="mb-7">
        <div
          className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/[0.06]"
          style={accentStyle}
        >
          <ListMusic size={26} />
        </div>

        <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
          Playlist
        </p>

        <h1
          className="mt-3 text-3xl font-bold"
          style={accentStyle}
        >
          {playlist.name}
        </h1>

        <p className="mt-2 text-sm text-zinc-500">
          {tracks.length} tracks
        </p>
      </div>

      {/* Track List */}
      <div className="space-y-2">
        {tracks.map((track) => (
          <button
            key={track.id}
            onClick={() => onPlay(track)}
            className="group flex w-full items-center gap-4 rounded-xl p-3 text-left transition hover:bg-white/[0.05]"
          >
            {/* Track Cover */}
            <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white/[0.05]">
              {track.cover ? (
                <img
                  src={track.cover}
                  alt={track.title}
                  className="h-full w-full object-cover"
                />
              ) : (
                <Music2
                  size={20}
                  className="text-zinc-400 transition group-hover:text-white"
                />
              )}
            </div>

            {/* Track Information */}
            <div className="min-w-0">
              <p
                className="truncate text-sm font-semibold text-white transition group-hover:text-[var(--accent-color)]"
              >
                {track.title}
              </p>

              <p className="mt-1 truncate text-xs text-zinc-500">
                {track.artist}
              </p>
            </div>
          </button>
        ))}

        {/* Empty Playlist */}
        {tracks.length === 0 && (
          <p className="rounded-xl bg-white/[0.03] p-8 text-center text-sm text-zinc-500">
            Playlist ini masih kosong. Fitur menambahkan lagu akan kita buat berikutnya.
          </p>
        )}
      </div>
    </section>
  );
}
