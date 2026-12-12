import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { AdaptiveDpr } from "@react-three/drei";
import * as T from "three";
const cursor = { x: 0, y: 0 };
window.addEventListener("pointermove", (e) => {
  cursor.x = (e.clientX / innerWidth) * 2 - 1;
  cursor.y = (e.clientY / innerHeight) * 2 - 1;
});
function Cloud() {
  const points = useRef(),
    light = useRef(),
    progress = useRef(0);
  const array = useMemo(() => new Float32Array(18000 * 3), []);
  useFrame(({ camera, clock, viewport }, dt) => {
    const damp = (a, b) => T.MathUtils.damp(a, b, 4, dt);
    const p = (progress.current = damp(
      progress.current,
      scrollY / (document.documentElement.scrollHeight - innerHeight) || 0,
    ));
    const time = clock.elapsedTime * 0.35,
      n = Math.floor(18000 - 9000 * Math.sin(p * Math.PI));
    camera.position.z = damp(camera.position.z, 5 + p * 1.2);
    const obj = points.current;
    obj.position.x = viewport.width * 0.215;
    obj.scale.setScalar(
      Math.min(viewport.width * 0.195, viewport.height * 0.296),
    );
    obj.rotation.x = damp(obj.rotation.x, 0.55 + cursor.y * 0.34 + p * 4);
    obj.rotation.y = damp(obj.rotation.y, cursor.x * 0.35 + p * 2);
    obj.rotation.z = 0.52 + 0.12 * Math.sin(time) + p * 6;
    light.current.intensity = 1 + 3 * p;
    obj.material.color.setHSL(0.02, 0.91, 0.4 + light.current.intensity * 0.04);
    obj.geometry.setDrawRange(0, n);
    for (let i = 0; i < n; i++) {
      const a = ((i % 360) * Math.PI) / 180 + time * 0.14,
        b = Math.floor(i / 360) * 0.126;
      const r =
        1.13 +
        0.19 * Math.cos(b + 3 * a + time) +
        0.075 * Math.sin(5 * a + time + cursor.x * 2);
      array[3 * i] = r * Math.cos(a);
      array[3 * i + 1] = r * Math.sin(a);
      array[3 * i + 2] =
        0.31 * Math.sin(b + 3 * a + time) + 0.21 * Math.cos(a * 3 + cursor.y);
    }
    obj.geometry.attributes.position.needsUpdate = true;
  });
  return (
    <>
      <AdaptiveDpr />
      <pointLight ref={light} color="#ff4925" />
      <points ref={points} frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[array, 3]} />
        </bufferGeometry>
        <pointsMaterial
          transparent
          opacity={0.73}
          size={0.011}
          depthWrite={false}
        />
      </points>
    </>
  );
}
export default function Stage() {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ fov: 45, position: [0, 0, 5] }}
      gl={{ antialias: false, alpha: true }}
    >
      <Cloud />
    </Canvas>
  );
}
