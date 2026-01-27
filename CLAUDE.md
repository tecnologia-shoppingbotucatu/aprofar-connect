# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev          # Start dev server (port 8080)
npm run build        # Production build
npm run lint         # Run ESLint
npm run test         # Run Vitest (single run)
npm run test:watch   # Run Vitest in watch mode
```

## Startup

Always start the development server on port 8080. If the port is occupied, kill the process first:

**Windows:**
```bash
# Kill process on port 8080 and start
for /f "tokens=5" %a in ('netstat -ano ^| findstr :8080') do taskkill /PID %a /F
npm run dev
```

**Linux/Mac:**
```bash
# Kill process on port 8080 and start
lsof -ti:8080 | xargs kill -9 2>/dev/null; npm run dev
```

## Architecture

**Tech Stack:** Vite + React 18 + TypeScript + Tailwind CSS + shadcn-ui

**Path Alias:** `@/*` maps to `./src/*`

**Directory Structure:**
- `src/components/ui/` - shadcn-ui component library (pre-built, accessible components)
- `src/components/` - Application components (Header, Hero, Footer, ChatAssistant, etc.)
- `src/pages/` - Page components (Index.tsx is the main landing page)
- `src/hooks/` - Custom hooks (use-mobile, use-toast)
- `src/lib/utils.ts` - Utility functions including `cn()` for class merging

## Key Patterns

**UI Components:** Uses shadcn-ui built on Radix UI primitives. Add new components via the shadcn-ui CLI which places them in `src/components/ui/`.

**Styling:** Tailwind CSS with custom theme defined in `tailwind.config.ts`:
- Primary color: green (#2d7f4c)
- Accent color: red
- Custom fonts: Inter (sans), Montserrat (display)
- Dark mode supported via CSS classes

**State Management:** React Query (TanStack Query) for server state. No global state library.

**TypeScript:** Relaxed strictness (noImplicitAny, strictNullChecks disabled).

## Project Context

APROFAR Connect is a landing page for a Portuguese pharmacy association (APROFAR - Associação dos Proprietários e Farmacêuticos). Content is in Portuguese (pt-BR). Features include a virtual assistant widget ("Med") and responsive mobile navigation.
