import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

const PACKETS = [
  { offset: 0, speed: 1.5, colorIndex: 0, staticX: -0.45 },
  { offset: Math.PI, speed: 1.5, colorIndex: 1, staticX: 0.45 },
  { offset: Math.PI / 2, speed: 1.15, colorIndex: 0, staticX: 0 },
];

const SyncBeam = ({ palette, prefersReducedMotion = false }) => {
  const packetRefs = useRef([]);

  useFrame(({ clock }) => {
    if (prefersReducedMotion) return;

    const elapsed = clock.elapsedTime;
    PACKETS.forEach((packet, index) => {
      const mesh = packetRefs.current[index];
      if (!mesh) return;
      mesh.position.x = Math.sin(elapsed * packet.speed + packet.offset) * 0.88;
    });
  });

  return (
    <group position={[0, 0, -0.04]}>
      {/* Connecting solid beam */}
      <mesh>
        <boxGeometry args={[2.1, 0.03, 0.03]} />
        <meshStandardMaterial
          color={palette.border}
          flatShading
          roughness={0.6}
          metalness={0}
        />
      </mesh>

      {/* Travelling sync packet cubes */}
      {PACKETS.map((packet, index) => (
        <mesh
          key={index}
          ref={(el) => {
            packetRefs.current[index] = el;
          }}
          position={[packet.staticX, 0, 0]}
        >
          <boxGeometry args={[0.1, 0.1, 0.1]} />
          <meshStandardMaterial
            color={palette.userColors[packet.colorIndex]}
            flatShading
            roughness={0.6}
            metalness={0}
          />
        </mesh>
      ))}
    </group>
  );
};

export default SyncBeam;
