import { useRef, useState } from "react";

import {
  Palette,
  Check,
  Music2,
  Info,
  HandCoins,
  ExternalLink,
  MessageSquareText,
  Mail,
  Download,
  Upload,
  RotateCcw,
  AlertTriangle,
  FileJson,
  X,
} from "lucide-react";

import AboutModal, { appInfo } from "./components/AboutModal";

const accentColors = [
  "#ffffff",
  "#ef4444",
  "#3b82f6",
  "#22c55e",
  "#eab308",
  "#a855f7",
];

const colorNames = {
  "#ffffff": "White",
  "#ef4444": "Red",
  "#3b82f6": "Blue",
  "#22c55e": "Green",
  "#eab308": "Yellow",
  "#a855f7": "Purple",
};

const contactEmail = "warsadeveloper@yahoo.com";

export default function SettingsPage({
  settings,
  playlists,
  favorites,
  onAccentColorChange,
  onRestoreData,
  onResetData,
}) {
  const [showAbout, setShowAbout] = useState(false);

  const [showResetModal, setShowResetModal] = useState(false);
  const [showRestoreModal, setShowRestoreModal] = useState(false);
  const [pendingRestore, setPendingRestore] = useState(null);
  const [dataMessage, setDataMessage] = useState("");
  const [dataError, setDataError] = useState("");

  const fileInputRef = useRef(null);

  // Create Backup JSON
  function createBackup() {
    const backup = {
      app: "Warsa Music",
      backupVersion: 1,
      createdAt: new Date().toISOString(),
      data: {
        playlists,
        favorites,
        settings,
      },
    };

    const blob = new Blob(
      [JSON.stringify(backup, null, 2)],
      { type: "application/json" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    const date = new Date().toISOString().slice(0, 10);

    link.href = url;
    link.download = `warsa-music-backup-${date}.json`;

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
  }

  // Validate Backup JSON
  function validateBackup(backup) {
    if (
      backup?.app !== "Warsa Music" ||
      backup?.backupVersion !== 1 ||
      !backup?.data
    ) {
      return false;
    }

    const { playlists, favorites, settings } = backup.data;

    if (
      !Array.isArray(playlists) ||
      !Array.isArray(favorites) ||
      !settings ||
      typeof settings !== "object" ||
      Array.isArray(settings)
    ) {
      return false;
    }

    const validPlaylists = playlists.every(
      (playlist) =>
        playlist &&
        (typeof playlist.id === "string" ||
          typeof playlist.id === "number") &&
        typeof playlist.name === "string" &&
        playlist.name.trim().length > 0 &&
        Array.isArray(playlist.trackIds) &&
        playlist.trackIds.every(
          (id) => typeof id === "string" || typeof id === "number"
        )
    );

    const validFavorites = favorites.every(
      (id) => typeof id === "string" || typeof id === "number"
    );

    const validSettings =
      ["dark", "light"].includes(settings.theme) &&
      typeof settings.accentColor === "string" &&
      /^#[0-9a-f]{6}$/i.test(settings.accentColor);

    return validPlaylists && validFavorites && validSettings;
  }

  // Select Backup File
  async function handleImportFile(event) {
    const file = event.target.files?.[0];

    setDataMessage("");
    setDataError("");

    if (!file) return;

    try {
      if (!file.name.toLowerCase().endsWith(".json")) {
        throw new Error("Please select a JSON backup file.");
      }

      const content = await file.text();
      const backup = JSON.parse(content);

      if (!validateBackup(backup)) {
        throw new Error(
          "Invalid backup file or unsupported backup version."
        );
      }

      setPendingRestore(backup.data);
      setShowRestoreModal(true);
    } catch (error) {
      setDataError(error.message || "Failed to read backup file.");
    } finally {
      event.target.value = "";
    }
  }

  // Confirm Restore
  function confirmRestore() {
    if (!pendingRestore) return;

    onRestoreData(pendingRestore);

    setPendingRestore(null);
    setShowRestoreModal(false);

    setDataMessage("Backup restored successfully.");
  }

  // Reset Without Backup
  function deleteWithoutBackup() {
    onResetData();

    setShowResetModal(false);
    setDataMessage("All personal data has been reset.");
  }

  // Backup Then Reset
  function backupAndDelete() {
    createBackup();
    onResetData();

    setShowResetModal(false);
    setDataMessage("Backup downloaded and personal data reset.");
  }

  const accentStyle = {
    color: "var(--accent-color)",
  };

  const feedbackSubject = encodeURIComponent(
    "Feedback & Suggestions - Warsa Music"
  );

  const feedbackBody = encodeURIComponent(
    "Halo Warsa,\n\nSaya ingin memberikan masukan untuk Warsa Music.\n\nJenis masukan: \nPengalaman menggunakan aplikasi: \nSaran atau laporan: \n\nTerima kasih."
  );

  const feedbackLink = `mailto:${contactEmail}?subject=${feedbackSubject}&body=${feedbackBody}`;

  return (
    <section className="space-y-6 pb-10 sm:space-y-7">
      {/* Header */}
      <div>
        <h1
          className="text-2xl font-bold sm:text-3xl"
          style={accentStyle}
        >
          Settings
        </h1>

        <p className="mt-2 text-sm text-zinc-500">
          Personalize your listening experience.
        </p>
      </div>

      {/* Appearance */}
      <div className="space-y-5 rounded-xl border border-white/[0.06] bg-[#19191f] p-4 sm:rounded-2xl sm:p-5">
        <div className="flex items-center gap-3">
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.05]"
            style={accentStyle}
          >
            <Palette size={20} />
          </div>

          <div className="min-w-0">
            <h2
              className="font-semibold"
              style={accentStyle}
            >
              Appearance
            </h2>

            <p className="text-xs text-zinc-500">
              Customize your accent color.
            </p>
          </div>
        </div>

        {/* Accent Color */}
        <div>
          <p
            className="mb-3 text-sm font-medium"
            style={accentStyle}
          >
            Accent Color
          </p>

          <div className="flex flex-wrap items-center gap-3">
            {accentColors.map((color) => (
              <button
                key={color}
                type="button"
                onClick={() => onAccentColorChange(color)}
                aria-label={`Select ${colorNames[color]} color`}
                aria-pressed={settings.accentColor === color}
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                  settings.accentColor === color
                    ? "border-white"
                    : "border-transparent"
                }`}
                style={{ backgroundColor: color }}
              >
                {settings.accentColor === color && (
                  <Check
                    size={16}
                    className={
                      color === "#ffffff"
                        ? "text-black"
                        : "text-white"
                    }
                  />
                )}
              </button>
            ))}

            {/* Custom Color */}
            <label
              title="Choose custom color"
              className="relative flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-white/20 bg-gradient-to-br from-red-500 via-blue-500 to-green-500"
            >
              <input
                type="color"
                value={settings.accentColor}
                onChange={(event) =>
                  onAccentColorChange(event.target.value)
                }
                aria-label="Choose custom accent color"
                className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
              />

              <Palette size={17} className="text-white" />
            </label>
          </div>

          {/* Selected Color */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span
              className="h-3 w-3 shrink-0 rounded-full"
              style={{
                backgroundColor: settings.accentColor,
              }}
            />

            <p className="text-xs text-zinc-500">
              Selected color:{" "}
              <span
                className="font-medium"
                style={accentStyle}
              >
                {colorNames[settings.accentColor.toLowerCase()] || "Custom"}
              </span>
            </p>
          </div>
        </div>
      </div>


      {/* Data Management */}
      <div className="space-y-5 rounded-xl border border-white/[0.06] bg-[#19191f] p-4 sm:rounded-2xl sm:p-5">
        <div className="flex items-center gap-3">
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.05]"
            style={accentStyle}
          >
            <FileJson size={20} />
          </div>

          <div className="min-w-0">
            <h2 className="font-semibold" style={accentStyle}>
              Data Management
            </h2>
            <p className="text-xs text-zinc-500">
              Backup, restore, and manage your personal data.
            </p>
          </div>
        </div>

        {/* Backup */}
        <div className="flex flex-row items-center justify-between gap-4">
          <div className="min-w-0">
            <h3 className="text-sm font-medium text-white">
              Backup Data
            </h3>
            <p className="mt-1 text-xs text-zinc-500">
              Save playlists, favorites, and settings into a JSON file.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              createBackup();
              setDataMessage("Backup downloaded successfully.");
              setDataError("");
            }}
            className="flex w-fit shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-black transition hover:bg-zinc-200"
          >
            <Download size={16} />
            Backup
          </button>
        </div>

        <div className="border-t border-white/[0.06]" />

        {/* Restore */}
        <div className="flex flex-row items-center justify-between gap-4">
          <div className="min-w-0">
            <h3 className="text-sm font-medium text-white">
              Restore Data
            </h3>
            <p className="mt-1 text-xs text-zinc-500">
              Restore your personal data from a previous backup.
            </p>
          </div>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex w-fit shrink-0 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] px-4 py-2 text-sm font-medium text-white transition hover:bg-white/10"
          >
            <Upload size={16} />
            Restore
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            onChange={handleImportFile}
            className="hidden"
          />
        </div>

        <div className="border-t border-white/[0.06]" />

        {/* Reset */}
        <div className="flex flex-row items-center justify-between gap-4">
          <div className="min-w-0">
            <h3 className="text-sm font-medium text-white">
              Reset All Data
            </h3>
            <p className="mt-1 text-xs text-zinc-500">
              Delete all personal playlists, favorites, and settings.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setDataMessage("");
              setDataError("");
              setShowResetModal(true);
            }}
            className="flex w-fit shrink-0 items-center justify-center gap-2 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-2 text-sm font-medium text-red-400 transition hover:bg-red-500/20"
          >
            <RotateCcw size={16} />
            Reset
          </button>
        </div>

        {/* Status */}
        {dataMessage && (
          <p className="text-xs text-green-400">
            {dataMessage}
          </p>
        )}

        {dataError && (
          <p className="text-xs text-red-400">
            {dataError}
          </p>
        )}
      </div>


      {/* Music Experience */}
      <div className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-[#19191f] p-4 sm:gap-4 sm:rounded-2xl sm:p-5">
        <Music2
          size={21}
          className="shrink-0"
          style={accentStyle}
        />

        <div className="min-w-0">
          <h3
            className="text-sm font-semibold"
            style={accentStyle}
          >
            Music Experience
          </h3>

          <p className="mt-1 text-xs text-zinc-500">
            Your personal listening space.
          </p>
        </div>
      </div>

      {/* About Warsa */}
      <button
        type="button"
        onClick={() => setShowAbout(true)}
        className="group flex w-full min-w-0 items-center justify-between gap-3 rounded-xl border border-white/[0.06] bg-[#19191f] p-4 text-left transition-colors hover:border-white/20 hover:bg-white/[0.04] sm:gap-4 sm:rounded-2xl sm:p-5"
      >
        <div className="flex min-w-0 items-center gap-3 sm:gap-4">
          <Info
            size={21}
            className="shrink-0"
            style={accentStyle}
          />

          <div className="min-w-0">
            <h3
              className="text-sm font-semibold"
              style={accentStyle}
            >
              About Warsa
            </h3>

            <p className="mt-1 text-xs leading-relaxed text-zinc-500">
              About the application, developer, and updates.
            </p>

            <p className="mt-2 text-[11px] text-zinc-600">
              Version {appInfo.version}
            </p>
          </div>
        </div>

        <ExternalLink
          size={18}
          className="shrink-0 text-zinc-500 transition-colors group-hover:text-white"
        />
      </button>

      {/* Support / Donate */}
      <a
        href="https://sociabuzz.com/warsa"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Support Warsa Music through Sociabuzz"
        className="group flex w-full min-w-0 items-center justify-between gap-3 rounded-xl border border-white/[0.06] bg-[#19191f] p-4 transition-colors hover:border-white/20 hover:bg-white/[0.04] sm:gap-4 sm:rounded-2xl sm:p-5"
      >
        <div className="flex min-w-0 items-center gap-3 sm:gap-4">
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.05] sm:h-11 sm:w-11"
            style={accentStyle}
          >
            <HandCoins size={21} />
          </div>

          <div className="min-w-0">
            <h3
              className="text-sm font-semibold"
              style={accentStyle}
            >
              Support Warsa Music
            </h3>

            <p className="mt-1 text-xs leading-relaxed text-zinc-500">
              Enjoying the music? Support this project with a donation.
            </p>
          </div>
        </div>

        <ExternalLink
          size={18}
          className="shrink-0 text-zinc-500 transition-colors group-hover:text-white"
        />
      </a>

      {/* Feedback & Suggestions */}
      <a
        href={feedbackLink}
        className="group flex w-full min-w-0 items-center justify-between gap-3 rounded-xl border border-white/[0.06] bg-[#19191f] p-4 transition-colors hover:border-white/20 hover:bg-white/[0.04] sm:gap-4 sm:rounded-2xl sm:p-5"
      >
        <div className="flex min-w-0 items-center gap-3 sm:gap-4">
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.05] sm:h-11 sm:w-11"
            style={accentStyle}
          >
            <MessageSquareText size={21} />
          </div>

          <div className="min-w-0">
            <h3
              className="text-sm font-semibold"
              style={accentStyle}
            >
              Feedback & Suggestions
            </h3>

            <p className="mt-1 text-xs leading-relaxed text-zinc-500">
              Share your experience, report bugs, or suggest improvements.
            </p>
          </div>
        </div>

        <ExternalLink
          size={18}
          className="shrink-0 text-zinc-500 transition-colors group-hover:text-white"
        />
      </a>

      {/* Contact Developer */}
      <a
        href={`mailto:${contactEmail}`}
        className="group flex w-full min-w-0 items-center justify-between gap-3 rounded-xl border border-white/[0.06] bg-[#19191f] p-4 transition-colors hover:border-white/20 hover:bg-white/[0.04] sm:gap-4 sm:rounded-2xl sm:p-5"
      >
        <div className="flex min-w-0 items-center gap-3 sm:gap-4">
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.05] sm:h-11 sm:w-11"
            style={accentStyle}
          >
            <Mail size={21} />
          </div>

          <div className="min-w-0">
            <h3
              className="text-sm font-semibold"
              style={accentStyle}
            >
              Contact Developer
            </h3>

            <p className="mt-1 break-all text-xs text-zinc-500">
              {contactEmail}
            </p>
          </div>
        </div>

        <ExternalLink
          size={18}
          className="shrink-0 text-zinc-500 transition-colors group-hover:text-white"
        />
      </a>

      {/* Reset Confirmation Modal */}
      {showResetModal && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center overflow-y-auto bg-black/75 px-4 py-6 backdrop-blur-sm">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="reset-title"
            className="w-full max-w-md rounded-2xl border border-white/10 bg-[#19191f] p-5 sm:p-6"
          >
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-500/10 text-red-400">
                <AlertTriangle size={22} />
              </div>

              <div>
                <h2 id="reset-title" className="font-semibold text-white">
                  Reset All Data?
                </h2>
                <p className="text-xs text-zinc-500">
                  This action cannot be undone.
                </p>
              </div>
            </div>

            <p className="mb-6 text-sm leading-relaxed text-zinc-400">
              All personal playlists, favorite songs, and appearance
              settings will be deleted. Your static music collection
              and artist data will remain untouched.
            </p>

            <div className="space-y-3">
              <button
                type="button"
                onClick={backupAndDelete}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-black transition hover:bg-zinc-200"
              >
                <Download size={17} />
                Backup & Delete
              </button>

              <button
                type="button"
                onClick={deleteWithoutBackup}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm font-medium text-red-400 transition hover:bg-red-500/20"
              >
                <RotateCcw size={17} />
                Delete Without Backup
              </button>

              <button
                type="button"
                onClick={() => setShowResetModal(false)}
                className="w-full rounded-xl px-4 py-3 text-sm text-zinc-400 transition hover:bg-white/[0.05] hover:text-white"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Restore Confirmation Modal */}
      {showRestoreModal && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center overflow-y-auto bg-black/75 px-4 py-6 backdrop-blur-sm">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="restore-title"
            className="w-full max-w-md rounded-2xl border border-white/10 bg-[#19191f] p-5 sm:p-6"
          >
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] text-white">
                <Upload size={21} />
              </div>

              <div>
                <h2 id="restore-title" className="font-semibold text-white">
                  Restore Backup?
                </h2>
                <p className="text-xs text-zinc-500">
                  Replace your current personal data.
                </p>
              </div>
            </div>

            <p className="mb-6 text-sm leading-relaxed text-zinc-400">
              Your current playlists, favorites, and settings will be
              replaced with the data from this backup.
            </p>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => {
                  setPendingRestore(null);
                  setShowRestoreModal(false);
                }}
                className="flex-1 rounded-xl border border-white/10 px-4 py-3 text-sm text-zinc-400 transition hover:bg-white/[0.05]"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={confirmRestore}
                className="flex-1 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-black transition hover:bg-zinc-200"
              >
                Restore
              </button>
            </div>
          </div>
        </div>
      )}


      {/* About Modal */}
      {showAbout && (
        <AboutModal
          onClose={() => setShowAbout(false)}
          accentStyle={accentStyle}
        />
      )}
    </section>
  );
}
