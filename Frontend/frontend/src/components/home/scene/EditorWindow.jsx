import { useRef } from "react";
import { RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";

const DEFAULT_LINES = [
  { width: 1.05, y: 0.34, muted: false },
  { width: 0.72, y: 0.16, muted: true },
  { width: 1.25, y: -0.02, muted: false },
  { width: 0.9, y: -0.2, muted: true },
  { width: 0.58, y: -0.38, muted: true },
];

const EditorWindow = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  cursorColor,
  cursorLineIndex = 2,
  cursorPhase = 0,
  lines = DEFAULT_LINES,
  palette,
  prefersReducedMotion = false,
}) => {
  const cursorRef = useRef(null);

  useFrame(({ clock }) => {
    if (prefersReducedMotion || !cursorRef.current) return;
    cursorRef.current.visible =
      Math.sin(clock.elapsedTime * 4.5 + cursorPhase) > -0.15;
  });

  const panelWidth = 1.95;
  const panelHeight = 1.55;
  const cursorLine = lines[cursorLineIndex] || lines[0];
  const cursorX = -0.72 + cursorLine.width + 0.08;

  return (
    <group position={position} rotation={rotation}>
      {/* Thin hairline border frame */}
      <RoundedBox
        args={[panelWidth + 0.05, panelHeight + 0.05, 0.07]}
        radius={0.1}
        smoothness={4}
        position={[0, 0, -0.02]}
      >
        <meshStandardMaterial
          color={palette.border}
          flatShading
          roughness={0.6}
          metalness={0}
        />
      </RoundedBox>

      {/* Main editor window body */}
      <RoundedBox
        args={[panelWidth, panelHeight, 0.08]}
        radius={0.09}
        smoothness={4}
      >
        <meshStandardMaterial
          color={palette.surfaceRaised}
          flatShading
          roughness={0.6}
          metalness={0}
        />
      </RoundedBox>

      {/* Top header divider */}
      <mesh position={[0, 0.54, 0.045]}>
        <boxGeometry args={[panelWidth - 0.16, 0.015, 0.01]} />
        <meshStandardMaterial
          color={palette.border}
          flatShading
          roughness={0.6}
          metalness={0}
        />
      </mesh>

      {/* Window indicator dots */}
      <mesh position={[-0.76, 0.64, 0.048]}>
        <boxGeometry args={[0.06, 0.06, 0.015]} />
        <meshStandardMaterial
          color={palette.border}
          flatShading
          roughness={0.6}
          metalness={0}
        />
      </mesh>
      <mesh position={[-0.65, 0.64, 0.048]}>
        <boxGeometry args={[0.06, 0.06, 0.015]} />
        <meshStandardMaterial
          color={palette.border}
          flatShading
          roughness={0.6}
          metalness={0}
        />
      </mesh>

      {/* Active user badge dot */}
      <mesh position={[0.74, 0.64, 0.05]}>
        <boxGeometry args={[0.09, 0.09, 0.02]} />
        <meshStandardMaterial
          color={cursorColor}
          flatShading
          roughness={0.6}
          metalness={0}
        />
      </mesh>

      {/* Code line blocks */}
      {lines.map((line, index) => (
        <mesh
          key={index}
          position={[-0.74 + line.width / 2, line.y, 0.05]}
        >
          <boxGeometry args={[line.width, 0.065, 0.02]} />
          <meshStandardMaterial
            color={line.muted ? palette.border : palette.textMuted}
            flatShading
            roughness={0.6}
            metalness={0}
          />
        </mesh>
      ))}

      {/* Blinking cursor block */}
      <mesh
        ref={cursorRef}
        position={[cursorX, cursorLine.y, 0.06]}
      >
        <boxGeometry args={[0.055, 0.12, 0.03]} />
        <meshStandardMaterial
          color={cursorColor}
          flatShading
          roughness={0.6}
          metalness={0}
        />
      </mesh>
    </group>
  );
};

export default EditorWindow;
