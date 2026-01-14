import { create } from "zustand";
import { persist } from "zustand/middleware";

type Theme = "dark" | "light" | "system";

interface ThemeState {
  theme: Theme;
  resolvedTheme: "dark" | "light";
  setTheme: (theme: Theme) => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      theme: "dark",
      resolvedTheme: "dark",

      setTheme: (theme) => {
        let resolvedTheme: "dark" | "light" = "dark";

        if (theme === "system") {
          // Check system preference
          if (typeof window !== "undefined") {
            resolvedTheme = window.matchMedia("(prefers-color-scheme: dark)").matches
              ? "dark"
              : "light";
          }
        } else {
          resolvedTheme = theme;
        }

        // Apply theme to document
        if (typeof document !== "undefined") {
          document.documentElement.classList.remove("light", "dark");
          document.documentElement.classList.add(resolvedTheme);
        }

        set({ theme, resolvedTheme });
      },
    }),
    {
      name: "theme-storage",
    }
  )
);