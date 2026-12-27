
import { useEffect, useState } from "react";

const DEFAULT_SETTINGS = {
  theme: "dark",
  accentColor: "#ffffff",
};

export default function useSettings() {
  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem("warsa-settings");

      return saved
        ? { ...DEFAULT_SETTINGS, ...JSON.parse(saved) }
        : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });

  useEffect(() => {
    localStorage.setItem("warsa-settings", JSON.stringify(settings));

    document.documentElement.dataset.theme = settings.theme;
    document.documentElement.style.setProperty(
      "--accent-color",
      settings.accentColor
    );
  }, [settings]);

  function setTheme(theme) {
    setSettings((prev) => ({ ...prev, theme }));
  }

  function setAccentColor(accentColor) {
    setSettings((prev) => ({ ...prev, accentColor }));
  }

  return { settings, setTheme, setAccentColor };
}
