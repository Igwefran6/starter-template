"use client";

import * as React from "react";
import { Palette, Check } from "lucide-react";
import { useAppStore } from "@/lib/stores/app-store";
import { themes, type ThemeId } from "@/lib/themes";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function ThemeSwitcher() {
  const currentThemeId = useAppStore((state) => state.theme);
  const setTheme = useAppStore((state) => state.setTheme);
  const currentTheme = themes[currentThemeId];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="" asChild>
        <Button
          variant="outline"
          className="w-[240px] justify-between h-auto py-3 px-4 bg-surface border-none outline-0 hover:bg-neutral-50 "
        >
          <div className="flex items-center gap-3">
            <div
              className="w-6 h-6 rounded-full flex items-center justify-center border-none shadow-sm"
              style={{ backgroundColor: currentTheme.colors.primary }}
            >
              <div
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: currentTheme.colors.accent }}
              />
            </div>
            <div className="flex flex-col items-start text-left">
              <span className="font-medium text-sm text-foreground">
                {currentTheme.name}
              </span>
              <span className="text-xs text-secondary capitalize">
                {currentThemeId.replace("-", " ")}
              </span>
            </div>
          </div>
          <Palette className="w-4 h-4 text-secondary ml-2" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        side="bottom"
        className="w-[240px] z-50 border-gray-200 bg-surface"
      >
        {(Object.keys(themes) as ThemeId[]).map((themeId) => {
          const theme = themes[themeId];
          const isActive = currentThemeId === themeId;

          return (
            <DropdownMenuItem
              key={themeId}
              onClick={() => setTheme(themeId)}
              className="cursor-pointer py-3"
            >
              <div className="flex items-center justify-between w-full">
                <div className="flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center border-none shadow-sm"
                    style={{ backgroundColor: theme.colors.primary }}
                  >
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: theme.colors.accent }}
                    />
                  </div>
                  <div className="flex flex-col">
                    <span
                      className={cn(
                        "font-medium text-sm",
                        isActive ? "text-primary" : "text-foreground",
                      )}
                    >
                      {theme.name}
                    </span>
                    <span className="text-xs text-secondary capitalize">
                      {themeId.replace("-", " ")}
                    </span>
                  </div>
                </div>
                {isActive && <Check className="w-4 h-4 text-primary" />}
              </div>
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
