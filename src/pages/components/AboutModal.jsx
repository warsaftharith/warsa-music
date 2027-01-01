
import { useEffect, useState } from "react";

import {
  Palette,
  Check,
  Music2,
  Info,
  X,
  Code2,
  Smartphone,
  Headphones,
  Heart,
  ListMusic,
  Clock3,
  Sparkles,
  CalendarDays,
  Search,
  UserRound,
  ChevronDown,
} from "lucide-react";

// Application Information
export const appInfo = {
  name: "Warsa Music",
  version: "1.3.1",
  developer: "Warsa",
  description:
    "Your Personal Music Space. A personalized music streaming experience designed to make listening simple and enjoyable—completely ad-free.",
};

// Technologies
const technologies = [
  "React",
  "Vite",
  "Tailwind CSS",
  "JavaScript",
  "Lucide React",
];

// Application Features
const features = [
  {
    icon: Headphones,
    title: "Music Player",
    description:
      "Play, pause, skip, shuffle, repeat, and control playback speed.",
  },
  {
    icon: Search,
    title: "Smart Music Search",
    description:
      "Search for your favorite songs, artists, and albums in one place.",
  },
  {
    icon: UserRound,
    title: "Artist Collection",
    description:
      "Explore artists, view their profiles, and discover their music.",
  },
  {
    icon: ListMusic,
    title: "Personal Playlists",
    description:
      "Create and manage your own music playlists.",
  },
  {
    icon: Heart,
    title: "Favorite Songs",
    description:
      "Save your favorite tracks and access them easily.",
  },
  {
    icon: Clock3,
    title: "Listening History",
    description:
      "Keep track of your recently played music.",
  },
  {
    icon: Smartphone,
    title: "Responsive Design",
    description:
      "Enjoy Warsa Music on desktop, tablet, and mobile devices.",
  },
  {
    icon: Palette,
    title: "Custom Appearance",
    description:
      "Personalize the application with your preferred accent color.",
  },
];

// Application Updates
const updates = [

    {
      version: "1.3.1",
      date: "2 January 2027",
      time: "07:00 pm",
      items: [
        // Bug Fixes
        "Fixed playlist dropdown menus being clipped by music cards and grid containers.",
        "Improved dropdown positioning across desktop and mobile viewports.",
        "Added automatic dropdown placement to prevent menus from overflowing the screen.",
        "Improved playlist list scrolling when multiple playlists are available.",
        "Improved dropdown dismissal when clicking outside or scrolling the page.",
      ],
    },
    {
    version: "1.3.0",
    date: "31 December 2026",
    time: "10:30 pm",
    items: [
      // Music Download System
      "Integrated a dedicated music download system.",
      "Added individual track downloading functionality.",
      "Added real-time download progress indicators with percentage information.",
      "Added visual indicators for downloading and completed downloads.",
      "Improved download status synchronization across music pages.",

      // Download Manager
      "Added a dedicated Download Manager page.",
      "Added downloaded music listings and storage information.",
      "Added the ability to remove individual downloaded tracks.",
      "Added the ability to remove all downloaded tracks.",
      "Added Download All functionality for artist collections.",

      // PWA Improvements
      "Added installed PWA detection.",
      "Restricted music download functionality to installed PWA users.",
      "Displayed the PWA installation option for browser users.",
      "Improved navigation visibility based on PWA installation status.",

      // Library and Playlist Integration
      "Integrated downloaded songs into the Library page.",
      "Added the ability to add downloaded songs to personal playlists.",
      "Improved downloaded music indicators in the Library.",
      "Added consistent download icons across supported pages.",

      // UI Improvements
      "Improved download button consistency across the application.",
      "Refined download progress and completion indicators.",
      "Improved music management experience."
    ],
  },
  {
    version: "1.2.1",
    date: "30 December 2026",
    time: "00:30 pm",
    items: [
      "Integrated a separate GitHub repository for music storage.",
      "Separated music files, artist images, album artwork, and JSON metadata from the main application repository.",
      "Added automatic loading of external music, artist, and album data from JSON files.",
      "Improved music data fetching and synchronization with the external repository.",
      "Added skeleton loading placeholders to the Home page while external data is being fetched.",
      "Added skeleton loading placeholders to Discover and search results.",
      "Improved loading feedback for external music and artist data.",
      "Preserved existing built-in music and artist collections.",
      "Improved the overall music discovery experience.",
    ],
  },

  {
    version: "1.2.0",
    date: "29 December 2026",
    time: "17:37 am",
    items: [
      "Added data backup and restore functionality using JSON files.",
      "Added an option to back up personal data before resetting the application.",
      "Added the ability to reset playlists, favorites, and settings.",
      "Improved responsive layouts across Library, Favorites, Settings, and Playlists.",
      "Optimized playlist cards and controls for mobile devices.",
      "Refined spacing and layout consistency across pages.",
      "Simplified active navigation indicators by removing accent dots.",
      "Fixed minor layout and spacing issues on smaller screens.",
    ],
  },
  {
    version: "1.1.1",
    date: "29 December 2026",
    time: "09:40 am",
    items: [
      // Responsive Improvements
      "Improved responsive layouts across Library, Favorites, Settings, and Playlists.",
      "Optimized playlist cards and controls for mobile devices.",

      // UI Improvements
      "Refined spacing and layout consistency across pages.",
      "Improved mobile-friendly interface elements.",
      "Simplified active navigation indicators by removing accent dots.",

      // Bug Fixes
      "Fixed minor layout and spacing issues on smaller screens.",
      "Improved overall interface consistency and usability.",
    ],
  },

  {
    version: "1.1.0",
    date: "28 December 2026",
    time: "01:40 pm",
    items: [
      "Improved music search to support both songs and artists.",
      "Added artist profile images to search results.",
      "Added direct navigation to artist pages from search results.",
      "Redesigned Discover with a clean vertical music list.",
      "Improved search result layout and information display.",
    ],
  },
  {
    version: "1.0.0",
    date: "Initial Release - 26 December 2026",
    items: [
      "Initial Warsa Music application release.",
      "Music player with playback controls.",
      "Artist and music collection pages.",
      "Playlist creation and management.",
      "Favorite songs feature.",
      "Custom accent color settings.",
      "Responsive desktop and mobile interface.",
      "Support Warsa donation link.",
    ],
  },
];

export default function AboutModal({ onClose, accentStyle }) {
  const [expandedVersion, setExpandedVersion] = useState(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  function toggleVersion(version) {
    setExpandedVersion((current) =>
      current === version ? null : version
    );
  }

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-md"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="about-title"
        className="relative my-auto w-full max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-[#18181d] shadow-2xl"
      >
        {/* Modal Header */}
        <div className="relative border-b border-white/[0.06] p-6">
          <button
            onClick={onClose}
            aria-label="Close about modal"
            className="absolute right-5 top-5 rounded-lg p-2 text-zinc-400 transition hover:bg-white/10 hover:text-white"
          >
            <X size={19} />
          </button>

          <div
            className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/[0.06]"
            style={accentStyle}
          >
            <Music2 size={28} />
          </div>

          <h2
            id="about-title"
            className="text-2xl font-bold"
            style={accentStyle}
          >
            {appInfo.name}
          </h2>

          <p className="mt-2 max-w-sm text-sm leading-relaxed text-zinc-400">
            {appInfo.description}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-xs text-zinc-300">
              Version {appInfo.version}
            </span>

            <span className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-xs text-zinc-300">
              Personal Music Platform
            </span>
          </div>
        </div>

        {/* Modal Content */}
        <div className="max-h-[55vh] space-y-7 overflow-y-auto p-6">

          {/* Application Information */}
          <section>
            <h3
              className="mb-4 flex items-center gap-2 text-sm font-semibold"
              style={accentStyle}
            >
              <Info size={17} />
              Application Information
            </h3>

            <div className="space-y-3">
              <div className="flex items-center justify-between gap-3 text-sm">
                <span className="text-zinc-500">Application</span>
                <span className="font-medium text-zinc-200">
                  {appInfo.name}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3 text-sm">
                <span className="text-zinc-500">Version</span>
                <span className="font-medium text-zinc-200">
                  v{appInfo.version}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3 text-sm">
                <span className="text-zinc-500">Last Updated</span>
                <span className="text-right font-medium text-zinc-200">
                  2 January 2027
                </span>
              </div>

              <div className="flex items-center justify-between gap-3 text-sm">
                <span className="text-zinc-500">Developer</span>
                <span className="font-medium text-zinc-200">
                  {appInfo.developer}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3 text-sm">
                <span className="text-zinc-500">Platform</span>
                <span className="font-medium text-zinc-200">
                  Web Application
                </span>
              </div>

              <div className="flex items-center justify-between gap-3 text-sm">
                <span className="text-zinc-500">Using Database</span>
                <span className="font-medium text-zinc-200">
                  <span className="text-green-400">No</span>
                  {" / "}
                  <span className="text-red-400 line-through">Yes</span>
                </span>
              </div>

              <div className="flex items-center justify-between gap-3 text-sm">
                <span className="text-zinc-500">Local Storage</span>
                <span className="font-medium text-zinc-200">
                  <span className="text-green-400">Yes</span>
                  {" / "}
                  <span className="text-red-400 line-through">No</span>
                </span>
              </div>
            </div>
          </section>

          {/* Technologies */}
          <section>
            <h3
              className="mb-3 flex items-center gap-2 text-sm font-semibold"
              style={accentStyle}
            >
              <Code2 size={17} />
              Built With
            </h3>

            <div className="flex flex-wrap gap-2">
              {technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-lg border border-white/[0.08] bg-white/[0.04] px-3 py-2 text-xs text-zinc-300"
                >
                  {technology}
                </span>
              ))}
            </div>
          </section>

          {/* Features */}
          <section>
            <h3
              className="mb-4 flex items-center gap-2 text-sm font-semibold"
              style={accentStyle}
            >
              <Sparkles size={17} />
              Application Features
            </h3>

            <div className="space-y-4">
              {features.map((feature) => {
                const Icon = feature.icon;

                return (
                  <div
                    key={feature.title}
                    className="flex items-start gap-3"
                  >
                    <div
                      className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/[0.05]"
                      style={accentStyle}
                    >
                      <Icon size={17} />
                    </div>

                    <div>
                      <h4 className="text-sm font-medium text-zinc-200">
                        {feature.title}
                      </h4>

                      <p className="mt-1 text-xs leading-relaxed text-zinc-500">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* What's New */}
          <section>
            <h3
              className="mb-4 flex items-center gap-2 text-sm font-semibold"
              style={accentStyle}
            >
              <CalendarDays size={17} />
              What's New
            </h3>

            <div className="space-y-2">
              {updates.map((update) => {
                const isExpanded =
                  expandedVersion === update.version;

                return (
                  <div
                    key={update.version}
                    className="overflow-hidden rounded-xl border border-white/[0.07] bg-white/[0.025]"
                  >
                    {/* Version Header */}
                    <button
                      type="button"
                      onClick={() => toggleVersion(update.version)}
                      aria-expanded={isExpanded}
                      className="flex w-full items-center justify-between gap-3 p-4 text-left transition hover:bg-white/[0.04]"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-zinc-200">
                          Version {update.version}
                        </p>

                        <p className="mt-1 text-xs text-zinc-500">
                          {update.date} · {update.time}
                        </p>
                      </div>

                      <ChevronDown
                        size={18}
                        className={`shrink-0 text-zinc-500 transition-transform duration-200 ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {/* Version Details */}
                    {isExpanded && (
                      <div className="border-t border-white/[0.06] px-4 py-4">
                        <ul className="space-y-3">
                          {update.items.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-xs leading-relaxed text-zinc-400"
                            >
                              <Check
                                size={14}
                                className="mt-0.5 shrink-0"
                                style={accentStyle}
                              />

                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-between border-t border-white/[0.06] px-6 py-4">
          <p className="text-xs text-zinc-500">
            Made with care by Warsa.
          </p>

          <button
            onClick={onClose}
            className="rounded-lg bg-white px-4 py-2 text-xs font-semibold text-black transition hover:bg-zinc-200"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
