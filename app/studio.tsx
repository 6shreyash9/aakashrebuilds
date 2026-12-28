"use client";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import * as T from "three";
import { useRef, useMemo, Suspense, useEffect } from "react";
import { thickness } from "@/lib/book";
import { landscape, vertex, paperTextures, lidHalf } from "./materials";
export function motion() {
  return {
    t: 0,
    end: 6,
    mobile: false,
    px: 0.5,
    py: 0.5,
    hitX: 0.5,
    hitY: 0.5,
    hitAt: -9999,
    entry: 0,
    loaded: false,
    angle: Math.PI,
    velocity: 0,
    wrap: 0,
    tilt: 0,
    dock: { x: 0, y: 0, w: 0, h: 0 },
    pageWidth: 0,
    paused: false,
  };
}
export type Motion = ReturnType<typeof motion>;
const PI = Math.PI,
  W = 148 / 210,
  D = thickness / 210;
const mix = T.MathUtils.lerp,
  clamp = (x: number) => Math.min(1, Math.max(0, x));
function smooth(x: number) {
  x = clamp(x);
  return x * x * (3 - 2 * x);
}
const ease = (x: number, a: number, b: number) => smooth((x - a) / (b - a));
const tau = 2 * PI;
function Studio({ s }: { s: Motion }) {
  const [front, back, spine, seal] = useLoader(T.TextureLoader, [
    "/front.webp",
    "/back.webp",
    "/spine.webp",
    "/seal.webp",
  ]);
  const art = useMemo(() => {
    for (const t of [front, back, spine]) {
      t.colorSpace = T.SRGBColorSpace;
      t.anisotropy = 6;
      t.center.set(0.5, 0.5);
      const ratio = t === spine ? D : W,
        source = t.image.width / t.image.height;
      t.repeat.set(Math.min(1, ratio / source), Math.min(1, source / ratio));
    }
    return paperTextures(front.image, seal.image);
  }, [front, back, spine, seal]);
  const model = useRef<T.Group>(null!),
    box = useRef<T.Group>(null!),
    book = useRef<T.Group>(null!);
  const top = useRef<T.Mesh>(null!),
    bottom = useRef<T.Mesh>(null!);
  const frontPanel = useRef<T.Mesh>(null!),
    backPanel = useRef<T.Mesh>(null!),
    hinge = useRef<T.Mesh>(null!),
    block = useRef<T.Mesh>(null!);
  const sun = useRef<T.DirectionalLight>(null!),
    rim = useRef<T.PointLight>(null!),
    leak = useRef<T.MeshBasicMaterial>(null!);
  const flecks = useRef<T.InstancedMesh>(null!),
    dummy = useMemo(() => new T.Object3D(), []);
  const geo = useMemo(() => [lidHalf(true), lidHalf(false)], []);
  const background = useRef<T.ShaderMaterial>(null!);
  const initial = useMemo(
    () => ({
      phase: { value: 0 },
      clock: { value: 0 },
      aspect: { value: 1 },
      flash: { value: 0 },
      impulse: { value: 10 },
      mobile: { value: 0 },
      cursor: { value: new T.Vector2(0.5, 0.5) },
      hit: { value: new T.Vector2(0.5, 0.5) },
    }),
    [],
  );
  const cursor = initial.cursor.value,
    aim = useMemo(() => new T.Vector2(), []);
  useEffect(() => {
    const pieces = flecks.current;
    for (let i = 0; i < 55; i++)
      pieces.setColorAt(
        i,
        new T.Color(
          i % 4 === 0 ? "#e4ccac" : i % 3 === 0 ? "#ff3a27" : "#a62117",
        ),
      );
    pieces.frustumCulled = false;
    s.loaded = true;
    return () => {
      s.loaded = false;
    };
  }, [s]);
  useFrame(({ clock, size }, delta) => {
    if (s.paused) return;
    const time = clock.elapsedTime,
      dt = Math.min(delta, 0.05);
    const u = background.current.uniforms;
    cursor.lerp(aim.set(s.px, s.py), 1 - Math.exp(-dt * 6));
    const x = cursor.x - 0.5,
      y = cursor.y - 0.5;
    const { t, end, mobile: m } = s,
      w = size.width,
      h = size.height;
    const opening = ease(t, 0.035, 0.86),
      spin = ease(t, 1.04, 1.93),
      flight = ease(t, 1.04, 1.99);
    const a = end + 2,
      close = end + 1,
      land = ease(t, close, a),
      exit = ease(t, a, a + 1);
    const light = Math.pow(Math.sin(PI * ease(t, 0.045, 0.63)), 2);
    u.cursor.value.copy(cursor);
    u.phase.value = t;
    u.clock.value = time;
    u.aspect.value = w / h;
    u.mobile.value = m ? 1 : 0;
    u.flash.value = light * 0.85;
    u.hit.value.set(s.hitX, s.hitY);
    u.impulse.value = (performance.now() - s.hitAt) / 1250;
    const pw = s.pageWidth || h * 0.56;
    const lift = 1 - s.entry;
    const floating = (1 - flight) * (1 - lift);
    const side = m ? 0 : w * 0.257;
    const heroH = Math.min(h * (m ? 0.385 : 0.65), w * (m ? 0.68 : 0.39));
    const warnH = Math.min(h * (m ? 0.278 : 0.64), w * (m ? 0.56 : 0.408));
    const startY = m ? h * 0.247 : 0;
    const warnY = m ? h * 0.303 : 0;
    const floatY = Math.sin(time * 1.28) * Math.min(9, h * 0.012);
    const facing = 0;
    const target = s.dock;
    s.angle += s.velocity * dt;
    s.velocity *= Math.exp(-5 * dt);
    const interactive = s.tilt * land;
    const offerH = Math.min(target.h, target.w / (W + s.wrap * (W + D)));
    const after = t >= close;
    const animated = model.current;
    animated.visible = t <= 2 || after;
    let height = mix(mix(heroH, warnH, opening), pw / W, flight);
    let posX = mix(side, facing, flight),
      posY = mix(mix(startY, warnY, opening), 0, flight);
    let rz =
      (0.16 - 0.31 * opening + 0.17 * x + Math.sin(time * 0.71) * 0.037) *
      floating;
    let ry = (0.4 - 0.12 * opening + x * 0.48) * floating + spin * tau;
    let rx =
      (-0.235 + 0.12 * opening - y * 0.48) * floating +
      0.24 * Math.sin(PI * spin);
    if (after) {
      height = mix(pw / W, offerH, land);
      posX = mix(-facing, target.x, land);
      posY = target.y * land;
      const from = m ? 0 : PI;
      const approach = m ? PI : 3 * PI;
      ry =
        mix(from, approach, land) +
        ease(land, 0.92, 1) * (s.angle - PI) +
        interactive * x * 0.4;
      rx = interactive * (-0.08 - y * 0.28);
      rz = Math.sin(land * PI) * -0.12 + interactive * (0.04 + 0.05 * x);
      height *= 1 - 0.08 * exit;
      posY += exit * h * 1.08;
      rz += exit * 0.49;
      ry += exit * 1.1;
    } else {
      height *= (1 + 0.27 * Math.sin(spin * PI)) * (1 + lift * 0.6);
      posY += floatY * floating + Math.sin(opening * PI) * heroH * 0.11;
      ry += lift * 1.04;
      rz -= lift * 0.31;
    }
    animated.position.set(posX, posY, 0);
    animated.rotation.set(rx, ry, rz, "ZXY");
    animated.scale.setScalar(height);
    // The tray drops behind the paperback before either torn half clears it.
    const drop = ease(t, 0.3, 0.83),
      tear = ease(t, 0.07, 0.65);
    box.current.visible = t < 0.84;
    box.current.position.set(
      -0.24 * drop,
      -2.95 * drop,
      -0.24 * ease(t, 0, 0.105) - 0.36 * drop,
    );
    box.current.rotation.x = drop * 0.84;
    box.current.scale.setScalar(1 - 0.52 * drop);
    for (const [i, part] of [top.current, bottom.current].entries()) {
      const k = i ? -1 : 1;
      part.visible = t < 0.65;
      part.position.set(
        k * 0.39 * tear,
        k * tear * (m ? 3.1 : 1.86),
        0.158 + tear * 0.78,
      );
      part.rotation.set(k * tear * 1.35, k * 0.38 * tear, k * 0.56 * tear);
    }
    leak.current.color.setRGB(
      light * 0.32 + 0.006,
      0.002 + light * 0.007,
      0.002 + light * 0.004,
    );
    book.current.visible = t > 0.077;
    book.current.position.z = after
      ? 0
      : ease(t, 0.15, 0.61) * 0.26 - ease(t, 0.88, 1.4) * 0.26;
    const f = s.wrap * land;
    // Unfold the two boards around the spine while preserving the common edges.
    const bend = f * PI;
    const sx = -W / 2 + (f * (W + D)) / 2;
    const yaw = -PI / 2 + (f * PI) / 2;
    const dx = D * Math.cos(yaw),
      dz = -D * Math.sin(yaw);
    const bx = sx - dx - (W / 2) * Math.cos(bend - PI),
      bz = D / 2 - dz + (W / 2) * Math.sin(bend - PI);
    frontPanel.current.position.set(sx + W / 2, 0, D / 2);
    backPanel.current.position.set(bx, 0, bz);
    backPanel.current.rotation.y = bend - PI;
    hinge.current.position.set(sx - dx / 2, 0, D / 2 - dz / 2);
    hinge.current.rotation.y = yaw;
    block.current.visible = f < 0.004;
    sun.current.position.set(-550 + x * 1600, 680 + y * 1350, 1100);
    rim.current.position.set(posX + height * 0.5, posY, 100);
    rim.current.intensity =
      (light * 1.6 + 0.19 * floating + interactive * 0.18) * height * height;
    // Foreground and distant fragments respond to pointer pressure and page-turn gusts.
    const gust = Math.sin(clamp((t - Math.floor(t) - 0.04) / 0.89) * PI);
    const open = t > 2 && t < close;
    const count = m ? 26 : 55;
    flecks.current.count = count;
    for (let i = 0; i < count; i++) {
      const z = (i * 0.381966) % 1;
      const drift = i * 25.1 + time * (0.18 + z * 0.16) + t * 1.3;
      let ax =
        ((i * 0.618034 + t * 0.022 + Math.cos(drift) * 0.047 + 1) % 1) - 0.5;
      let ay =
        ((i * 0.7448 + 1.3 + time * (0.009 + 0.016 * z) + t * 0.133) % 1) - 0.5;
      ax += 0.05 * (z - 0.5) * x + 0.078 * gust * Math.cos(3 * i);
      ay += 0.07 * (z - 0.5) * y + 0.07 * gust * Math.sin(3 * i);
      const diffX = ax - x,
        diffY = ay - y;
      const force = 0.5 * Math.exp(-(diffX * diffX + diffY * diffY) * 39);
      ax += force * diffX;
      ay += force * diffY;
      const atEdge = Math.max(Math.abs(ax), Math.abs(ay));
      const safe = open
        ? ease(atEdge, 0.36, 0.51)
        : m
          ? ease(atEdge, 0.23, 0.48)
          : mix(0.13, 1, ease(atEdge, 0.26, 0.48));
      const span =
        (0.013 + 0.08 * z * z) *
        Math.min(w, h) *
        safe *
        (0.19 + 1.81 * gust) *
        s.entry;
      dummy.position.set(ax * w, ay * h, (z - 0.66) * 1250);
      dummy.rotation.set(drift, i * 0.35 + drift * 0.35, drift + gust * 2.4);
      dummy.scale.set(span, span * (0.5 + 0.4 * Math.cos(i)), span);
      dummy.updateMatrix();
      flecks.current.setMatrixAt(i, dummy.matrix);
    }
    flecks.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <>
      <mesh frustumCulled={false} renderOrder={-100}>
        <planeGeometry args={[2, 2]} />
        <shaderMaterial
          ref={background}
          vertexShader={vertex}
          fragmentShader={landscape}
          uniforms={initial}
          depthTest={false}
          depthWrite={false}
        />
      </mesh>
      <ambientLight intensity={1.14} />
      <directionalLight
        ref={sun}
        intensity={2.05}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-1150}
        shadow-camera-right={1150}
        shadow-camera-top={900}
        shadow-camera-bottom={-900}
        shadow-camera-far={3500}
        shadow-bias={-0.0004}
        shadow-radius={7}
      />
      <pointLight ref={rim} color="#ff2b18" distance={1800} />
      <mesh receiveShadow position={[0, 0, -220]}>
        <planeGeometry args={[5000, 3500]} />
        <shadowMaterial transparent opacity={0.54} />
      </mesh>
      <group ref={model}>
        <group ref={box}>
          <mesh castShadow position={[0, 0, -0.05]}>
            <boxGeometry args={[0.75, 1.04, 0.215]} />
            <meshStandardMaterial color="#0d0c0c" roughness={1} />
          </mesh>
          <mesh position={[0, 0, 0.061]}>
            <boxGeometry args={[0.755, 1.045, 0.014]} />
            <meshStandardMaterial color="#9e2118" />
          </mesh>
          <mesh castShadow position={[0, 0, 0.104]}>
            <boxGeometry args={[0.758, 1.05, 0.078]} />
            <meshStandardMaterial color="#11100f" roughness={0.94} />
          </mesh>
          <mesh position={[0, 0, 0.145]}>
            <planeGeometry args={[0.754, 1.04]} />
            <meshBasicMaterial ref={leak} />
          </mesh>
        </group>
        {[top, bottom].map((ref, i) => (
          <mesh
            key={i}
            ref={ref}
            geometry={geo[i]}
            scale={[0.76, 1.05, 1]}
            castShadow
          >
            <meshStandardMaterial
              map={art.lid}
              roughness={0.86}
              metalness={0.25}
              side={T.DoubleSide}
            />
          </mesh>
        ))}
        <group ref={book}>
          <mesh ref={block} castShadow>
            <boxGeometry args={[W - 0.004, 0.992, D - 0.003]} />
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <meshStandardMaterial
                key={i}
                attach={"material-" + i}
                color={i === 0 ? "#fffaeb" : i < 4 ? "#e4d5ba" : "#111111"}
                map={i === 0 ? art.edges : null}
              />
            ))}
          </mesh>
          {[front, back, spine].map((_, i) => (
            <mesh key={i} ref={[frontPanel, backPanel, hinge][i]} castShadow>
              <planeGeometry args={[i === 2 ? D : W, 1]} />
              <meshStandardMaterial
                roughness={0.86}
                map={[front, back, spine][i]}
                side={T.DoubleSide}
              />
            </mesh>
          ))}
        </group>
      </group>
      <instancedMesh ref={flecks} args={[undefined, undefined, 55]}>
        <planeGeometry />
        <meshBasicMaterial
          side={T.DoubleSide}
          map={art.scrap}
          alphaTest={0.45}
        />
      </instancedMesh>
    </>
  );
}
export default function Scene({
  state,
  fallback,
}: {
  state: Motion;
  fallback: () => void;
}) {
  return (
    <Canvas
      orthographic
      flat
      camera={{ position: [0, 0, 2100], near: 0.1, far: 4800, zoom: 1 }}
      dpr={[1, 1.45]}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      }}
      shadows={{ type: T.PCFShadowMap }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener("webglcontextlost", fallback, {
          once: true,
        });
      }}
    >
      <Suspense fallback={null}>
        <Studio s={state} />
      </Suspense>
    </Canvas>
  );
}
