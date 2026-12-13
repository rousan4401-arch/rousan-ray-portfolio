import { Float, PerformanceMonitor } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import type { UniverseControls, UniverseQuality } from "./universe-controls";
import {
  createGlowSprite,
  createPlanetTexture,
  palette,
  seededRandom,
} from "./universe-textures";

const CAMERA_DISTANCE = 8;
const CAMERA_FOV = 40;
/** How far the camera drifts with the mouse, in world units. */
const CAMERA_SWAY_X = 0.9;
const CAMERA_SWAY_Y = 0.5;
const CAMERA_EASE = 2.5;
/** Planet spin when nobody is dragging, radians per second. */
const AUTO_SPIN = 0.09;
const SPIN_DAMPING = 2.2;
const MAX_SPIN = 6;
const MAX_TILT = 0.55;
const TILT_RETURN = 1.4;
const RING_INNER = 1.4;
const RING_OUTER = 2.15;

type SceneProps = {
  controls: UniverseControls;
  quality: UniverseQuality;
  /** False when the visitor prefers reduced motion: nothing moves on its own. */
  motion: boolean;
};

function CameraRig({ controls, motion }: Pick<SceneProps, "controls" | "motion">) {
  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const ease = 1 - Math.exp(-CAMERA_EASE * dt);
    const targetX = motion ? controls.pointerX * CAMERA_SWAY_X : 0;
    const targetY = motion ? controls.pointerY * CAMERA_SWAY_Y : 0;
    const camera = state.camera;
    camera.position.x += (targetX - camera.position.x) * ease;
    camera.position.y += (targetY - camera.position.y) * ease;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

function StarLayer({
  count,
  size,
  seed,
  sprite,
  motion,
}: {
  count: number;
  size: number;
  seed: number;
  sprite: THREE.Texture;
  motion: boolean;
}) {
  const ref = useRef<THREE.Points>(null);
  const { positions, colors } = useMemo(() => {
    const random = seededRandom(seed);
    const tints = [palette.starWhite, palette.starWhite, palette.cyan, palette.violet, "#8fb0ff"];
    const positionArray = new Float32Array(count * 3);
    const colorArray = new Float32Array(count * 3);
    const color = new THREE.Color();
    for (let i = 0; i < count; i += 1) {
      positionArray[i * 3] = (random() - 0.5) * 56;
      positionArray[i * 3 + 1] = (random() - 0.5) * 40;
      positionArray[i * 3 + 2] = -4 - random() * 30;
      color.set(tints[Math.floor(random() * tints.length)] ?? palette.starWhite);
      color.multiplyScalar(0.45 + random() * 0.55);
      colorArray[i * 3] = color.r;
      colorArray[i * 3 + 1] = color.g;
      colorArray[i * 3 + 2] = color.b;
    }
    return { positions: positionArray, colors: colorArray };
  }, [count, seed]);

  useFrame((_, delta) => {
    if (motion && ref.current) ref.current.rotation.z += Math.min(delta, 0.05) * 0.006;
  });

  return (
    <points ref={ref} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        map={sprite}
        size={size}
        sizeAttenuation
        vertexColors
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/** Glowing dust drifting around the planet, in planet-radius units. */
function Dust({ count, sprite, motion }: { count: number; sprite: THREE.Texture; motion: boolean }) {
  const ref = useRef<THREE.Points>(null);
  const { positions, colors } = useMemo(() => {
    const random = seededRandom(97);
    const positionArray = new Float32Array(count * 3);
    const colorArray = new Float32Array(count * 3);
    const color = new THREE.Color();
    for (let i = 0; i < count; i += 1) {
      const angle = random() * Math.PI * 2;
      const distance = 1.5 + random() * 2.6;
      positionArray[i * 3] = Math.cos(angle) * distance;
      positionArray[i * 3 + 1] = (random() - 0.5) * 1.6;
      positionArray[i * 3 + 2] = Math.sin(angle) * distance;
      color.set(random() > 0.5 ? palette.cyan : palette.violet);
      color.multiplyScalar(0.5 + random() * 0.5);
      colorArray[i * 3] = color.r;
      colorArray[i * 3 + 1] = color.g;
      colorArray[i * 3 + 2] = color.b;
    }
    return { positions: positionArray, colors: colorArray };
  }, [count]);

  useFrame((_, delta) => {
    if (motion && ref.current) ref.current.rotation.y += Math.min(delta, 0.05) * 0.05;
  });

  return (
    <points ref={ref} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        map={sprite}
        size={0.07}
        sizeAttenuation
        vertexColors
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function createAtmosphereMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      colorA: { value: new THREE.Color(palette.cyan) },
      colorB: { value: new THREE.Color(palette.violet) },
    },
    vertexShader: /* glsl */ `
      varying vec3 vNormal;
      void main() {
        vNormal = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 colorA;
      uniform vec3 colorB;
      varying vec3 vNormal;
      void main() {
        float rim = clamp(0.62 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 0.0, 1.0);
        float intensity = rim * rim * 1.6;
        vec3 color = mix(colorB, colorA, clamp(vNormal.y * 0.5 + 0.5 + vNormal.x * 0.3, 0.0, 1.0));
        gl_FragColor = vec4(color * intensity, intensity);
        #include <colorspace_fragment>
      }
    `,
    side: THREE.BackSide,
    blending: THREE.AdditiveBlending,
    transparent: true,
    depthWrite: false,
  });
}

function createRingMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      colorA: { value: new THREE.Color(palette.cyan) },
      colorB: { value: new THREE.Color(palette.violet) },
      inner: { value: RING_INNER },
      outer: { value: RING_OUTER },
    },
    vertexShader: /* glsl */ `
      varying vec2 vPlane;
      void main() {
        vPlane = position.xy;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 colorA;
      uniform vec3 colorB;
      uniform float inner;
      uniform float outer;
      varying vec2 vPlane;
      void main() {
        float t = clamp((length(vPlane) - inner) / (outer - inner), 0.0, 1.0);
        float edge = smoothstep(0.0, 0.08, t) * (1.0 - smoothstep(0.86, 1.0, t));
        float bands = 0.55 + 0.45 * sin(t * 44.0) * sin(t * 13.0 + 1.3);
        float gap = 1.0 - 0.85 * smoothstep(0.5, 0.54, t) * (1.0 - smoothstep(0.6, 0.64, t));
        vec3 color = mix(colorA, colorB, t);
        gl_FragColor = vec4(color, edge * bands * gap * 0.5);
        #include <colorspace_fragment>
      }
    `,
    side: THREE.DoubleSide,
    transparent: true,
    depthWrite: false,
  });
}

function Planet({ controls, quality, motion, sprite }: SceneProps & { sprite: THREE.Texture }) {
  const size = useThree((state) => state.size);
  const spinRef = useRef<THREE.Group>(null);
  const tiltRef = useRef<THREE.Group>(null);
  const moonRef = useRef<THREE.Group>(null);
  const spinVelocity = useRef(motion ? AUTO_SPIN : 0);
  const tilt = useRef(0);

  const surface = useMemo(() => createPlanetTexture(quality === "high" ? 1024 : 512), [quality]);
  const atmosphere = useMemo(createAtmosphereMaterial, []);
  const ring = useMemo(createRingMaterial, []);
  useEffect(() => () => surface.dispose(), [surface]);
  useEffect(
    () => () => {
      atmosphere.dispose();
      ring.dispose();
    },
    [atmosphere, ring],
  );

  // Size the planet from the visible area so it stays central on any screen.
  const visibleHeight = 2 * CAMERA_DISTANCE * Math.tan(THREE.MathUtils.degToRad(CAMERA_FOV / 2));
  const visibleWidth = visibleHeight * (size.width / Math.max(size.height, 1));
  const radius = Math.min(visibleHeight * 0.27, visibleWidth * 0.34);
  const segments = quality === "high" ? 64 : 40;

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const spin = spinRef.current;
    const tiltGroup = tiltRef.current;
    if (!spin || !tiltGroup) return;

    const dragX = controls.dragX;
    const dragY = controls.dragY;
    controls.dragX = 0;
    controls.dragY = 0;

    if (controls.dragging) {
      spin.rotation.y += dragX;
      tilt.current = THREE.MathUtils.clamp(tilt.current + dragY, -MAX_TILT, MAX_TILT);
      spinVelocity.current = THREE.MathUtils.clamp(dragX / dt, -MAX_SPIN, MAX_SPIN);
    } else {
      const rest = motion ? AUTO_SPIN : 0;
      spinVelocity.current = rest + (spinVelocity.current - rest) * Math.exp(-SPIN_DAMPING * dt);
      spin.rotation.y += spinVelocity.current * dt;
      tilt.current *= Math.exp(-TILT_RETURN * dt);
    }
    tiltGroup.rotation.x = 0.38 + tilt.current;
    if (motion && moonRef.current) moonRef.current.rotation.y += dt * 0.22;
  });

  return (
    <group scale={radius}>
      <Float
        speed={motion ? 1.3 : 0}
        rotationIntensity={0.12}
        floatIntensity={0.6}
        floatingRange={[-0.07, 0.07]}
      >
        <group ref={tiltRef} rotation={[0.38, 0, -0.3]}>
          <group ref={spinRef}>
            <mesh>
              <sphereGeometry args={[1, segments, segments]} />
              <meshStandardMaterial
                map={surface}
                roughness={0.82}
                metalness={0.08}
                emissive={palette.navy}
                emissiveIntensity={0.35}
              />
            </mesh>
          </group>
          <mesh scale={1.16} material={atmosphere}>
            <sphereGeometry args={[1, 40, 40]} />
          </mesh>
          <mesh rotation-x={Math.PI / 2} material={ring}>
            <ringGeometry args={[RING_INNER, RING_OUTER, quality === "high" ? 128 : 72, 1]} />
          </mesh>
          <group ref={moonRef} rotation={[0, 0.9, 0]}>
            <mesh position={[2.7, 0.12, 0]}>
              <sphereGeometry args={[0.11, 20, 20]} />
              <meshStandardMaterial color={palette.moon} roughness={1} />
            </mesh>
          </group>
          <Dust count={quality === "high" ? 160 : 80} sprite={sprite} motion={motion} />
        </group>
      </Float>
    </group>
  );
}

/** Reports once the first real frames have been drawn. */
function ReadySignal({ onReady }: { onReady: () => void }) {
  const frames = useRef(0);
  useFrame(() => {
    frames.current += 1;
    if (frames.current === 2) onReady();
  });
  return null;
}

export default function UniverseScene({
  controls,
  quality,
  motion,
  active,
  onReady,
  onContextLost,
}: SceneProps & {
  /** False while the hero is scrolled out of view: rendering stops. */
  active: boolean;
  onReady: () => void;
  onContextLost: () => void;
}) {
  const maxDpr = quality === "high" ? 1.75 : 1.5;
  const [dpr, setDpr] = useState(maxDpr);
  const sprite = useMemo(createGlowSprite, []);
  useEffect(() => () => sprite.dispose(), [sprite]);

  return (
    <Canvas
      camera={{ position: [0, 0, CAMERA_DISTANCE], fov: CAMERA_FOV, near: 0.1, far: 80 }}
      dpr={dpr}
      frameloop={active ? "always" : "never"}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener("webglcontextlost", onContextLost, { once: true });
      }}
    >
      <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(maxDpr)} flipflops={2} />
      <ambientLight color="#3a4a8c" intensity={0.5} />
      <directionalLight color={palette.keyLight} intensity={2.6} position={[5, 3.5, 6]} />
      <pointLight color={palette.violet} intensity={60} position={[-6, -2.5, 2]} />
      <CameraRig controls={controls} motion={motion} />
      <StarLayer
        count={quality === "high" ? 900 : 420}
        size={0.13}
        seed={11}
        sprite={sprite}
        motion={motion}
      />
      <StarLayer
        count={quality === "high" ? 90 : 45}
        size={0.32}
        seed={23}
        sprite={sprite}
        motion={motion}
      />
      <Planet controls={controls} quality={quality} motion={motion} sprite={sprite} />
      <ReadySignal onReady={onReady} />
    </Canvas>
  );
}
