# Phase 10: Polish and Performance (Weeks 18-19)
## Production Optimization, Accessibility, Touch Controls & Resilience

**Document Identifier**: `DOC-PHASE-10-POLISH-PERFORMANCE-V1.0`  
**Status**: Formal Baseline / Production Ready  
**Date**: November–December 2026  
**Scope**: Lazy Route & Code-Splitting, Draco/KTX2 & CDN Model Caching, Procedural HDRI Lighting, Error Boundaries, Tablet Touch Ergonomics, Keyboard/Contrast Accessibility, and Onboarding Hints.

---

## 1. Performance & Asset Pipeline Optimizations

### 1.1 Route-Level Lazy Loading & Manual Vendor Chunking
- **`apps/web/src/App.tsx`**: All primary workspaces (`MachineInspectionPage`, `DisassemblyPage`, `ReassemblyPage`, `LearningPage`, `DashboardPage`, `GarageCanvas`, `GarageUI`) are loaded via `React.lazy()` inside `<Suspense fallback={<PageLoadingOverlay />}>`.
- **`apps/web/vite.config.ts`**: Configured `build.rollupOptions.output.manualChunks` to separate:
  - `react-vendor` (`react`, `react-dom`, `zustand`)
  - `three-core` (`three`)
  - `r3f-ecosystem` (`@react-three/fiber`, `@react-three/drei`)
  - `ui-motion` (`gsap`, `lucide-react`)

### 1.2 Model Caching, CDN Resolution & Draco/KTX2 Support
- **`apps/web/src/utils/assetLoader.ts`**:
  - Configures Google's versioned Draco decoder (`1.5.7`) via `useGLTF.setDecoderPath(...)` and defines `KTX2_TRANSCODER_PATH`.
  - Supports `VITE_ASSET_CDN_URL` via `resolveAssetUrl()` with seamless fallback to local `/models/...` assets.
  - Schedules `preloadCoreModelsIdle()` via `requestIdleCallback` so core `.glb` assemblies warm Drei's in-memory cache without blocking initial first paint.

### 1.3 Zero-CDN Procedural Studio Lighting
- **`apps/web/src/components/3d/StudioEnvironment.tsx`**: Replaced external Polyhaven/githack `<Environment preset="..." />` calls across all 4 3D viewports with local procedural `<Lightformer>` studio/workshop environments (`resolution={256}`), eliminating external HDRI network failures.

---

## 2. Resilience, Accessibility & Tablet Touch

### 2.1 Error Boundaries & Loading States
- **`apps/web/src/components/common/ErrorBoundary.tsx`**: Wraps the root application in `main.tsx` and every 3D `<Canvas>` viewport (`GarageCanvas`, `MachineInspectorCanvas`, `DisassemblyCanvas`, `ReassemblyCanvas`) with a recovery UI ("Retry View").
- **`apps/web/src/components/common/PageLoadingOverlay.tsx`**: Accessible `role="status"` `aria-live="polite"` fallback during lazy chunk loading.
- **`apps/web/src/components/inspector/MachineLoadingScreen.tsx`**: Displays real-time progress and surfaces asset load warnings if any errors occur.

### 2.2 Tablet Touch, Keyboard & Contrast Accessibility
- **`apps/web/src/index.css`**:
  - `canvas { touch-action: none; }` prevents browser pinch/scroll hijacking during 1-finger orbit and 2-finger pinch-zoom/pan on tablets.
  - `:focus-visible` high-contrast `#22d3ee` outline for full keyboard navigation.

### 2.3 Onboarding Hints
- **`apps/web/src/components/common/OnboardingHints.tsx`**: View-aware quick-start card explaining mouse/tablet touch gestures, keyboard hotkeys (`1/2/3`, `X`, `R`), and module navigation, with persistent dismiss/reopen toggle in `localStorage`.
