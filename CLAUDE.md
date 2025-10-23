# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a **Next.js 15.5.5** React application using **Tailwind CSS v4** for styling and **TypeScript** for type safety. The project uses Next.js's App Router architecture.

## Development Commands

- **Development server**: `npm run dev` (uses Turbopack for faster builds)
- **Build**: `npm run build` (uses Turbopack)
- **Production server**: `npm start`
- **Linting**: `npm run lint` (ESLint with Next.js configuration)

## Architecture

### Framework Stack

- **Next.js 15.5.5** with App Router
- **React 19.1.0**
- **TypeScript 5**
- **Tailwind CSS v4** with PostCSS integration
- **Turbopack** for bundling (enabled in dev and build scripts)

### Project Structure

- `app/` - Next.js App Router pages and layouts
  - `layout.tsx` - Root layout with font configuration and global Button component
  - `page.tsx` - Home page component
  - `globals.css` - Global styles with Tailwind CSS v4 and CSS variables
- `components/` - Reusable React components
  - `Button.tsx` - Example button component with Tailwind styling
- `public/` - Static assets
- TypeScript path aliases configured in `tsconfig.json`:
  - `@/*` maps to `./src/*`
  - `@/components/*` maps to `./components/*`

### Styling System

- **Tailwind CSS v4** (note: uses new v4 syntax with `@import "tailwindcss"`)
- CSS custom properties for theming (`--background`, `--foreground`)
- Dark mode support via `prefers-color-scheme`
- Geist font family (Sans and Mono) from Google Fonts

### Key Configuration Files

- `next.config.ts` - Next.js configuration (minimal setup)
- `eslint.config.mjs` - ESLint with Next.js TypeScript rules
- `postcss.config.mjs` - PostCSS with Tailwind CSS v4 plugin
- `tsconfig.json` - TypeScript configuration with path mapping

## Features

### Authentication

- Login page at `/login` with form validation
- Background image support using Next.js Image component
- Responsive design with backdrop blur effects

### Internationalization (i18n)

- Support for English (`en`) and Indonesian (`id`) languages
- Language toggle functionality
- Translations stored in `lib/i18n.ts`
- Browser language detection on first visit

### Theme System

- Light/dark theme support with system preference detection
- Theme persistence in localStorage
- CSS custom properties for consistent theming
- Theme toggle button functionality

### Components

- `ThemeProvider` and `LocaleProvider` for global state management
- Reusable `Navigation` component for easy page navigation
- Login form with proper accessibility and validation

## Development Notes

- The project uses **Turbopack** for faster development and build times
- Font optimization is handled by Next.js with Geist fonts
- ESLint ignores build directories (`.next/`, `out/`, `build/`)
- Background images are stored in `public/images/background/`
- Logos and assets are organized in `public/images/logos/` and `public/images/smart-poles/`
- Context providers are set up in the root layout for global access

## Important Workflow

- **ALWAYS run `npm run build` before finishing your work** to ensure the project builds successfully
- Run `npm run lint` to check for code quality issues
- Test both light and dark themes before completing tasks
- Verify that internationalization (EN/MS) is working properly
