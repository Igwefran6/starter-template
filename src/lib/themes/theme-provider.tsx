"use client";

import { useEffect, useState } from "react";
import { useAppStore } from "@/lib/stores/app-store";
import { themes } from "./index";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useAppStore((state) => state.theme);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const currentTheme = themes[theme];
    const root = document.documentElement;

    // Apply CSS variables
    Object.entries(currentTheme.cssVariables).forEach(([key, value]) => {
      root.style.setProperty(key, value);
    });
  }, [theme]);

  // Prevent flash by not rendering until mounted (when theme is applied)
  if (!mounted) {
    return null;
  }

  return <>{children}</>;
}
