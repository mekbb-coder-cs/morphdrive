import React, { useEffect, useMemo, useRef, useState } from "react";
import { useGLTF, TransformControls } from "@react-three/drei";
import { useFrame, ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import { gsap } from "gsap";
import { useDisassemblyStore } from "../../stores/useDisassemblyStore";
import { MachineMetadata } from "../../data/machinesData";
import { resolveAssetUrl } from "../../utils/assetLoader";
import {
  checkDisassemblyRule,
  getRemovableParts,
  MACHINE_DAGS,
} from "../../data/dependencyGraph";

interface Props {
  metadata: MachineMetadata;
  orbitControlsRef: React.RefObject<any>;
}

export const DisassemblyModelRenderer: React.FC<Props> = ({ metadata, orbitControlsRef }) => {
  const {
    currentMachineId,
    disassembledParts,
    selectedPartMesh,
    activeTransformMesh,
    hintMesh,
    selectPart,
    attemptDisassemblePart,
    setActiveTransformMesh,
  } = useDisassemblyStore();

  const { scene } = useGLTF(resolveAssetUrl(metadata.glbAssetUrl));
  const clonedScene = useMemo(() => scene.clone(true), [scene]);

  const initialPositions = useRef<Map<string, THREE.Vector3>>(new Map());
  const initialRotations = useRef<Map<string, THREE.Euler>>(new Map());
  const meshesRef = useRef<Map<string, THREE.Mesh>>(new Map());
  const prevDisassembledRef = useRef<string[]>([]);
  const isDraggingRef = useRef(false);

  const [activeMeshObj, setActiveMeshObj] = useState<THREE.Mesh | null>(null);

  // Initialize meshes and record baseline positions
  useEffect(() => {
    initialPositions.current.clear();
    initialRotations.current.clear();
    meshesRef.current.clear();
    prevDisassembledRef.current = [];

    clonedScene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;

        if (Array.isArray(mesh.material)) {
          mesh.material = mesh.material.map((m) => m.clone());
        } else if (mesh.material) {
          mesh.material = mesh.material.clone();
        }

        const name = mesh.name || mesh.parent?.name || "";
        if (name) {
          meshesRef.current.set(name, mesh);
          initialPositions.current.set(name, mesh.position.clone());
          initialRotations.current.set(name, mesh.rotation.clone());
        }
      }
    });
  }, [clonedScene]);

  // Update activeMeshObj when activeTransformMesh changes
  useEffect(() => {
    if (activeTransformMesh && !disassembledParts.includes(activeTransformMesh)) {
      const mesh = meshesRef.current.get(activeTransformMesh);
      setActiveMeshObj(mesh || null);
    } else {
      setActiveMeshObj(null);
    }
  }, [activeTransformMesh, disassembledParts]);

  // GSAP Step Animation on Disassembly and Undo
  useEffect(() => {
    const prev = prevDisassembledRef.current;
    const current = disassembledParts;
    const dag = MACHINE_DAGS[currentMachineId];

    // Detect newly disassembled part
    const added = current.filter((p) => !prev.includes(p));
    added.forEach((partName) => {
      const mesh = meshesRef.current.get(partName);
      const basePos = initialPositions.current.get(partName);
      if (!mesh || !basePos) return;

      const idx = current.indexOf(partName);
      const trayX = 2.5;
      const trayY = -0.9 + Math.floor(idx / 3) * 0.22;
      const trayZ = -0.75 + (idx % 3) * 0.75;

      const rule = dag?.rules[partName];
      const vec = rule?.extractionVector || [0, 1.2, 0];

      // Two-stage GSAP mechanical animation: lift along extraction vector, then travel to tray
      gsap.killTweensOf(mesh.position);
      const tl = gsap.timeline();
      tl.to(mesh.position, {
        x: basePos.x + vec[0],
        y: basePos.y + vec[1],
        z: basePos.z + vec[2],
        duration: 0.35,
        ease: "power2.out",
      }).to(mesh.position, {
        x: trayX,
        y: trayY,
        z: trayZ,
        duration: 0.55,
        ease: "power2.inOut",
      });
    });

    // Detect undone (restored) part
    const removed = prev.filter((p) => !current.includes(p));
    removed.forEach((partName) => {
      const mesh = meshesRef.current.get(partName);
      const basePos = initialPositions.current.get(partName);
      if (!mesh || !basePos) return;

      gsap.killTweensOf(mesh.position);
      gsap.to(mesh.position, {
        x: basePos.x,
        y: basePos.y,
        z: basePos.z,
        duration: 0.5,
        ease: "power2.inOut",
      });
    });

    prevDisassembledRef.current = [...current];
  }, [disassembledParts, currentMachineId]);

  // Handle pulse highlighting in useFrame
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    const pulse = (Math.sin(time * 5) + 1) / 2;

    meshesRef.current.forEach((mesh, name) => {
      const isDisassembled = disassembledParts.includes(name);
      const mat = (Array.isArray(mesh.material) ? mesh.material[0] : mesh.material) as THREE.MeshStandardMaterial;
      if (!mat) return;

      const isSelected = selectedPartMesh === name;
      const isHinted = hintMesh === name;
      const removableParts = getRemovableParts(currentMachineId, disassembledParts);
      const isCandidate = removableParts.includes(name) && !isDisassembled;

      if (isHinted) {
        // High-priority pulsing emerald hint
        mat.emissive = new THREE.Color(0x00ff88);
        mat.emissiveIntensity = 0.5 + pulse * 0.5;
      } else if (isSelected) {
        // Active selected: golden amber
        mat.emissive = new THREE.Color(0xf5a623);
        mat.emissiveIntensity = 0.7;
      } else if (isCandidate) {
        // Removable candidate: soft green rim indicator
        mat.emissive = new THREE.Color(0x00e5a3);
        mat.emissiveIntensity = 0.2 + pulse * 0.2;
      } else {
        mat.emissive = new THREE.Color(0x000000);
        mat.emissiveIntensity = 0;
      }
    });
  });

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    document.body.style.cursor = isDraggingRef.current ? "grabbing" : "grab";
  };

  const handlePointerOut = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    if (!isDraggingRef.current) {
      document.body.style.cursor = "default";
    }
  };

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    const mesh = e.object as THREE.Mesh;
    const name = mesh.name || mesh.parent?.name || "";
    if (name) {
      selectPart(name);
    }
  };

  const handleTransformMouseUp = () => {
    isDraggingRef.current = false;
    document.body.style.cursor = "default";

    if (!activeTransformMesh) return;
    const mesh = meshesRef.current.get(activeTransformMesh);
    const basePos = initialPositions.current.get(activeTransformMesh);
    if (!mesh || !basePos) return;

    // Calculate displacement distance
    const distance = mesh.position.distanceTo(basePos);
    if (distance > 0.35) {
      // User dragged part out: validate with DAG
      const success = attemptDisassemblePart(activeTransformMesh);
      if (!success) {
        // Blocked! Elastic snap-back
        gsap.to(mesh.position, {
          x: basePos.x,
          y: basePos.y,
          z: basePos.z,
          duration: 0.45,
          ease: "elastic.out(1, 0.4)",
        });
      }
    } else {
      // Didn't drag past threshold, smooth return to base position
      gsap.to(mesh.position, {
        x: basePos.x,
        y: basePos.y,
        z: basePos.z,
        duration: 0.3,
        ease: "power2.out",
      });
    }
  };

  return (
    <>
      <primitive
        object={clonedScene}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        onClick={handleClick}
      />

      {/* Interactive TransformControls for dragging */}
      {activeMeshObj && (
        <TransformControls
          object={activeMeshObj}
          mode="translate"
          size={0.65}
          onMouseDown={() => {
            isDraggingRef.current = true;
            document.body.style.cursor = "grabbing";
            if (orbitControlsRef.current) orbitControlsRef.current.enabled = false;
          }}
          onMouseUp={() => {
            if (orbitControlsRef.current) orbitControlsRef.current.enabled = true;
            handleTransformMouseUp();
          }}
        />
      )}
    </>
  );
};
