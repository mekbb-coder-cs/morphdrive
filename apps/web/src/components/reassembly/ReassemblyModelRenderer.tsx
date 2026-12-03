import React, { useEffect, useMemo, useRef, useState } from "react";
import { useGLTF } from "@react-three/drei";
import { useFrame, ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import { gsap } from "gsap";
import { useReassemblyStore, getInstallableParts } from "../../stores/useReassemblyStore";
import { MachineMetadata } from "../../data/machinesData";
import { MACHINE_DAGS } from "../../data/dependencyGraph";
import { resolveAssetUrl } from "../../utils/assetLoader";

interface Props {
  metadata: MachineMetadata;
}

// Snap tolerance in world units — when dragged within this distance, auto-snap fires
const SNAP_THRESHOLD = 0.38;

export const ReassemblyModelRenderer: React.FC<Props> = ({ metadata }) => {
  const {
    currentMachineId,
    assembledParts,
    trayParts,
    selectedPartMesh,
    hintMesh,
    mode,
    selectPart,
    attemptInstallPart,
    setSnapTargetMesh,
  } = useReassemblyStore();

  const { scene } = useGLTF(resolveAssetUrl(metadata.glbAssetUrl));
  const clonedScene = useMemo(() => scene.clone(true), [scene]);

  // Canonical (assembled) positions recorded on mount
  const targetPositions = useRef<Map<string, THREE.Vector3>>(new Map());
  const targetRotations = useRef<Map<string, THREE.Euler>>(new Map());
  const meshesRef = useRef<Map<string, THREE.Mesh>>(new Map());
  const prevAssembledRef = useRef<string[]>([]);

  // Tray layout positions (right side of canvas)
  const trayPositions = useRef<Map<string, THREE.Vector3>>(new Map());

  // Ghost target meshes (translucent wireframe showing where part goes)
  const ghostsRef = useRef<Map<string, THREE.Mesh>>(new Map());
  const ghostGroupRef = useRef<THREE.Group>(new THREE.Group());

  const isDraggingRef = useRef(false);
  const dragMeshRef = useRef<THREE.Mesh | null>(null);
  const dragStartPosRef = useRef<THREE.Vector3>(new THREE.Vector3());

  // ── Init meshes & ghosts ────────────────────────────────────────────────────
  useEffect(() => {
    targetPositions.current.clear();
    targetRotations.current.clear();
    meshesRef.current.clear();
    ghostsRef.current.clear();
    prevAssembledRef.current = [];

    const dag = MACHINE_DAGS[currentMachineId];
    const allParts = dag ? Object.keys(dag.rules) : [];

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
        if (name && allParts.includes(name)) {
          meshesRef.current.set(name, mesh);
          targetPositions.current.set(name, mesh.position.clone());
          targetRotations.current.set(name, mesh.rotation.clone());
        }
      }
    });

    // Build tray positions: 3-column grid on the right (+2.5 X)
    allParts.forEach((partName, idx) => {
      const col = idx % 3;
      const row = Math.floor(idx / 3);
      trayPositions.current.set(
        partName,
        new THREE.Vector3(2.5, -0.9 + row * 0.22, -0.75 + col * 0.75)
      );
    });

    // Move all parts to tray initially
    allParts.forEach((partName) => {
      const mesh = meshesRef.current.get(partName);
      const trayPos = trayPositions.current.get(partName);
      if (mesh && trayPos) {
        mesh.position.copy(trayPos);
      }
    });

    // Build ghost meshes for each part (wireframe at target position)
    ghostGroupRef.current.clear();
    allParts.forEach((partName) => {
      const srcMesh = meshesRef.current.get(partName);
      const tgtPos = targetPositions.current.get(partName);
      if (!srcMesh || !tgtPos) return;

      const ghostMat = new THREE.MeshStandardMaterial({
        color: 0x00e5ff,
        transparent: true,
        opacity: 0.0,          // invisible by default; shown when installable
        wireframe: false,
        depthWrite: false,
        side: THREE.FrontSide,
      });

      let ghostGeometry: THREE.BufferGeometry;
      if (srcMesh.geometry) {
        ghostGeometry = srcMesh.geometry.clone();
      } else {
        ghostGeometry = new THREE.BoxGeometry(0.1, 0.1, 0.1);
      }

      const ghost = new THREE.Mesh(ghostGeometry, ghostMat);
      ghost.position.copy(tgtPos);
      ghost.rotation.copy(targetRotations.current.get(partName) || new THREE.Euler());
      ghost.name = `ghost_${partName}`;
      ghostsRef.current.set(partName, ghost);
      ghostGroupRef.current.add(ghost);
    });
  }, [clonedScene, currentMachineId]);

  // ── React to assembledParts changes ────────────────────────────────────────
  useEffect(() => {
    const prev = prevAssembledRef.current;
    const current = assembledParts;

    // Newly installed parts → GSAP snap from tray to target position
    const added = current.filter((p) => !prev.includes(p));
    added.forEach((partName) => {
      const mesh = meshesRef.current.get(partName);
      const tgtPos = targetPositions.current.get(partName);
      if (!mesh || !tgtPos) return;

      gsap.killTweensOf(mesh.position);
      gsap.killTweensOf(mesh.rotation);

      // Two-stage: lift up from tray → snap into target slot
      const trayPos = trayPositions.current.get(partName);
      const liftY = (trayPos?.y ?? 0) + 0.5;

      gsap.timeline()
        .to(mesh.position, {
          x: mesh.position.x,
          y: liftY,
          z: mesh.position.z,
          duration: 0.25,
          ease: "power2.out",
        })
        .to(mesh.position, {
          x: tgtPos.x,
          y: tgtPos.y,
          z: tgtPos.z,
          duration: 0.5,
          ease: "back.out(1.5)",
        });

      // Restore rotation
      const tgtRot = targetRotations.current.get(partName);
      if (tgtRot) {
        gsap.to(mesh.rotation, {
          x: tgtRot.x,
          y: tgtRot.y,
          z: tgtRot.z,
          duration: 0.5,
          ease: "back.out(1.5)",
        });
      }

      // Hide ghost
      const ghost = ghostsRef.current.get(partName);
      if (ghost) {
        gsap.to((ghost.material as THREE.MeshStandardMaterial), {
          opacity: 0,
          duration: 0.3,
        });
      }
    });

    prevAssembledRef.current = [...current];
  }, [assembledParts]);

  // ── Ghost visibility: show ghosts for installable parts ───────────────────
  useEffect(() => {
    const installable = getInstallableParts(currentMachineId, assembledParts);
    ghostsRef.current.forEach((ghost, partName) => {
      const mat = ghost.material as THREE.MeshStandardMaterial;
      const isInstalled = assembledParts.includes(partName);
      if (isInstalled) {
        mat.opacity = 0;
      } else if (installable.includes(partName)) {
        gsap.to(mat, { opacity: 0.18, duration: 0.4 });
      } else {
        gsap.to(mat, { opacity: 0, duration: 0.4 });
      }
    });
  }, [assembledParts, currentMachineId]);

  // ── useFrame: emissive pulsing + drag snap detection ─────────────────────
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    const pulse = (Math.sin(time * 5) + 1) / 2;
    const installable = getInstallableParts(currentMachineId, assembledParts);

    meshesRef.current.forEach((mesh, name) => {
      const isAssembled = assembledParts.includes(name);
      const mat = (
        Array.isArray(mesh.material) ? mesh.material[0] : mesh.material
      ) as THREE.MeshStandardMaterial;
      if (!mat) return;

      const isSelected = selectedPartMesh === name;
      const isHinted = hintMesh === name;
      const isInstallable = installable.includes(name) && !isAssembled;

      if (isAssembled) {
        // Installed part: neutral bright
        mat.emissive.set(0x000000);
        mat.emissiveIntensity = 0;
        mat.transparent = false;
        mat.opacity = 1;
      } else if (isHinted) {
        // High-priority hint: pulsing emerald
        mat.emissive.set(0x00ff88);
        mat.emissiveIntensity = 0.5 + pulse * 0.5;
        mat.transparent = false;
        mat.opacity = 1;
      } else if (isSelected) {
        // Selected from tray: amber
        mat.emissive.set(0xf5a623);
        mat.emissiveIntensity = 0.7;
        mat.transparent = false;
        mat.opacity = 1;
      } else if (isInstallable) {
        // Installable: soft cyan rim
        mat.emissive.set(0x00e5ff);
        mat.emissiveIntensity = 0.15 + pulse * 0.15;
        mat.transparent = false;
        mat.opacity = 1;
      } else {
        // Locked in tray: dimmed
        mat.emissive.set(0x000000);
        mat.emissiveIntensity = 0;
        mat.transparent = true;
        mat.opacity = 0.5;
      }

      // ── Snap detection: check if dragged part is near its target ───────
      if (isDraggingRef.current && dragMeshRef.current === mesh) {
        const tgtPos = targetPositions.current.get(name);
        if (tgtPos) {
          const dist = mesh.position.distanceTo(tgtPos);
          if (dist < SNAP_THRESHOLD) {
            // Near snap zone: pulse cyan strongly as feedback
            mat.emissive.set(0x00ffdd);
            mat.emissiveIntensity = 0.9 + pulse * 0.1;
            setSnapTargetMesh(name);
          } else {
            setSnapTargetMesh(null);
          }
        }
      }
    });

    // Ghost pulsing
    ghostsRef.current.forEach((ghost) => {
      const mat = ghost.material as THREE.MeshStandardMaterial;
      if (mat.opacity > 0.01) {
        mat.emissive.set(0x00e5ff);
        mat.emissiveIntensity = 0.3 + pulse * 0.4;
      }
    });
  });

  // ── Pointer event handlers ─────────────────────────────────────────────────
  const handlePointerDown = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    const mesh = e.object as THREE.Mesh;
    const name = mesh.name || mesh.parent?.name || "";
    if (!name || assembledParts.includes(name)) return;

    isDraggingRef.current = true;
    dragMeshRef.current = mesh;
    dragStartPosRef.current = mesh.position.clone();
    document.body.style.cursor = "grabbing";
    selectPart(name);
  };

  const handlePointerUp = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    document.body.style.cursor = "grab";
    if (!isDraggingRef.current || !dragMeshRef.current) return;

    const mesh = dragMeshRef.current;
    const name = mesh.name || mesh.parent?.name || "";
    isDraggingRef.current = false;
    dragMeshRef.current = null;

    if (!name) return;

    const tgtPos = targetPositions.current.get(name);
    const dist = tgtPos ? mesh.position.distanceTo(tgtPos) : Infinity;

    if (dist < SNAP_THRESHOLD) {
      // Snap! Attempt install
      const success = attemptInstallPart(name);
      if (!success) {
        // Wrong order — elastic snap back to tray
        const trayPos = trayPositions.current.get(name);
        if (trayPos) {
          gsap.to(mesh.position, {
            x: trayPos.x,
            y: trayPos.y,
            z: trayPos.z,
            duration: 0.45,
            ease: "elastic.out(1, 0.4)",
          });
        }
      }
    } else {
      // Not close enough — smooth return to tray
      const trayPos = trayPositions.current.get(name);
      if (trayPos) {
        gsap.to(mesh.position, {
          x: trayPos.x,
          y: trayPos.y,
          z: trayPos.z,
          duration: 0.35,
          ease: "power2.out",
        });
      }
    }
    setSnapTargetMesh(null);
  };

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    const mesh = e.object as THREE.Mesh;
    const name = mesh.name || mesh.parent?.name || "";
    if (name && !assembledParts.includes(name)) {
      document.body.style.cursor = isDraggingRef.current ? "grabbing" : "grab";
    }
  };

  const handlePointerOut = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    if (!isDraggingRef.current) document.body.style.cursor = "default";
  };

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    const mesh = e.object as THREE.Mesh;
    const name = mesh.name || mesh.parent?.name || "";
    if (name && !assembledParts.includes(name)) {
      selectPart(selectedPartMesh === name ? null : name);
    }
  };

  return (
    <>
      <primitive
        object={clonedScene}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        onClick={handleClick}
      />
      {/* Ghost target overlay group */}
      <primitive object={ghostGroupRef.current} />
    </>
  );
};
