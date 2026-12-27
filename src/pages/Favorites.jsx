
import { Heart, Music2 } from "lucide-react";

export default function FavoritesPage({ tracks, onPlay }) {
  const accentStyle = {
    color: "var(--accent-color)",
  };

  return (
    <section>
      {/* Header */}
      <div className="mb-7">
        <div
          className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/[0.06]"
          style={accentStyle}
        >
          <Heart size={26} />
        </div>

        <h1
          className="text-3xl font-bold"
          style={accentStyle}
        >
          Liked Songs
        </h1>

        <p className="mt-2 text-sm text-zinc-500">
          Your favorite tracks.
        </p>
      </div>

      {/* Favorite Tracks */}
      <div className="space-y-2">
        {tracks.map((track) => (
          <button
            key={track.id}
            onClick={() => onPlay(track)}
            className="group flex w-full items-center gap-4 rounded-xl p-3 text-left transition hover:bg-white/[0.05]"
          >
            {/* Cover */}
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
                  className="text-zinc-400 transition group-hover:text-[var(--accent-color)]"
                />
              )}
            </div>

            {/* Track Information */}
            <div className="min-w-0 flex-1">
              <p
                className="truncate text-sm font-semibold transition group-hover:text-[var(--accent-color)]"
                style={accentStyle}
              >
                {track.title}
              </p>

              <p className="mt-1 truncate text-xs text-zinc-500">
                {track.artist}
              </p>
            </div>

            {/* Favorite Icon */}
            <Heart
              size={17}
              className="shrink-0 fill-current"
              style={accentStyle}
            />
          </button>
        ))}

        {/* Empty State */}
        {tracks.length === 0 && (
          <div className="rounded-xl bg-white/[0.03] p-8 text-center">
            <Heart
              size={30}
              className="mx-auto mb-3"
              style={accentStyle}
            />

            <p className="text-sm text-zinc-500">
              You haven't liked any songs yet.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
