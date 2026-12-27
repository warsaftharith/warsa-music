
import {
  House,
  Compass,
  Library,
  Heart,
  ListMusic,
  Settings,
} from "lucide-react";

export default function MobileNavigation({
  activePage,
  setActivePage,
}) {
  const navigation = [
    { id: "home", label: "Home", icon: House },
    { id: "discover", label: "Discover", icon: Compass },
    { id: "library", label: "Library", icon: Library },
    { id: "favorites", label: "Favorites", icon: Heart },
    { id: "playlists", label: "Playlists", icon: ListMusic },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  const accentStyle = {
    color: "var(--accent-color)",
  };

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 flex h-16 items-center justify-around border-t border-white/[0.08] bg-[#101010]/95 px-1 backdrop-blur-2xl md:hidden"
      style={{
        paddingBottom: "max(4px, env(safe-area-inset-bottom))",
      }}
    >
      {navigation.map((item) => {
        const Icon = item.icon;

        const active =
          item.id === "playlists"
            ? activePage === "playlists" ||
              activePage.startsWith("playlist-")
            : activePage === item.id;

        return (
          <button
            key={item.id}
            onClick={() => setActivePage(item.id)}
            className={`relative flex h-full min-w-0 flex-1 flex-col items-center justify-center gap-1 transition-colors ${
              active
                ? "font-semibold"
                : "text-zinc-500 hover:text-zinc-300"
            }`}
            style={active ? accentStyle : undefined}
          >
            <Icon
              size={20}
              strokeWidth={active ? 2.3 : 1.7}
            />

            <span
              className={`text-[9px] ${
                active ? "font-semibold" : "font-medium"
              }`}
            >
              {item.label}
            </span>

            {active && (
              <span
                className="absolute top-0 h-0.5 w-5 rounded-full"
                style={{
                  backgroundColor: "var(--accent-color)",
                }}
              />
            )}
          </button>
        );
      })}
    </nav>
  );
}
