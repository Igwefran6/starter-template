import { navyTrustTheme } from "./navy-trust";
import { charcoalAuthorityTheme } from "./charcoal-authority";
import { forestStabilityTheme } from "./forest-stability";
import { midnightFocusTheme } from "./midnight-focus";
import { warmNeutralTheme } from "./warm-neutral";

export const themes = {
  "navy-trust": navyTrustTheme,
  "charcoal-authority": charcoalAuthorityTheme,
  "forest-stability": forestStabilityTheme,
  "midnight-focus": midnightFocusTheme,
  "warm-neutral": warmNeutralTheme,
} as const;

export type ThemeId = keyof typeof themes;
export const defaultTheme: ThemeId = "navy-trust";
