
"use client";

import { useEffect } from "react";

const STORAGE_KEY = "taskflow-settings";

export default function ThemeInitializer() {
  useEffect(() => {
    try {
      const savedSettings = localStorage.getItem(STORAGE_KEY);

      if (savedSettings) {
        const settings = JSON.parse(savedSettings);

        document.documentElement.setAttribute(
          "data-theme",
          settings.darkMode ? "dark" : "light"
        );
      }
    } catch {
      console.error("Unable to load saved theme.");
    }
  }, []);

  return null;
}
