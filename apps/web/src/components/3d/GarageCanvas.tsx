import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import { VehiclePreview } from "./VehiclePreview";
import { StudioEnvironment } from "./StudioEnvironment";
import { ErrorBoundary } from "../common/ErrorBoundary";

export const GarageCanvas: React.FC = () => {
  return (
    <ErrorBoundary fallbackTitle="Vehicle Garage 3D Viewport Error">
      <div className="w-full h-full relative cursor-grab active:cursor-grabbing">
      <Canvas
        shadows
        camera={{ position: [4.8, 2.4, 5.2], fov: 42 }}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          localClippingEnabled: true,
        }}
      >
        <color attach="background" args={["#0a0b0e"]} />
        <fog attach="fog" args={["#0a0b0e", 10, 25]} />

        {/* Studio Lighting */}
        <ambientLight intensity={0.75} />
        <directionalLight
          position={[6, 8, 4]}
          intensity={1.8}
          castShadow
          shadow-mapSize={[2048, 2048]}
          shadow-bias={-0.0001}
        />
        <directionalLight position={[-6, 4, -4]} intensity={0.6} color="#45a29e" />

        {/* Procedural Studio Environment */}
        <StudioEnvironment variant="studio" />

        {/* 3D Morphable & Inspectable Vehicle */}
        <Suspense fallback={null}>
          <VehiclePreview />
        </Suspense>

        {/* Floor Contact Shadows */}
        <ContactShadows
          position={[0, 0, 0]}
          opacity={0.8}
          scale={14}
          blur={1.8}
          far={5}
          color="#000000"
        />

        {/* Circular Calibration Platform with Radial Grid */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
          <circleGeometry args={[6.5, 64]} />
          <meshStandardMaterial color="#111318" roughness={0.7} metalness={0.4} />
        </mesh>

        {/* Orbit Camera Controls */}
        <OrbitControls
          enablePan={true}
          minDistance={2.5}
          maxDistance={14}
          minPolarAngle={Math.PI / 8}
          maxPolarAngle={Math.PI / 2 - 0.05}
          dampingFactor={0.05}
          touches={{ ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_PAN }}
        />
      </Canvas>
    </div>
    </ErrorBoundary>
  );
};
