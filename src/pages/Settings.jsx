
import { useState } from "react";

import {
  Palette,
  Check,
  Music2,
  Info,
  HandCoins,
  ExternalLink,
  MessageSquareText,
  Mail,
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
  onAccentColorChange,
}) {
  const [showAbout, setShowAbout] = useState(false);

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
    <section className="space-y-7">
      {/* Header */}
      <div>
        <h1
          className="text-3xl font-bold"
          style={accentStyle}
        >
          Settings
        </h1>

        <p className="mt-2 text-sm text-zinc-500">
          Personalize your listening experience.
        </p>
      </div>

      {/* Appearance */}
      <div className="space-y-5 rounded-2xl border border-white/[0.06] bg-[#19191f] p-5">
        <div className="flex items-center gap-3">
          <div
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.05]"
            style={accentStyle}
          >
            <Palette size={20} />
          </div>

          <div>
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
                onClick={() => onAccentColorChange(color)}
                aria-label={`Select ${color}`}
                aria-pressed={settings.accentColor === color}
                className={`flex h-9 w-9 items-center justify-center rounded-full border-2 transition hover:scale-110 ${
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
              className="relative flex h-9 w-9 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-white/20 bg-gradient-to-br from-red-500 via-blue-500 to-green-500"
            >
              <input
                type="color"
                value={settings.accentColor}
                onChange={(event) =>
                  onAccentColorChange(event.target.value)
                }
                className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
              />

              <Palette size={17} className="text-white" />
            </label>
          </div>

          {/* Selected Color */}
          <div className="mt-4 flex items-center gap-2">
            <span
              className="h-3 w-3 rounded-full"
              style={{
                backgroundColor: settings.accentColor,
              }}
            />

            <p className="text-xs text-zinc-500">
              Selected color:{" "}
              <span
                className="font-medium capitalize"
                style={accentStyle}
              >
                {colorNames[settings.accentColor.toLowerCase()] || "Custom"}
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Music Experience */}
      <div className="flex items-center gap-4 rounded-2xl border border-white/[0.06] bg-[#19191f] p-5">
        <Music2
          size={21}
          style={accentStyle}
        />

        <div>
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
        className="group flex w-full items-center justify-between gap-4 rounded-2xl border border-white/[0.06] bg-[#19191f] p-5 text-left transition hover:border-white/20 hover:bg-white/[0.04]"
      >
        <div className="flex items-center gap-4">
          <Info
            size={21}
            style={accentStyle}
          />

          <div>
            <h3
              className="text-sm font-semibold"
              style={accentStyle}
            >
              About Warsa
            </h3>

            <p className="mt-1 text-xs text-zinc-500">
              About the application, developer, and updates.
            </p>

            <p className="mt-2 text-[11px] text-zinc-600">
              Version {appInfo.version}
            </p>
          </div>
        </div>

        <ExternalLink
          size={19}
          className="shrink-0 text-zinc-500 transition group-hover:text-white"
        />
      </button>

      {/* Support / Donate */}
      <a
        href="https://sociabuzz.com/warsa"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Support Warsa Music through Sociabuzz"
        className="group flex items-center justify-between gap-4 rounded-2xl border border-white/[0.06] bg-[#19191f] p-5 transition-all duration-200 hover:border-white/20 hover:bg-white/[0.04]"
      >
        <div className="flex items-center gap-4">
          <div
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/[0.05]"
            style={accentStyle}
          >
            <HandCoins size={21} />
          </div>

          <div>
            <h3
              className="text-sm font-semibold"
              style={accentStyle}
            >
              Support Warsa Music
            </h3>

            <p className="mt-1 text-xs text-zinc-500">
              Enjoying the music? Support this project with a donation.
            </p>
          </div>
        </div>

        <ExternalLink
          size={19}
          className="shrink-0 text-zinc-500 transition-colors group-hover:text-white"
        />
      </a>

      {/* Feedback & Suggestions */}
      <a
        href={feedbackLink}
        className="group flex items-center justify-between gap-4 rounded-2xl border border-white/[0.06] bg-[#19191f] p-5 transition-all duration-200 hover:border-white/20 hover:bg-white/[0.04]"
      >
        <div className="flex items-center gap-4">
          <div
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/[0.05]"
            style={accentStyle}
          >
            <MessageSquareText size={21} />
          </div>

          <div>
            <h3
              className="text-sm font-semibold"
              style={accentStyle}
            >
              Feedback & Suggestions
            </h3>

            <p className="mt-1 text-xs text-zinc-500">
              Share your experience, report bugs, or suggest improvements.
            </p>
          </div>
        </div>

        <ExternalLink
          size={19}
          className="shrink-0 text-zinc-500 transition-colors group-hover:text-white"
        />
      </a>

      {/* Contact Developer */}
      <a
        href={`mailto:${contactEmail}`}
        className="group flex items-center justify-between gap-4 rounded-2xl border border-white/[0.06] bg-[#19191f] p-5 transition-all duration-200 hover:border-white/20 hover:bg-white/[0.04]"
      >
        <div className="flex items-center gap-4">
          <div
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/[0.05]"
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
          size={19}
          className="shrink-0 text-zinc-500 transition-colors group-hover:text-white"
        />
      </a>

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
