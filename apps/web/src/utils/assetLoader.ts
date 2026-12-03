/// <reference types="vite/client" />
import { useGLTF } from "@react-three/drei";

/**
 * Optional CDN base URL configured via VITE_ASSET_CDN_URL (e.g. https://cdn.morphdrive.io).
 * Defaults to empty string for local /models/... serving.
 */
const CDN_BASE =
  ((import.meta as unknown as { env?: Record<string, string | undefined> }).env?.VITE_ASSET_CDN_URL || "").replace(
    /\/$/,
    ""
  );

/**
 * Configure Draco decoder path for compressed glTF meshes.
 */
export const DRACO_DECODER_PATH = "https://www.gstatic.com/draco/versioned/decoders/1.5.7/";
export const KTX2_TRANSCODER_PATH = "https://unpkg.com/three@0.173.0/examples/jsm/libs/basis/";

useGLTF.setDecoderPath(DRACO_DECODER_PATH);

const preloadedUrls = new Set<string>();

/**
 * Resolve a relative asset path (e.g. /models/gearbox.glb) against the configured CDN base.
 */
export function resolveAssetUrl(relativePath: string): string {
  if (!relativePath) return relativePath;
  if (/^https?:\/\//i.test(relativePath)) return relativePath;
  const normalized = relativePath.startsWith("/") ? relativePath : `/${relativePath}`;
  return CDN_BASE ? `${CDN_BASE}${normalized}` : normalized;
}

/**
 * Preload and cache a single glTF/GLB model into Drei's in-memory GLTF cache.
 */
export function preloadModel(url: string): void {
  const resolved = resolveAssetUrl(url);
  if (preloadedUrls.has(resolved)) return;
  preloadedUrls.add(resolved);
  try {
    useGLTF.preload(resolved);
  } catch (err) {
    console.warn(`[AssetLoader] Failed to preload ${resolved}:`, err);
  }
}

/**
 * Preload all core curriculum machine models during idle browser time.
 */
export function preloadCoreModelsIdle(): void {
  const coreModels = [
    "/models/single_cylinder_engine.glb",
    "/models/gearbox.glb",
    "/models/landing_gear_strut.glb",
    "/models/turbine_stage.glb",
  ];

  const run = () => {
    coreModels.forEach((m) => preloadModel(m));
  };

  if (typeof window !== "undefined" && "requestIdleCallback" in window) {
    (window as unknown as { requestIdleCallback: (cb: () => void) => void }).requestIdleCallback(run);
  } else {
    setTimeout(run, 300);
  }
}

export function getPreloadedModelCount(): number {
  return preloadedUrls.size;
}
