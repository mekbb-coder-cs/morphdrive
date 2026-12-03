import React from "react";
import { Environment, Lightformer } from "@react-three/drei";

interface Props {
  variant?: "studio" | "workshop";
}

/**
 * Procedural HDRI Environment using Drei Lightformers.
 * Avoids external CDN HDRI fetches that can fail or hang offline.
 */
export const StudioEnvironment: React.FC<Props> = ({ variant = "studio" }) => {
  const isWorkshop = variant === "workshop";

  return (
    <Environment resolution={256} frames={1}>
      <group rotation={[-Math.PI / 3, 0, 1]}>
        <Lightformer
          form="circle"
          intensity={isWorkshop ? 3.5 : 4}
          rotation-x={Math.PI / 2}
          position={[0, 5, -9]}
          scale={2.5}
          color={isWorkshop ? "#fff2dd" : "#e0f7ff"}
        />
        <Lightformer
          form="rect"
          intensity={2.2}
          rotation-y={Math.PI / 2}
          position={[-5, 1, -1]}
          scale={[10, 2, 1]}
          color="#38bdf8"
        />
        <Lightformer
          form="rect"
          intensity={2.0}
          rotation-y={-Math.PI / 2}
          position={[10, 1, 0]}
          scale={[10, 2, 1]}
          color={isWorkshop ? "#fbbf24" : "#a5f3fc"}
        />
        <Lightformer
          form="ring"
          intensity={1.5}
          rotation-y={Math.PI / 2}
          position={[0, 4, 5]}
          scale={4}
          color="#ffffff"
        />
      </group>
    </Environment>
  );
};
