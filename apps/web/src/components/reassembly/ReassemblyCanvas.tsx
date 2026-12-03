import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, ContactShadows, Html } from "@react-three/drei";
import * as THREE from "three";
import { MachineMetadata } from "../../data/machinesData";
import { ReassemblyModelRenderer } from "./ReassemblyModelRenderer";
import { MachineLoadingScreen } from "../inspector/MachineLoadingScreen";
import { StudioEnvironment } from "../3d/StudioEnvironment";
import { ErrorBoundary } from "../common/ErrorBoundary";

interface Props {
  metadata: MachineMetadata;
}

export const ReassemblyCanvas: React.FC<Props> = ({ metadata }) => {
  return (
    <ErrorBoundary fallbackTitle="Reassembly 3D Viewport Error">
    <div className="relative w-full h-full select-none overflow-hidden bg-[radial-gradient(ellipse_at_center,_#0d1520_0%,_#060810_100%)]">
      <Canvas
        shadows
        camera={{ position: [3.2, 2.2, 3.8], fov: 46 }}
        gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping }}
      >
        <OrbitControls
          makeDefault
          enableDamping
          dampingFactor={0.06}
          minDistance={0.5}
          maxDistance={14}
          maxPolarAngle={Math.PI / 2 + 0.1}
          touches={{ ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_PAN }}
        />

        {/* Lighting — slightly warmer for assembly workshop feel */}
        <ambientLight intensity={0.6} />
        <hemisphereLight args={["#ffe8cc", "#1a2a3a", 0.5]} />
        <directionalLight
          position={[6, 9, 6]}
          intensity={1.8}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-bias={-0.0001}
        />
        <directionalLight position={[-6, 4, -4]} intensity={0.5} color="#aaddff" />
        <directionalLight position={[0, -4, -4]} intensity={0.3} color="#ff9944" />

        <Suspense fallback={<MachineLoadingScreen />}>
          <StudioEnvironment variant="workshop" />

          {/* Assembly Rig (Left/Center) */}
          <group position={[-0.5, 0, 0]}>
            <ReassemblyModelRenderer metadata={metadata} />
          </group>

          {/* Parts Tray (Right) */}
          <group position={[2.0, -1.18, 0]}>
            {/* Tray surface */}
            <mesh receiveShadow>
              <boxGeometry args={[1.6, 0.04, 2.6]} />
              <meshStandardMaterial color="#0f1a0f" metalness={0.6} roughness={0.4} />
            </mesh>
            {/* Glowing green perimeter (assembly = green theme) */}
            {(
              [
                { pos: [0, 0.04, 1.3] as [number, number, number], size: [1.64, 0.06, 0.04] as [number, number, number] },
                { pos: [0, 0.04, -1.3] as [number, number, number], size: [1.64, 0.06, 0.04] as [number, number, number] },
                { pos: [0.8, 0.04, 0] as [number, number, number], size: [0.04, 0.06, 2.64] as [number, number, number] },
                { pos: [-0.8, 0.04, 0] as [number, number, number], size: [0.04, 0.06, 2.64] as [number, number, number] },
              ] as { pos: [number, number, number]; size: [number, number, number] }[]
            ).map((edge, i) => (
              <mesh key={i} position={edge.pos}>
                <boxGeometry args={edge.size} />
                <meshStandardMaterial color="#00ff88" emissive="#00ff88" emissiveIntensity={0.3} />
              </mesh>
            ))}
            <Html position={[0, 0.06, 1.15]} center transform rotation={[-Math.PI / 2, 0, 0]}>
              <div className="text-[11px] font-mono font-bold tracking-widest text-emerald-400 bg-black/60 px-2 py-0.5 rounded border border-emerald-500/40 whitespace-nowrap">
                ASSEMBLY PARTS TRAY
              </div>
            </Html>
          </group>

          <ContactShadows
            position={[0, -1.2, 0]}
            opacity={0.65}
            scale={12}
            blur={2.5}
            far={4}
            color="#000000"
          />
        </Suspense>

        <gridHelper args={[14, 28, "#00ff88", "#0d1f0d"]} position={[0, -1.201, 0]} />
      </Canvas>
    </div>
    </ErrorBoundary>
  );
};
