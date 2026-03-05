# Theme Documentation

This project supports multiple color themes, managed via a central theme store and applied using CSS variables.

Below is a reference of all available themes and their specific color palettes.

## Available Themes

### Navy Trust (Default)

**ID:** `navy-trust`
**Description:** A professional, trustworthy blue-based theme suitable for enterprise and financial contexts.

| Color Token   | Hex Value | Usage                                            |
| :------------ | :-------- | :----------------------------------------------- |
| **Primary**   | `#1e3a8a` | Main brand color, primary buttons, active states |
| **Secondary** | `#475569` | Secondary text, subtle backgrounds               |
| **Accent**    | `#0ea5e9` | Highlights, interactive elements, links          |
| **Success**   | `#059669` | Positive states, completion indicators           |
| **Warning**   | `#d97706` | Warning alerts, attention markers                |
| **Danger**    | `#dc2626` | Error states, destructive actions                |
| **Info**      | `#3b82f6` | Informational alerts, help text                  |
| **Surface**   | `#ffffff` | Card backgrounds, panels, modals                 |

### Charcoal Authority

**ID:** `charcoal-authority`
**Description:** A strong, high-contrast dark-grey theme conveying stability and authority.

| Color Token   | Hex Value | Usage                                    |
| :------------ | :-------- | :--------------------------------------- |
| **Primary**   | `#18181b` | Main brand color                         |
| **Secondary** | `#52525b` | Secondary elements                       |
| **Accent**    | `#a855f7` | Purple accent for distinctive highlights |
| **Success**   | `#22c55e` | Positive states                          |
| **Warning**   | `#eab308` | Warning alerts                           |
| **Danger**    | `#ef4444` | Error states                             |
| **Info**      | `#8b5cf6` | Informational alerts                     |
| **Surface**   | `#ffffff` | Card backgrounds                         |

### Forest Stability

**ID:** `forest-stability`
**Description:** A natural, grounded green theme suitable for growth-oriented or environmental contexts.

| Color Token   | Hex Value | Usage                         |
| :------------ | :-------- | :---------------------------- |
| **Primary**   | `#14532d` | Main brand color (Deep Green) |
| **Secondary** | `#44403c` | Secondary elements (Stone)    |
| **Accent**    | `#10b981` | Emerald accent                |
| **Success**   | `#059669` | Positive states               |
| **Warning**   | `#f59e0b` | Warning alerts                |
| **Danger**    | `#dc2626` | Error states                  |
| **Info**      | `#0891b2` | Informational alerts          |
| **Surface**   | `#ffffff` | Card backgrounds              |

### Midnight Focus

**ID:** `midnight-focus`
**Description:** A deep indigo/night theme for high focus and reduced eye strain.

| Color Token   | Hex Value | Usage                          |
| :------------ | :-------- | :----------------------------- |
| **Primary**   | `#1e1b4b` | Main brand color (Deep Indigo) |
| **Secondary** | `#4c1d95` | Secondary elements (Violet)    |
| **Accent**    | `#60a5fa` | Blue accent                    |
| **Success**   | `#34d399` | Positive states                |
| **Warning**   | `#fbbf24` | Warning alerts                 |
| **Danger**    | `#f87171` | Error states                   |
| **Info**      | `#38bdf8` | Informational alerts           |
| **Surface**   | `#ffffff` | Card backgrounds               |

### Warm Neutral

**ID:** `warm-neutral`
**Description:** A soft, earth-tone theme providing a welcoming and organic feel.

| Color Token   | Hex Value | Usage                        |
| :------------ | :-------- | :--------------------------- |
| **Primary**   | `#78716c` | Main brand color (Warm Grey) |
| **Secondary** | `#57534e` | Secondary elements           |
| **Accent**    | `#ea580c` | Orange accent                |
| **Success**   | `#16a34a` | Positive states              |
| **Warning**   | `#ca8a04` | Warning alerts               |
| **Danger**    | `#dc2626` | Error states                 |
| **Info**      | `#0284c7` | Informational alerts         |
| **Surface**   | `#ffffff` | Card backgrounds             |

## Usage in Code

Themes are applied via the `ThemeProvider` which sets CSS variables on the root element.

To use a color in your components, use the Tailwind class names:

```tsx
<div className="bg-primary text-white">
  Primary Background
</div>
<span className="text-accent">
  Accent Text
</span>
```

Or access them via the `useAppStore` hook for dynamic JS styles:

```tsx
const theme = useAppStore((state) => state.theme);
// ...
```
