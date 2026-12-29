
import { useEffect, useState } from "react";
import {
  Download,
  X,
  Share,
  PlusSquare,
} from "lucide-react";

export default function InstallPWA() {
  const [installPrompt, setInstallPrompt] = useState(null);
  const [isInstalled, setIsInstalled] = useState(false);

  const [showIOSGuide, setShowIOSGuide] = useState(false);

  const [hasSeenIOSGuide, setHasSeenIOSGuide] = useState(
    () => localStorage.getItem("warsa-ios-guide-seen") === "true"
  );

  useEffect(() => {
    const checkInstalled = () => {
      const installed =
        window.matchMedia("(display-mode: standalone)").matches ||
        window.navigator.standalone === true;

      setIsInstalled(installed);
    };

    checkInstalled();

    const handleBeforeInstall = (event) => {
      event.preventDefault();
      setInstallPrompt(event);
    };

    const handleInstalled = () => {
      setIsInstalled(true);
      setInstallPrompt(null);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstall);
    window.addEventListener("appinstalled", handleInstalled);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
      window.removeEventListener("appinstalled", handleInstalled);
    };
  }, []);

  // Lock background scroll ketika modal terbuka
  useEffect(() => {
    if (!showIOSGuide) return;

    const previousOverflow = document.body.style.overflow;
    const previousOverscroll = document.body.style.overscrollBehavior;

    document.body.style.overflow = "hidden";
    document.body.style.overscrollBehavior = "none";

    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.overscrollBehavior = previousOverscroll;
    };
  }, [showIOSGuide]);

  const handleInstall = async () => {
    if (!installPrompt) return;

    installPrompt.prompt();
    await installPrompt.userChoice;

    setInstallPrompt(null);
  };

  const closeIOSGuide = () => {
    setShowIOSGuide(false);
  };

  const finishIOSGuide = () => {
    localStorage.setItem("warsa-ios-guide-seen", "true");

    setHasSeenIOSGuide(true);
    setShowIOSGuide(false);
  };

  if (isInstalled) return null;

  const isIOS = /iphone|ipad|ipod/i.test(
    window.navigator.userAgent
  );

  const buttonClass =
    "flex shrink-0 items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/10";

  // Android / Chrome
  if (installPrompt) {
    return (
      <button
        onClick={handleInstall}
        className={buttonClass}
      >
        <Download size={16} />
        <span>Install App</span>
      </button>
    );
  }

  if (!isIOS || hasSeenIOSGuide) return null;

  return (
    <>
      <button
        onClick={() => setShowIOSGuide(true)}
        className={buttonClass}
      >
        <Download size={16} />
        <span className="hidden sm:inline">
          Add to Home Screen
        </span>
        <span className="sm:hidden">Install</span>
      </button>

      {showIOSGuide && (
        <div
          className="
            fixed inset-0 z-[100000]
            flex items-end justify-center
            overflow-y-auto
            bg-black/70
            px-4
            pt-[calc(env(safe-area-inset-top)+16px)]
            pb-[calc(env(safe-area-inset-bottom)+16px)]
            sm:items-center
          "
          onClick={closeIOSGuide}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-guide-title"
            className="
              relative flex w-full max-w-[420px]
              max-h-[85dvh] flex-col
              overflow-hidden
              rounded-3xl
              border border-white/10
              bg-zinc-900 text-white
              shadow-2xl
              animate-in fade-in slide-in-from-bottom-4 duration-200
            "
            onClick={(event) => event.stopPropagation()}
          >
            {/* Header - selalu terlihat */}
            <div className="relative shrink-0 border-b border-white/10 px-6 pb-4 pt-6">
              <button
                onClick={closeIOSGuide}
                aria-label="Close"
                className="
                  absolute right-4 top-4
                  rounded-full p-2
                  text-zinc-400
                  transition hover:bg-white/10 hover:text-white
                "
              >
                <X size={19} />
              </button>

              <div className="flex flex-col items-center text-center">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
                  <Download size={24} />
                </div>

                <h2
                  id="ios-guide-title"
                  className="text-lg font-bold"
                >
                  Install Warsa Music
                </h2>

                <p className="mt-2 max-w-xs text-sm leading-relaxed text-zinc-400">
                  Tambahkan Warsa Music ke Home Screen agar lebih
                  mudah diakses seperti aplikasi biasa.
                </p>
              </div>
            </div>

            {/* Content - bisa di-scroll */}
            <div
              className="
                min-h-0 flex-1
                overflow-y-auto
                overscroll-contain
                px-6 py-5
              "
            >
              <div className="space-y-3">
                <div className="flex items-center gap-3 rounded-xl bg-white/5 p-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10">
                    <Share size={20} />
                  </div>

                  <div>
                    <p className="text-sm font-semibold">
                      1. Tekan tombol Share
                    </p>
                    <p className="text-xs text-zinc-400">
                      Buka menu Share di Safari.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl bg-white/5 p-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10">
                    <PlusSquare size={20} />
                  </div>

                  <div>
                    <p className="text-sm font-semibold">
                      2. Pilih Add to Home Screen
                    </p>
                    <p className="text-xs text-zinc-400">
                      Cari pilihan tersebut di menu Share.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl bg-white/5 p-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10">
                    <Download size={20} />
                  </div>

                  <div>
                    <p className="text-sm font-semibold">
                      3. Tekan Add
                    </p>
                    <p className="text-xs text-zinc-400">
                      Warsa Music siap dibuka dari Home Screen.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer - selalu terlihat */}
            <div
              className="
                shrink-0 border-t border-white/10
                bg-zinc-900
                px-6 pt-4
                pb-[calc(env(safe-area-inset-bottom)+16px)]
              "
            >
              <button
                onClick={finishIOSGuide}
                className="
                  w-full rounded-xl
                  bg-white py-3
                  text-sm font-bold text-black
                  transition hover:bg-zinc-200
                "
              >
                Mengerti
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
