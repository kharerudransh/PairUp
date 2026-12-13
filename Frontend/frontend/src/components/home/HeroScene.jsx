import { Component, useEffect, useMemo, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import SceneFallback from "@/components/home/SceneFallback";
import SceneRig from "@/components/home/scene/SceneRig";
import { useIsMobile } from "@/hooks/useIsMobile";
import { getSceneThemePalette } from "@/utils/getThemeColors";

const isWebGLSupported = () => {
  if (typeof document === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      canvas.getContext("webgl2") || canvas.getContext("webgl")
    );
  } catch {
    return false;
  }
};

class SceneErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

const HeroScene = () => {
  const containerRef = useRef(null);
  const isMobile = useIsMobile();
  const prefersReducedMotion = Boolean(useReducedMotion());

  const [webglReady] = useState(() => isWebGLSupported());
  const [isVisible, setIsVisible] = useState(true);
  const palette = useMemo(() => getSceneThemePalette(), []);

  useEffect(() => {
    const target = containerRef.current;
    if (!target || typeof IntersectionObserver === "undefined") {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80px", "end start"],
  });
  const canvasOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0]);

  if (!webglReady) {
    return <SceneFallback />;
  }

  const frameloop = prefersReducedMotion
    ? "demand"
    : isVisible
      ? "always"
      : "never";

  return (
    <SceneErrorBoundary fallback={<SceneFallback />}>
      <motion.div
        ref={containerRef}
        style={{ opacity: prefersReducedMotion ? 1 : canvasOpacity }}
        className="h-[340px] w-full sm:h-[400px]"
        aria-label="Interactive 3D pair programming workspace"
      >
        <Canvas
          dpr={[1, 1.75]}
          frameloop={frameloop}
          camera={{ position: [0, 0, 5.8], fov: 42 }}
          gl={{
            alpha: true,
            antialias: true,
            powerPreference: "high-performance",
          }}
          onCreated={({ gl }) => {
            gl.setClearColor(0x000000, 0);
          }}
        >
          <SceneRig
            palette={palette}
            isMobile={isMobile}
            prefersReducedMotion={prefersReducedMotion}
            scrollProgress={scrollYProgress}
          />
        </Canvas>
      </motion.div>
    </SceneErrorBoundary>
  );
};

export default HeroScene;
