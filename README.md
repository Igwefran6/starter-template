# Starter Template

## Overview

A multi-tenant application starter template built with Next.js 16, TypeScript, and Tailwind CSS.
Designed for high information density, professional aesthetics, and robust multi-tenancy support.

## Core Stack

- **Framework:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS 4 + CSS Variables
- **UI Components:** Shadcn UI
- **State Management:** Zustand
- **Data Fetching:** TanStack Query
- **Charts:** Recharts
- **Validation:** Zod

## Folder Structure

```
/src
  /app          # App router pages and global styles
  /components   # React components
    /ui         # Shadcn UI reusable components
  /lib          # Utilities, configs, and state
    /providers  # React context providers
    /stores     # Zustand stores
    /themes     # Theme definitions (color palettes)
  /types        # TypeScript type definitions
```

## Theme System

The application supports multiple professional themes. Themes are defined in `src/lib/themes/` and controlled by the `theme-provider.tsx`.

Available themes:

- **Navy Trust** (Default) - Corporate, reliable blue
- **Charcoal Authority** - Modern, sleek dark/gray
- **Forest Stability** - Growth-oriented green
- **Midnight Focus** - Deep, tech-forward blue/purple
- **Warm Neutral** - Organic, approachable earth tones

## Theme Documentation

See `theme.md` for detailed color palettes and usage of the theme system.

## Getting Started

1. **Install dependencies:**

   ```bash
   pnpm install
   ```

2. **Run development server:**

   ```bash
   pnpm dev
   ```

3. **Add Shadcn components:**
   ```bash
   pnpm dlx shadcn@latest add [component-name]
   ```
