import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import EditorWindow from "@/components/home/scene/EditorWindow";
import FloatingShapes from "@/components/home/scene/FloatingShapes";
import SyncBeam from "@/components/home/scene/SyncBeam";

const LEFT_LINES = [
  { width: 1.0, y: 0.34, muted: false },
  { width: 0.68, y: 0.16, muted: true },
  { width: 1.22, y: -0.02, muted: false },
  { width: 0.82, y: -0.2, muted: true },
  { width: 0.52, y: -0.38, muted: true },
];

const RIGHT_LINES = [
  { width: 0.88, y: 0.34, muted: true },
  { width: 1.18, y: 0.16, muted: false },
  { width: 0.74, y: -0.02, muted: true },
  { width: 1.08, y: -0.2, muted: false },
  { width: 0.64, y: -0.38, muted: true },
];

const SceneRig = ({
  palette,
  isMobile = false,
  prefersReducedMotion = false,
  scrollProgress,
}) => {
  const groupRef = useRef(null);

  useFrame((state, delta) => {
    if (prefersReducedMotion || !groupRef.current) return;

    const dt = Math.min(delta, 0.05);
    const scroll = scrollProgress?.get?.() ?? 0;

    const pointerRotY = isMobile ? 0 : state.pointer.x * 0.22;
    const pointerRotX = isMobile ? 0 : -state.pointer.y * 0.14;

    const targetRotY = pointerRotY + scroll * 0.3;
    const targetRotX = pointerRotX - scroll * 0.12;
    const targetPosY = -scroll * 0.45;

    groupRef.current.rotation.y = THREE.MathUtils.damp(
      groupRef.current.rotation.y,
      targetRotY,
      5,
      dt
    );
    groupRef.current.rotation.x = THREE.MathUtils.damp(
      groupRef.current.rotation.x,
      targetRotX,
      5,
      dt
    );
    groupRef.current.position.y = THREE.MathUtils.damp(
      groupRef.current.position.y,
      targetPosY,
      5,
      dt
    );
  });

  return (
    <>
      <ambientLight intensity={0.9} />
      <directionalLight position={[4, 6, 5]} intensity={1.1} />
      <directionalLight position={[-4, -2, 3]} intensity={0.45} />

      <group ref={groupRef} scale={isMobile ? 0.75 : 1}>
        <EditorWindow
          position={[-1.35, 0.06, 0]}
          rotation={[0, 0.16, 0]}
          cursorColor={palette.userColors[0]}
          cursorLineIndex={2}
          cursorPhase={0}
          lines={LEFT_LINES}
          palette={palette}
          prefersReducedMotion={prefersReducedMotion}
        />

        <EditorWindow
          position={[1.35, -0.06, 0]}
          rotation={[0, -0.16, 0]}
          cursorColor={palette.userColors[1]}
          cursorLineIndex={3}
          cursorPhase={1.6}
          lines={RIGHT_LINES}
          palette={palette}
          prefersReducedMotion={prefersReducedMotion}
        />

        <SyncBeam
          palette={palette}
          prefersReducedMotion={prefersReducedMotion}
        />

        <FloatingShapes
          palette={palette}
          isMobile={isMobile}
          prefersReducedMotion={prefersReducedMotion}
        />
      </group>
    </>
  );
};

export default SceneRig;
