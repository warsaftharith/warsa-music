
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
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

    window.addEventListener(
      "beforeinstallprompt",
      handleBeforeInstall
    );

    window.addEventListener("appinstalled", handleInstalled);

    return () => {
      window.removeEventListener(
        "beforeinstallprompt",
        handleBeforeInstall
      );

      window.removeEventListener(
        "appinstalled",
        handleInstalled
      );
    };
  }, []);

  const handleInstall = async () => {
    if (!installPrompt) return;

    installPrompt.prompt();
    await installPrompt.userChoice;

    setInstallPrompt(null);
  };

  // Kunci scroll halaman ketika modal terbuka
  useEffect(() => {
    if (!showIOSGuide) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [showIOSGuide]);

  if (isInstalled) return null;

  const isIOS = /iphone|ipad|ipod/i.test(
    window.navigator.userAgent
  );

  const buttonClass =
    "flex shrink-0 items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/10";

  // Android / Chrome
  if (installPrompt) {
    return (
      <button onClick={handleInstall} className={buttonClass}>
        <Download size={16} />
        <span>Install App</span>
      </button>
    );
  }

  // Bukan iOS
  if (!isIOS) return null;

  return (
    <>
      {/* Tombol Install */}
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

      {/* Modal menggunakan React Portal */}
      {showIOSGuide &&
        createPortal(
          <div
            className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/70 p-4"
            onClick={() => setShowIOSGuide(false)}
          >
            <div
              className="relative w-full max-w-[360px] max-h-[85dvh] overflow-y-auto rounded-2xl border border-white/10 bg-zinc-900 p-6 text-white shadow-2xl"
              onClick={(event) => event.stopPropagation()}
            >
              {/* Tombol Close */}
              <button
                onClick={() => setShowIOSGuide(false)}
                aria-label="Close"
                className="absolute right-4 top-4 rounded-full p-2 text-zinc-400 transition hover:bg-white/10 hover:text-white"
              >
                <X size={19} />
              </button>

              {/* Header */}
              <div className="mb-5 flex flex-col items-center text-center">
                <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
                  <Download size={26} />
                </div>

                <h2 className="text-lg font-bold">
                  Install Warsa Music
                </h2>

                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  Tambahkan Warsa Music ke Home Screen agar lebih mudah
                  diakses seperti aplikasi biasa.
                </p>
              </div>

              {/* Panduan */}
              <div className="space-y-4">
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

              {/* Tombol Mengerti */}
              <button
                onClick={() => setShowIOSGuide(false)}
                className="mt-6 w-full rounded-xl bg-white py-3 text-sm font-bold text-black transition hover:bg-zinc-200"
              >
                Mengerti
              </button>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
