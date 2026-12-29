
import { useEffect, useState } from "react";
import { Download, X } from "lucide-react";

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
      window.removeEventListener("appinstalled", handleInstalled);
    };
  }, []);

  const handleInstall = async () => {
    if (!installPrompt) return;

    installPrompt.prompt();

    await installPrompt.userChoice;

    setInstallPrompt(null);
  };

  if (isInstalled) return null;

  // Android / Chrome yang mendukung instalasi langsung
  if (installPrompt) {
    return (
      <button
        onClick={handleInstall}
        className="flex shrink-0 items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/10"
      >
        <Download size={16} />
        Install App
      </button>
    );
  }

  // iPhone / iPad
  const isIOS = /iphone|ipad|ipod/i.test(
    window.navigator.userAgent
  );

  if (isIOS) {
    return (
      <>
        <button
          onClick={() => setShowIOSGuide(true)}
          className="flex shrink-0 items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/10"
        >
          <Download size={16} />
          Add to Home Screen
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 p-4">
            <div className="w-full max-w-sm rounded-2xl bg-zinc-900 p-6 text-white">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-bold">
                  Install Warsa Music
                </h2>

                <button
                  onClick={() => setShowIOSGuide(false)}
                  aria-label="Close"
                >
                  <X size={20} />
                </button>
              </div>

              <p className="text-sm text-zinc-300">
                Untuk memasang Warsa Music di iPhone:
              </p>

              <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm text-zinc-200">
                <li>
                  Tekan tombol <strong>Share</strong> di Safari.
                </li>
                <li>
                  Pilih <strong>Add to Home Screen</strong>.
                </li>
                <li>
                  Tekan <strong>Add</strong> di pojok kanan atas.
                </li>
              </ol>

              <button
                onClick={() => setShowIOSGuide(false)}
                className="mt-6 w-full rounded-xl bg-white py-3 font-semibold text-black"
              >
                Mengerti
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}
