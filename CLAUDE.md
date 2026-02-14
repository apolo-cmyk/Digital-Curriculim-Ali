# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Personal digital portfolio / curriculum vitae website. Animated intro page transitions to a home page with card-based navigation to sections: About Me, Skills, Projects, Experiences, Achievements, and Contact. Most section pages are placeholder stubs awaiting implementation.

## Tech Stack

- **React 19** with **Vite** (JSX, not TSX)
- **Three.js** / **@react-three/fiber** / **@react-three/postprocessing** for WebGL effects
- **GSAP** for card swap animations
- **react-router-dom v7** for client-side routing
- **shadcn** CLI (configured for plain JS, no Tailwind CSS configured yet, RSC disabled)
- Path alias: `src/*` resolves to `./src/*` (via `jsconfig.json`)

## Commands

```bash
npm run dev       # Start Vite dev server
npm run build     # Production build (output in dist/)
npm run preview   # Preview production build
npx shadcn add <component>   # Add shadcn UI components
```

No test or lint scripts are configured.

## Architecture

**Entry flow:** `index.html` → `src/main.jsx` → `App.jsx` (BrowserRouter with routes)

**Routing** (`App.jsx`):
- `/` → `IntroPage` — fullscreen dither background + ASCII text overlay; click/keypress triggers white fade transition to `/home`
- `/home` → `HomePage` — dither background + GSAP-animated `CardSwap` stack; clicking a card navigates to section route
- `/about`, `/skills`, `/projects`, `/experiences`, `/achievements`, `/contact` → placeholder stubs

**Active components** (`src/components/`):
- `ASCIIText` — vanilla Three.js pipeline (no R3F): renders text to canvas, applies custom vertex/fragment shaders, converts to ASCII via `AsciiFilter` class, applies hue rotation based on mouse position
- `Dither` — R3F-based: Perlin noise wave shader + Bayer matrix ordered dithering post-processing effect, with mouse interaction support
- `CardSwap` — GSAP-animated 3D card stack with elastic/power easing, auto-rotation on interval, optional scroll-to-swap

**Reference components** (`ReactBits/`): Standalone component snapshots sourced from reactbits.dev. Each folder has `code.js` (implementation), `usage.js` (example), `import.py` (npm deps), and optional `css.css`. These are reference material — the actual app components live in `src/components/` and are adapted versions.

## Component Patterns

- Custom GLSL shaders are defined as template literal strings at the top of component files
- Three.js (non-R3F) components manage their own lifecycle: `useEffect` creates renderer/scene, returns cleanup that disposes geometry, materials, textures, removes listeners, and cancels animation frames
- R3F components use `useFrame` for animation loops and `useThree` for viewport/renderer access
- Mouse/touch interaction drives visual effects (hue rotation, wave distortion) via pointer tracking
- `ResizeObserver` for dynamic sizing, `IntersectionObserver` for lazy initialization when container has zero dimensions

## MCP Integration

The shadcn MCP server is configured in `.mcp.json` for component discovery and management. The `components.json` also registers `@reactbits` as a custom registry pointing to `reactbits.dev`.
