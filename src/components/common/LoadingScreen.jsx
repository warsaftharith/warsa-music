
export default function LoadingScreen({ progress = 0, fadingOut = false }) {
  return (
    <div
      className={`fixed inset-0 z-[9999] flex items-center justify-center bg-[#080808] transition-opacity duration-700 ${
        fadingOut ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="flex w-full max-w-xs flex-col items-center px-8">
        {/* Animated Logo */}
        <div className="relative mb-5 flex h-24 w-24 items-center justify-center">
          <div className="loading-logo text-7xl font-black tracking-tighter text-white">
            W
          </div>
        </div>

        {/* Brand */}
        <h1 className="loading-brand text-2xl font-bold tracking-[0.35em] text-white">
          WARSA MUSIC
        </h1>

        <p className="mt-3 text-[10px] font-medium uppercase tracking-[0.4em] text-zinc-500">
          enjoy open-source music
        </p>

        {/* Progress Bar */}
        <div className="mt-12 w-full">
          <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-white transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="mt-3 flex items-center justify-between">
            <span className="text-[10px] font-medium tracking-[0.2em] text-zinc-500">
              LOADING
            </span>

            <span className="text-xs font-medium tabular-nums text-zinc-400">
              {progress}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
