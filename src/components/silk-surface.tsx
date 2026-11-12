"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";

type SceneKind = "hero" | "gallery" | "spv";
const vertex = `
uniform float time;
uniform float motion;
varying vec3 vNormal;
varying vec3 vViewPosition;
varying vec2 vUv;
varying float vSurfaceHeight;
void main() {
  vUv = uv;
  vSurfaceHeight = position.z;
  vec3 p = position;
  float phaseX = p.x * 3.2 + time * .32;
  float phaseY = p.y * 2.7 - time * .19;
  p.z += sin(phaseX) * sin(phaseY) * .012 * motion;
  vec2 slope = vec2(
    3.2 * cos(phaseX) * sin(phaseY),
    2.7 * sin(phaseX) * cos(phaseY)
  ) * .012 * motion;
  vec3 deformedNormal = normalize(normal - vec3(slope * normal.z, 0.));
  vNormal = normalize(normalMatrix * deformedNormal);
  vec4 viewPosition = modelViewMatrix * vec4(p, 1.);
  vViewPosition = viewPosition.xyz;
  gl_Position = projectionMatrix * viewPosition;
}`;
const fragment = `
uniform float dark;
uniform float opacity;
uniform vec3 lightPosition;
uniform vec3 fillPosition;
varying vec3 vNormal;
varying vec3 vViewPosition;
varying vec2 vUv;
varying float vSurfaceHeight;
void main() {
  vec3 n = normalize(vNormal);
  vec3 toLight = lightPosition - vViewPosition;
  vec3 light = normalize(toLight);
  vec3 fill = normalize(fillPosition - vViewPosition);
  vec3 viewDirection = vec3(0., 0., 1.);
  vec3 halfDirection = normalize(light + viewDirection);
  float attenuation = 1. / (1. + dot(toLight, toLight) * .055);
  float lambert = max(0., dot(n, light));
  float reflection = max(0., dot(n, halfDirection));
  // The folds that touch the sculpture catch more light than the loose backdrop.
  float contact = smoothstep(-.55, .35, vSurfaceHeight);
  float diffuse = lambert * mix(.17, .28, contact);
  float gloss = (pow(reflection, 12.) * .42 + pow(reflection, 4.) * .07)
    * mix(.28, 1., contact);
  float grazing = max(0., 1. - abs(dot(n, viewDirection)));
  float edgeSheen = grazing * grazing * lambert * .10;
  float fillLight = max(0., dot(n, fill)) * .055 + max(0., n.z) * contact * .035;
  float value = min(.90, .006 + fillLight + (diffuse + gloss + edgeSheen) * attenuation);
  float fade = smoothstep(0., .19, vUv.x) * smoothstep(0., .19, 1. - vUv.x)
    * smoothstep(0., .2, vUv.y) * smoothstep(0., .18, 1. - vUv.y);
  gl_FragColor = vec4(mix(vec3(.98 - value * .78), vec3(value), dark), fade * opacity);
}`;
const cached = new Map<string, Promise<ArrayBuffer>>();
function loadGeometry(name: string) {
  let pending = cached.get(name);
  if (!pending) {
    pending = fetch(`/models/${name}.bin`).then((r) => {
      if (!r.ok) throw new Error(`Sculpture asset ${r.status}`);
      return r.arrayBuffer();
    });
    cached.set(name, pending);
  }
  return pending.then((buffer) => {
    const [count, indices] = new Uint32Array(buffer, 0, 2);
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute(
      "position",
      new THREE.BufferAttribute(new Float32Array(buffer, 8, count * 3), 3),
    );
    geometry.setAttribute(
      "normal",
      new THREE.BufferAttribute(
        new Float32Array(buffer, 8 + count * 12, count * 3),
        3,
      ),
    );
    if (name.startsWith("veil-")) {
      geometry.computeBoundingBox();
      const { min, max } = geometry.boundingBox!;
      const position = geometry.getAttribute("position");
      const uv = new Float32Array(count * 2);
      for (let i = 0; i < count; i++) {
        uv[i * 2] = (position.getX(i) - min.x) / (max.x - min.x);
        uv[i * 2 + 1] = (position.getY(i) - min.y) / (max.y - min.y);
      }
      geometry.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
    }
    const indexOffset = 8 + count * 24;
    const index =
      buffer.byteLength - indexOffset === indices * 2
        ? new Uint16Array(buffer, indexOffset, indices)
        : new Uint32Array(buffer, indexOffset, indices);
    geometry.setIndex(new THREE.BufferAttribute(index, 1));
    return geometry;
  });
}
/** Own veil geometry over the public-domain SMK/Scan the World scan. */
export function SilkSurface({ kind = "hero" }: { kind?: SceneKind }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let disposed = false,
      frame = 0,
      visible = false,
      previous = 0;
    let narrow = false;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = matchMedia(
      "(any-hover: hover) and (any-pointer: fine)",
    );
    const restingLight = new THREE.Vector3(-1.1, 2.6, 2.8);
    const targetLight = restingLight.clone();
    const smoothedLight = restingLight.clone();
    const lightWorld = restingLight.clone();
    const pointerScreen = new THREE.Vector2();
    let pointerPresent = false,
      pointerDirty = false;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      });
    } catch {
      canvas.dataset.unavailable = "true";
      return;
    }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-4, 4, 3, -3, 0.1, 40);
    camera.position.z = 12;
    camera.updateMatrixWorld();
    const uniforms = {
      time: { value: 0 },
      lightPosition: { value: new THREE.Vector3() },
      fillPosition: {
        value: new THREE.Vector3(-2.8, -0.8, 4.5).applyMatrix4(
          camera.matrixWorldInverse,
        ),
      },
      dark: { value: 1 },
      opacity: { value: 1 },
      motion: { value: reduced.matches ? 0 : 1 },
    };
    const material = new THREE.ShaderMaterial({
      vertexShader: vertex,
      fragmentShader: fragment,
      uniforms,
      side: THREE.DoubleSide,
      transparent: true,
      depthWrite: false,
    });
    const meshes: THREE.Mesh[] = [];
    let statue: THREE.Mesh | undefined;
    let statueLight: THREE.PointLight | undefined;
    let statueRequested = false;
    let requestStatue = () => {};
    const statueMaterial = new THREE.MeshStandardMaterial({
      color: 0xc2b9ad,
      roughness: 0.76,
      transparent: true,
      opacity: 0,
    });
    if (kind === "gallery") {
      scene.add(new THREE.AmbientLight(0xffffff, 0.7));
      statueLight = new THREE.PointLight(0xffead7, 38, 0, 2);
      scene.add(statueLight);
      const rim = new THREE.DirectionalLight(0xaaaaff, 2);
      rim.position.set(3, 2, -4);
      scene.add(rim);
      requestStatue = () => {
        if (statueRequested) return;
        statueRequested = true;
        loadGeometry("david-body")
          .then((geometry) => {
            if (disposed) {
              geometry.dispose();
              return;
            }
            geometry.translate(0, -2.9, 0);
            geometry.scale(1.4, 1.4, 1.4);
            statue = new THREE.Mesh(geometry, statueMaterial);
            scene.add(statue);
            schedule();
          })
          .catch(() => {});
      };
    }
    const parent = canvas.closest<HTMLElement>(
      kind === "gallery"
        ? ".gallery"
        : kind === "spv"
          ? ".spv-scroll"
          : ".hero",
    );
    function resize() {
      const { width, height } = canvas!.getBoundingClientRect();
      if (!width || !height) return;
      narrow = width < 650;
      renderer.setSize(width, height, false);
      const half = kind === "spv" ? 3.1 : kind === "gallery" ? 2.25 : 2.2;
      camera.left = (-half * width) / height;
      camera.right = (half * width) / height;
      camera.top = half;
      camera.bottom = -half;
      camera.updateProjectionMatrix();
      pointerDirty = true;
      schedule();
    }
    function schedule() {
      if (!disposed && !frame) frame = requestAnimationFrame(draw);
    }
    function draw(now: number) {
      frame = 0;
      if (!visible || document.hidden) return;
      if (!reduced.matches) schedule();
      if (!reduced.matches && now - previous < 33) return;
      const elapsed = previous
        ? Math.min((now - previous) / 1000, 0.1)
        : 1 / 30;
      previous = now;
      if (pointerDirty) {
        pointerDirty = false;
        targetLight.copy(restingLight);
        if (pointerPresent && finePointer.matches) {
          const rect = canvas!.getBoundingClientRect();
          if (rect.width && rect.height) {
            const x = (pointerScreen.x - rect.left) / rect.width;
            const y = (pointerScreen.y - rect.top) / rect.height;
            targetLight.set(
              THREE.MathUtils.clamp(x * 2 - 1, -1.5, 1.5) * camera.right,
              THREE.MathUtils.clamp(1 - y * 2, -1.5, 1.5) * camera.top + 0.2,
              restingLight.z,
            );
          }
        }
      }
      // Time-based damping keeps the response consistent at 30, 60 or 120 Hz.
      smoothedLight.lerp(
        targetLight,
        reduced.matches ? 1 : 1 - Math.exp(-elapsed / 0.16),
      );
      lightWorld.copy(smoothedLight);
      if (!reduced.matches) {
        const strength = pointerPresent ? 0.28 : 1;
        lightWorld.x +=
          Math.sin(((now / 1000) * Math.PI * 2) / 14) * 0.42 * strength;
        lightWorld.y +=
          Math.cos(((now / 1000) * Math.PI * 2) / 17) * 0.22 * strength;
        lightWorld.z +=
          Math.sin(((now / 1000) * Math.PI * 2) / 19) * 0.12 * strength;
      }
      uniforms.lightPosition.value
        .copy(lightWorld)
        .applyMatrix4(camera.matrixWorldInverse);
      statueLight?.position.copy(lightWorld);
      uniforms.time.value = now / 1000;
      uniforms.motion.value = reduced.matches ? 0 : 1;
      uniforms.dark.value =
        document.documentElement.dataset.theme === "dark" ? 1 : 0;
      const p = Number(
        parent?.style.getPropertyValue(
          kind === "gallery" ? "--gallery-progress" : "--spv-progress",
        ) || 0,
      );
      if (kind === "gallery") {
        const reveal = statue
          ? reduced.matches
            ? 1
            : THREE.MathUtils.clamp((p - 0.4) / 0.35, 0, 1)
          : 0;
        uniforms.opacity.value = 1 - reveal;
        statueMaterial.opacity = reveal;
        statueMaterial.depthWrite = reveal === 1;
        if (statue) {
          statue.visible = reveal > 0;
          statue.position.set(0, -1.05 + p * 0.4, -0.1);
          statue.scale.setScalar(1.25 - p * 0.25);
          statue.rotation.y = (p - 0.2) * 0.12;
        }
      }
      meshes.forEach((mesh, i) => {
        if (kind === "hero") {
          mesh.position.set(narrow ? 0.15 : 0.38, -0.06, 0);
          mesh.scale.setScalar(1.08);
          mesh.rotation.y = reduced.matches
            ? 0
            : Math.sin(now * 0.00008) * 0.035;
        }
        if (kind === "gallery") {
          mesh.visible = uniforms.opacity.value > 0;
          mesh.position.y = -1.05 + p * 0.4;
          mesh.scale.setScalar(1.25 - p * 0.25);
          mesh.rotation.y = (p - 0.2) * 0.12;
        }
        if (kind === "spv") {
          mesh.visible = !narrow || i === Number(parent?.dataset.step || 0);
          mesh.position.x = narrow ? 0 : (i - 1) * 3.1;
          mesh.position.y = 0.38;
          mesh.scale.setScalar(0.8);
          mesh.rotation.y = reduced.matches
            ? 0
            : Math.sin(now * 0.00007 + i) * 0.025;
        }
      });
      renderer.render(scene, camera);
    }
    const names =
      kind === "gallery"
        ? ["veil-body"]
        : kind === "spv"
          ? ["veil-head-left", "veil-head", "veil-head-right"]
          : ["veil-head-left"];
    Promise.all(names.map(loadGeometry))
      .then((geometries) => {
        if (disposed) {
          geometries.forEach((g) => g.dispose());
          return;
        }
        geometries.forEach((geometry, i) => {
          const mesh = new THREE.Mesh(geometry, material);
          if (kind === "spv") mesh.position.x = (i - 1) * 3.1;
          scene.add(mesh);
          meshes.push(mesh);
        });
        canvas.dataset.ready = "true";
        resize();
      })
      .catch(() => {
        canvas.dataset.unavailable = "true";
      });
    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries.some((e) => e.isIntersecting);
        if (visible) {
          requestStatue();
          schedule();
        }
      },
      { rootMargin: "150px" },
    );
    observer.observe(canvas);
    const sizes = new ResizeObserver(resize);
    sizes.observe(canvas);
    function pointer(event: PointerEvent) {
      if (event.pointerType === "touch" || !finePointer.matches) return;
      pointerScreen.set(event.clientX, event.clientY);
      pointerPresent = true;
      pointerDirty = true;
      schedule();
    }
    function resetPointer() {
      pointerPresent = false;
      pointerDirty = true;
      schedule();
    }
    function leave(event: PointerEvent) {
      if (!event.relatedTarget) resetPointer();
    }
    function scroll() {
      pointerDirty = true;
      schedule();
    }
    addEventListener("pointermove", pointer, { passive: true });
    addEventListener("pointerout", leave);
    addEventListener("pointercancel", resetPointer);
    addEventListener("blur", resetPointer);
    addEventListener("scroll", scroll, { passive: true });
    finePointer.addEventListener("change", resetPointer);
    const themes = new MutationObserver(schedule);
    themes.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    reduced.addEventListener("change", schedule);
    document.addEventListener("visibilitychange", schedule);
    resize();
    schedule();
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      sizes.disconnect();
      themes.disconnect();
      reduced.removeEventListener("change", schedule);
      document.removeEventListener("visibilitychange", schedule);
      removeEventListener("pointermove", pointer);
      removeEventListener("pointerout", leave);
      removeEventListener("pointercancel", resetPointer);
      removeEventListener("blur", resetPointer);
      removeEventListener("scroll", scroll);
      finePointer.removeEventListener("change", resetPointer);
      meshes.forEach((mesh) => mesh.geometry.dispose());
      material.dispose();
      statue?.geometry.dispose();
      statueMaterial.dispose();
      renderer.dispose();
    };
  }, [kind]);
  return (
    <canvas
      ref={canvasRef}
      className={`silk-surface silk-surface--${kind}`}
      aria-hidden="true"
    />
  );
}
