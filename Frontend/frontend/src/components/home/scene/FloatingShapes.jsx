import { Float } from "@react-three/drei";

const BracketGlyph = ({ color, scale = 1, flip = false }) => (
  <group scale={scale} rotation={[0, 0, flip ? Math.PI : 0]}>
    <mesh position={[0, 0.08, 0]} rotation={[0, 0, 0.65]}>
      <boxGeometry args={[0.24, 0.055, 0.055]} />
      <meshStandardMaterial
        color={color}
        flatShading
        roughness={0.6}
        metalness={0}
      />
    </mesh>
    <mesh position={[0, -0.08, 0]} rotation={[0, 0, -0.65]}>
      <boxGeometry args={[0.24, 0.055, 0.055]} />
      <meshStandardMaterial
        color={color}
        flatShading
        roughness={0.6}
        metalness={0}
      />
    </mesh>
  </group>
);

const SHAPE_CONFIGS = [
  { id: "oct", kind: "octahedron", pos: [-2.45, 1.15, -0.35], colorIdx: 0, scale: 0.24, mobile: true },
  { id: "torus", kind: "torus", pos: [2.4, 1.05, -0.4], colorIdx: 1, scale: 0.22, mobile: true },
  { id: "ico", kind: "icosahedron", pos: [0.05, 1.35, -0.55], colorIdx: 4, scale: 0.22, mobile: false },
  { id: "cube-1", kind: "box", pos: [-2.25, -1.05, 0.25], colorIdx: 2, scale: 0.22, mobile: true },
  { id: "cube-2", kind: "box", pos: [2.35, -1.1, 0.2], colorIdx: 5, scale: 0.2, mobile: false },
  { id: "bracket-l", kind: "bracket-l", pos: [-0.9, -1.25, 0.3], colorIdx: 0, scale: 0.9, mobile: true },
  { id: "bracket-r", kind: "bracket-r", pos: [0.95, 1.2, 0.2], colorIdx: 1, scale: 0.85, mobile: false },
  { id: "oct-2", kind: "octahedron", pos: [0.0, -1.3, -0.45], colorIdx: 3, scale: 0.18, mobile: false },
];

const ShapeMesh = ({ kind, color, scale }) => {
  if (kind === "bracket-l") return <BracketGlyph color={color} scale={scale} />;
  if (kind === "bracket-r") {
    return <BracketGlyph color={color} scale={scale} flip />;
  }

  return (
    <mesh scale={scale} rotation={[0.4, 0.6, 0.2]}>
      {kind === "octahedron" && <octahedronGeometry args={[1, 0]} />}
      {kind === "torus" && <torusGeometry args={[0.85, 0.28, 8, 16]} />}
      {kind === "icosahedron" && <icosahedronGeometry args={[1, 0]} />}
      {kind === "box" && <boxGeometry args={[1, 1, 1]} />}
      <meshStandardMaterial
        color={color}
        flatShading
        roughness={0.6}
        metalness={0}
      />
    </mesh>
  );
};

const FloatingShapes = ({
  palette,
  isMobile = false,
  prefersReducedMotion = false,
}) => {
  const visibleShapes = isMobile
    ? SHAPE_CONFIGS.filter((item) => item.mobile)
    : SHAPE_CONFIGS;

  return (
    <group>
      {visibleShapes.map((shape, index) => {
        const color = palette.userColors[shape.colorIdx];
        const content = (
          <group position={shape.pos}>
            <ShapeMesh kind={shape.kind} color={color} scale={shape.scale} />
          </group>
        );

        if (prefersReducedMotion) {
          return <group key={shape.id}>{content}</group>;
        }

        return (
          <Float
            key={shape.id}
            speed={1.2 + (index % 3) * 0.25}
            rotationIntensity={0.4}
            floatIntensity={0.35}
          >
            {content}
          </Float>
        );
      })}
    </group>
  );
};

export default FloatingShapes;
