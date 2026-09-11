import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, MeshTransmissionMaterial } from "@react-three/drei";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

type AccentVariant = "hero" | "stats" | "team";

const layouts: Record<AccentVariant, [number, number, number][]> = {
  hero: [
    [2.7, 1.25, 0],
    [4.15, -1.55, -0.9],
    [-3.9, -2.15, -1.5],
  ],
  stats: [
    [-4.25, 1.5, -1.1],
    [4.35, -1.5, -1.4],
  ],
  team: [
    [-4.35, 1.55, -1.25],
    [4.2, -1.35, -1.1],
  ],
};

function GlassShape({ index, position }: { index: number; position: [number, number, number] }) {
  const mesh = useRef<THREE.Mesh>(null);

  useFrame(({ clock }, rawDelta) => {
    const object = mesh.current;
    if (!object) return;
    const delta = Math.min(rawDelta, 0.05);
    const direction = index % 2 === 0 ? 1 : -1;
    object.rotation.x += delta * (0.18 + index * 0.035) * direction;
    object.rotation.y += delta * (0.26 + index * 0.04);
    object.position.y = position[1] + Math.sin(clock.elapsedTime * 0.55 + index * 1.8) * 0.18;
  });

  return (
    <mesh ref={mesh} position={position} scale={index === 0 ? 1.12 : 0.82}>
      {index % 3 === 0 ? (
        <icosahedronGeometry args={[1, 1]} />
      ) : index % 3 === 1 ? (
        <torusKnotGeometry args={[0.68, 0.24, 80, 12]} />
      ) : (
        <octahedronGeometry args={[0.95, 0]} />
      )}
      <MeshTransmissionMaterial
        color="#6C63E0"
        transmission={0.86}
        thickness={0.72}
        roughness={0.16}
        metalness={0.08}
        chromaticAberration={0.06}
        anisotropicBlur={0.12}
        distortion={0.16}
        distortionScale={0.2}
        temporalDistortion={0.08}
        samples={4}
      />
    </mesh>
  );
}

function AccentScene({ variant, compact }: { variant: AccentVariant; compact: boolean }) {
  const group = useRef<THREE.Group>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const scroll = useRef(0);
  const reducedMotion = useRef(false);

  useEffect(() => {
    reducedMotion.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onPointer = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth - 0.5) * 2;
      pointer.current.y = (event.clientY / window.innerHeight - 0.5) * 2;
    };
    const onScroll = () => {
      scroll.current = window.scrollY / Math.max(window.innerHeight, 1);
    };
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useFrame((_, rawDelta) => {
    const object = group.current;
    if (!object || reducedMotion.current) return;
    const delta = Math.min(rawDelta, 0.05);
    const blend = 1 - Math.exp(-3.5 * delta);
    object.rotation.y = THREE.MathUtils.lerp(object.rotation.y, pointer.current.x * 0.14, blend);
    object.rotation.x = THREE.MathUtils.lerp(object.rotation.x, -pointer.current.y * 0.09, blend);
    object.position.y = THREE.MathUtils.lerp(object.position.y, -scroll.current * 0.16, blend);
  });

  const shapes = compact ? layouts[variant].slice(0, 2) : layouts[variant];

  return (
    <>
      <ambientLight intensity={0.72} color="#b9b5ff" />
      <directionalLight position={[4, 6, 5]} intensity={4.2} color="#ffffff" />
      <pointLight position={[-4, -1, 4]} intensity={20} color="#4B2FD1" distance={11} />
      <group ref={group} scale={compact ? 0.68 : 1}>
        {shapes.map((position, index) => (
          <GlassShape
            key={`${variant}-${index}`}
            index={index}
            position={
              compact
                ? [
                    position[0] + (variant === "hero" ? 1.35 : Math.sign(position[0]) * -1.35),
                    position[1],
                    position[2],
                  ]
                : position
            }
          />
        ))}
      </group>
      <Environment resolution={64}>
        <Lightformer intensity={3} position={[0, 5, 2]} scale={[8, 8, 1]} />
        <Lightformer
          intensity={2}
          color="#6C63E0"
          position={[-5, 1, 0]}
          rotation-y={Math.PI / 2}
          scale={[12, 2, 1]}
        />
      </Environment>
    </>
  );
}

function canRenderWebGL() {
  const canvas = document.createElement("canvas");
  return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
}

export function FloatingThreeAccents({
  variant,
  className = "",
}: {
  variant: AccentVariant;
  className?: string;
}) {
  const [ready, setReady] = useState(false);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    setReady(canRenderWebGL());
    const media = window.matchMedia("(max-width: 767px)");
    const sync = () => setCompact(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  if (!ready) return null;

  return (
    <div
      aria-hidden
      data-three-accent={variant}
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <Canvas
        dpr={compact ? 1 : [1, 1.5]}
        camera={{ position: [0, 0, 8.5], fov: 45 }}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
        style={{ background: "transparent" }}
      >
        <AccentScene variant={variant} compact={compact} />
      </Canvas>
    </div>
  );
}