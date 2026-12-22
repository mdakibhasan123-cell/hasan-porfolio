import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { usePrefersReducedMotion } from "@/src/lib/motion";

const HERO_IMAGE_SRC = "/assets/aistudio/hero-akib_0226fca0.webp";
const TRAIL_COUNT = 10;

// Exact UV positions of key microphone heads inside the 1084x1451 portrait
const MIC_NODES = [
  { id: "boom-left", u: 0.352, v: 0.184, delay: "0s" },
  { id: "boom-right", u: 0.658, v: 0.184, delay: "1.1s" },
  { id: "interview-right", u: 0.695, v: 0.432, delay: "2.2s" },
] as const;

interface CoverMetrics {
  scaleX: number;
  scaleY: number;
  focalX: number;
  focalY: number;
  parallaxMax: number;
}

/**
 * Computes responsive "background-size: cover" UV transform shared identically
 * between the WebGL shader and the overlaid microphone pulse anchors.
 */
function getCoverMetrics(
  viewW: number,
  viewH: number,
  imgW: number,
  imgH: number,
): CoverMetrics {
  const viewAspect = viewW / Math.max(viewH, 1);
  const imgAspect = imgW / Math.max(imgH, 1);

  let scaleX = 1;
  let scaleY = 1;
  if (viewAspect > imgAspect) {
    // Landscape: width matches viewport, vertical cropped around focalY
    scaleY = imgAspect / viewAspect;
  } else {
    // Portrait: height matches viewport, horizontal cropped around focalX
    scaleX = viewAspect / imgAspect;
  }

  // Adaptive focal points: keep full face + top boom mics framed on every screen
  const isDesktop = viewW >= 1024;
  const isTablet = viewW >= 768 && viewW < 1024;
  const focalX = 0.5;
  const focalY = isDesktop ? 0.23 : isTablet ? 0.275 : 0.29;
  const parallaxMax = isDesktop ? 0.011 : isTablet ? 0.005 : 0.003;

  return { scaleX, scaleY, focalX, focalY, parallaxMax };
}

function imageUvToScreen(
  u: number,
  v: number,
  metrics: CoverMetrics,
  parallaxX = 0,
  parallaxY = 0,
): { leftPct: number; topPct: number } {
  const ox = (1 - metrics.scaleX) * metrics.focalX + parallaxX * metrics.scaleX;
  const oy = (1 - metrics.scaleY) * metrics.focalY + parallaxY * metrics.scaleY;
  const sx = (u - ox) / metrics.scaleX;
  const sy = (v - oy) / metrics.scaleY;
  return { leftPct: sx * 100, topPct: sy * 100 };
}

const VERTEX_SHADER = `
  attribute vec2 aPosition;
  varying vec2 vUv;
  void main() {
    vUv = vec2(aPosition.x * 0.5 + 0.5, 0.5 - aPosition.y * 0.5);
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;

  varying vec2 vUv;

  uniform sampler2D uTexture;
  uniform vec2 uResolution;
  uniform vec2 uCoverScale;
  uniform vec2 uFocal;
  uniform vec2 uParallax;
  uniform vec2 uPointer;
  uniform float uPointerActive;
  uniform float uTime;
  uniform float uIsMobile;
  uniform vec2 uTrail[${TRAIL_COUNT}];
  uniform float uTrailEnergy[${TRAIL_COUNT}];

  // Smooth organic noise for liquid mask & photographic film grain
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
    for (int i = 0; i < 3; i++) {
      v += a * noise(p);
      p = rot * p * 2.02;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    float aspect = uResolution.x / max(uResolution.y, 1.0);

    // Subtle organic liquid trail mask across pointer history
    float trailMask = 0.0;
    vec2 displace = vec2(0.0);
    float warp = fbm(vUv * vec2(4.2 * aspect, 4.2) + vec2(uTime * 0.14, -uTime * 0.11));

    for (int i = 0; i < ${TRAIL_COUNT}; i++) {
      float energy = uTrailEnergy[i];
      if (energy <= 0.004) continue;
      vec2 delta = (vUv - uTrail[i]) * vec2(aspect, 1.0);
      float dist = length(delta);
      float radius = (uIsMobile > 0.5 ? 0.19 : 0.155) + (1.0 - float(i) / float(${TRAIL_COUNT})) * 0.075;
      float organicDist = dist + (warp - 0.5) * 0.075;
      float blob = smoothstep(radius, radius * 0.18, organicDist) * energy;
      trailMask = max(trailMask, blob);
      displace += normalize(delta + vec2(0.0001)) * (blob * (1.0 - blob) * 0.011);
    }

    // Clamp displacement tightly so facial geometry never distorts
    vec2 clampedDisplace = clamp(displace, vec2(-0.008), vec2(0.008));

    // Shared exact cover UV mapping + subtle inertia parallax
    vec2 offset = (vec2(1.0) - uCoverScale) * uFocal + uParallax * uCoverScale;
    vec2 imgUv = vUv * uCoverScale + offset + clampedDisplace * uCoverScale;
    imgUv = clamp(imgUv, vec2(0.001), vec2(0.999));

    vec3 raw = texture2D(uTexture, imgUv).rgb;
    float lum = dot(raw, vec3(0.299, 0.587, 0.114));

    // --- BASE LAYER: Editorial Darkroom Monochrome ---
    // Softly calm stark white studio highlights into atmospheric charcoal/silver
    // while keeping Akib's face, eyes, shirt collar, and microphones crisp & luminous.
    float midMask = 1.0 - smoothstep(0.68, 0.99, lum);
    float faceProtect = smoothstep(0.42, 0.08, length((imgUv - vec2(0.50, 0.31)) * vec2(1.15, 0.95)));
    float shadowCurve = pow(max(lum, 0.0), 1.18);
    float tone = mix(shadowCurve * 0.72, shadowCurve * 0.93, max(midMask * 0.65, faceProtect * 0.95));
    // Subtle dark charcoal floor + gentle cool-obsidian tint
    vec3 mono = mix(vec3(0.068, 0.068, 0.076), vec3(0.84, 0.825, 0.80), clamp(tone, 0.0, 1.0));

    // --- REVEAL LAYER: Warm Cinematic Grading of Exact Same Photograph ---
    float warmCurve = pow(max(lum, 0.0), 1.08);
    vec3 warm = mix(vec3(0.11, 0.055, 0.068), vec3(0.95, 0.88, 0.78), clamp(warmCurve * 1.02, 0.0, 1.0));
    warm += vec3(0.045, 0.016, -0.012) * smoothstep(0.15, 0.85, warmCurve);

    // Organic liquid meniscus rim highlight where base & reveal meet
    float meniscus = smoothstep(0.08, 0.42, trailMask) * (1.0 - smoothstep(0.42, 0.82, trailMask));
    vec3 color = mix(mono, warm, smoothstep(0.05, 0.88, trailMask));
    color += vec3(0.14, 0.08, 0.06) * meniscus * 0.55;

    // --- CINEMATIC SPOTLIGHT (Soft cursor illumination with natural falloff) ---
    vec2 spotDelta = (vUv - uPointer) * vec2(aspect, 1.0);
    float spotDist = length(spotDelta);
    float spotlight = exp(-spotDist * spotDist * 3.1) * (0.28 * uPointerActive + 0.08);
    color *= 0.86 + spotlight;

    // --- AMBIENT DARKROOM VIGNETTE (Keeps white studio edges atmospheric) ---
    vec2 vigUv = (vUv - vec2(0.52, 0.38)) * vec2(aspect * 0.62, 1.08);
    float vignette = 1.0 - smoothstep(0.46, 1.38, length(vigUv));
    color *= mix(0.42, 1.0, vignette);

    // --- SUBTLE PHOTOGRAPHIC FILM GRAIN ---
    float grain = (hash(gl_FragCoord.xy + fract(uTime * 17.3) * 100.0) - 0.5) * 0.038;
    color += grain;

    gl_FragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
  }
`;

function compileShader(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

interface CinematicHeroProps {
  onNavigate: (id: string, label: string) => void;
}

type IntroPhase = "focus" | "shutter" | "reveal" | "done";

/**
 * Full-Bleed Cinematic WebGL Hero Experience.
 * Uses the exact uploaded black-and-white portrait photograph edge-to-edge
 * (100% viewport width, 100svh height, cover focal framing) with:
 * - Vanilla WebGL GLSL monochrome base + warm cinematic liquid reveal trails
 * - Smooth cursor-following spotlight & subtle restrained 3D depth parallax
 * - Mapped microphone wave rings (zero audio autoplay)
 * - <2.6s skippable shutter-and-focus cinematic opening
 * - Canvas/CSS fallback + Viewport IntersectionObserver pause + Reduced-motion support
 */
export function CinematicHero({ onNavigate }: CinematicHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const micRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const reduced = usePrefersReducedMotion();

  const [introPhase, setIntroPhase] = useState<IntroPhase>(() => (reduced ? "done" : "focus"));
  const [webglReady, setWebglReady] = useState(false);
  const [useFallback, setUseFallback] = useState(false);
  const [isCompact, setIsCompact] = useState(false);

  // Sync compact flag for responsive positioning / fallback styling
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsCompact(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Skippable <2.6s cinematic opening sequence
  useEffect(() => {
    if (reduced) {
      setIntroPhase("done");
      return;
    }
    const t1 = window.setTimeout(() => setIntroPhase("shutter"), 580);
    const t2 = window.setTimeout(() => setIntroPhase("reveal"), 1020);
    const t3 = window.setTimeout(() => setIntroPhase("done"), 2550);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [reduced]);

  // Vanilla WebGL shader engine with full pointer trail, spotlight, parallax & viewport pause
  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: true,
      powerPreference: "high-performance",
    });

    if (!gl) {
      setUseFallback(true);
      return;
    }

    const vert = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const frag = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vert || !frag) {
      setUseFallback(true);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      setUseFallback(true);
      return;
    }
    gl.attachShader(program, vert);
    gl.attachShader(program, frag);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      setUseFallback(true);
      return;
    }

    gl.useProgram(program);

    // Full-screen quad
    const quad = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quad);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    );
    const aPos = gl.getAttribLocation(program, "aPosition");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    // Uniform locations
    const uTexture = gl.getUniformLocation(program, "uTexture");
    const uResolution = gl.getUniformLocation(program, "uResolution");
    const uCoverScale = gl.getUniformLocation(program, "uCoverScale");
    const uFocal = gl.getUniformLocation(program, "uFocal");
    const uParallax = gl.getUniformLocation(program, "uParallax");
    const uPointer = gl.getUniformLocation(program, "uPointer");
    const uPointerActive = gl.getUniformLocation(program, "uPointerActive");
    const uTime = gl.getUniformLocation(program, "uTime");
    const uIsMobile = gl.getUniformLocation(program, "uIsMobile");
    const uTrail = gl.getUniformLocation(program, "uTrail");
    const uTrailEnergy = gl.getUniformLocation(program, "uTrailEnergy");

    // Texture setup (linear filtering, clamp-to-edge for non-POT image)
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    // Single dark pixel placeholder until photograph arrives
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGBA,
      1,
      1,
      0,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      new Uint8Array([20, 20, 22, 255]),
    );

    let imgW = 1084;
    let imgH = 1451;
    let imgLoaded = false;
    let viewW = 1280;
    let viewH = 720;
    let isVisible = true;
    let rafId = 0;
    let disposed = false;

    const pointerTarget = { x: 0.5, y: 0.31 };
    const pointerSmooth = { x: 0.5, y: 0.31 };
    let pointerActiveTarget = 0;
    let pointerActiveSmooth = 0;
    const parallaxSmooth = { x: 0, y: 0 };

    const trailPositions = new Float32Array(TRAIL_COUNT * 2);
    const trailEnergies = new Float32Array(TRAIL_COUNT);
    for (let i = 0; i < TRAIL_COUNT; i++) {
      trailPositions[i * 2] = 0.5;
      trailPositions[i * 2 + 1] = 0.31;
      trailEnergies[i] = 0;
    }
    let lastTrailTime = 0;

    const positionMicNodes = (metrics: CoverMetrics) => {
      for (let i = 0; i < MIC_NODES.length; i++) {
        const el = micRefs.current[i];
        if (!el) continue;
        const pos = imageUvToScreen(
          MIC_NODES[i].u,
          MIC_NODES[i].v,
          metrics,
          parallaxSmooth.x,
          parallaxSmooth.y,
        );
        el.style.left = `${pos.leftPct.toFixed(2)}%`;
        el.style.top = `${pos.topPct.toFixed(2)}%`;
      }
    };

    const resize = () => {
      const rect = section.getBoundingClientRect();
      viewW = Math.max(rect.width, 1);
      viewH = Math.max(rect.height, 1);
      const maxDpr = viewW < 768 ? 1.5 : 2;
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      canvas.width = Math.round(viewW * dpr);
      canvas.height = Math.round(viewH * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      positionMicNodes(getCoverMetrics(viewW, viewH, imgW, imgH));
    };

    resize();

    const startTime = performance.now();

    const render = (now: number) => {
      if (disposed || !isVisible) {
        rafId = 0;
        return;
      }

      const elapsed = (now - startTime) * 0.001;

      if (!reduced) {
        // Inertia smoothing for spotlight & restrained 3D depth parallax
        pointerSmooth.x += (pointerTarget.x - pointerSmooth.x) * 0.085;
        pointerSmooth.y += (pointerTarget.y - pointerSmooth.y) * 0.085;
        pointerActiveSmooth += (pointerActiveTarget - pointerActiveSmooth) * 0.06;

        const metrics = getCoverMetrics(viewW, viewH, imgW, imgH);
        const targetPx = (pointerSmooth.x - 0.5) * -metrics.parallaxMax;
        const targetPy = (pointerSmooth.y - 0.5) * -metrics.parallaxMax;
        parallaxSmooth.x += (targetPx - parallaxSmooth.x) * 0.06;
        parallaxSmooth.y += (targetPy - parallaxSmooth.y) * 0.06;

        // Shift trail ring every ~36ms for silky liquid persistence
        if (now - lastTrailTime > 36) {
          lastTrailTime = now;
          for (let i = TRAIL_COUNT - 1; i > 0; i--) {
            trailPositions[i * 2] = trailPositions[(i - 1) * 2];
            trailPositions[i * 2 + 1] = trailPositions[(i - 1) * 2 + 1];
            trailEnergies[i] = trailEnergies[i - 1] * 0.87;
          }
          trailPositions[0] = pointerSmooth.x;
          trailPositions[1] = pointerSmooth.y;
          trailEnergies[0] = pointerActiveSmooth;
        } else {
          for (let i = 0; i < TRAIL_COUNT; i++) {
            trailEnergies[i] *= 0.992;
          }
        }

        positionMicNodes(metrics);

        gl.uniform1i(uTexture, 0);
        gl.uniform2f(uResolution, viewW, viewH);
        gl.uniform2f(uCoverScale, metrics.scaleX, metrics.scaleY);
        gl.uniform2f(uFocal, metrics.focalX, metrics.focalY);
        gl.uniform2f(uParallax, parallaxSmooth.x, parallaxSmooth.y);
        gl.uniform2f(uPointer, pointerSmooth.x, pointerSmooth.y);
        gl.uniform1f(uPointerActive, pointerActiveSmooth);
        gl.uniform1f(uTime, elapsed);
        gl.uniform1f(uIsMobile, viewW < 768 ? 1.0 : 0.0);
        gl.uniform2fv(uTrail, trailPositions);
        gl.uniform1fv(uTrailEnergy, trailEnergies);
      } else {
        const metrics = getCoverMetrics(viewW, viewH, imgW, imgH);
        positionMicNodes(metrics);
        gl.uniform1i(uTexture, 0);
        gl.uniform2f(uResolution, viewW, viewH);
        gl.uniform2f(uCoverScale, metrics.scaleX, metrics.scaleY);
        gl.uniform2f(uFocal, metrics.focalX, metrics.focalY);
        gl.uniform2f(uParallax, 0, 0);
        gl.uniform2f(uPointer, 0.5, 0.31);
        gl.uniform1f(uPointerActive, 0.0);
        gl.uniform1f(uTime, 0.0);
        gl.uniform1f(uIsMobile, viewW < 768 ? 1.0 : 0.0);
        gl.uniform2fv(uTrail, trailPositions);
        gl.uniform1fv(uTrailEnergy, trailEnergies);
      }

      gl.drawArrays(gl.TRIANGLES, 0, 6);

      if (!reduced && imgLoaded) {
        rafId = window.requestAnimationFrame(render);
      } else {
        rafId = 0;
      }
    };

    const ensureLoop = () => {
      if (!rafId && isVisible && !disposed) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    // Load exact original photograph
    const img = new Image();
    img.decoding = "async";
    img.crossOrigin = "anonymous";
    img.onload = () => {
      if (disposed) return;
      imgW = img.naturalWidth || 1084;
      imgH = img.naturalHeight || 1451;
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      imgLoaded = true;
      setWebglReady(true);
      resize();
      ensureLoop();
    };
    img.onerror = () => {
      if (!disposed) setUseFallback(true);
    };
    img.src = HERO_IMAGE_SRC;

    // Pointer & touch interactions
    const onPointerMove = (e: PointerEvent) => {
      if (reduced) return;
      const rect = section.getBoundingClientRect();
      pointerTarget.x = Math.min(Math.max((e.clientX - rect.left) / Math.max(rect.width, 1), 0), 1);
      pointerTarget.y = Math.min(Math.max((e.clientY - rect.top) / Math.max(rect.height, 1), 0), 1);
      pointerActiveTarget = 1;
      ensureLoop();
    };

    const onPointerLeave = () => {
      pointerActiveTarget = 0;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (reduced || !e.touches[0]) return;
      const t = e.touches[0];
      const rect = section.getBoundingClientRect();
      pointerTarget.x = Math.min(Math.max((t.clientX - rect.left) / Math.max(rect.width, 1), 0), 1);
      pointerTarget.y = Math.min(Math.max((t.clientY - rect.top) / Math.max(rect.height, 1), 0), 1);
      pointerActiveTarget = 0.95;
      ensureLoop();
    };

    const onTouchEnd = () => {
      pointerActiveTarget = 0;
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setUseFallback(true);
    };

    // Pause animation completely when hero leaves viewport
    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) ensureLoop();
      },
      { threshold: 0.01 },
    );
    io.observe(section);

    section.addEventListener("pointermove", onPointerMove, { passive: true });
    section.addEventListener("pointerleave", onPointerLeave, { passive: true });
    section.addEventListener("touchmove", onTouchMove, { passive: true });
    section.addEventListener("touchend", onTouchEnd, { passive: true });
    canvas.addEventListener("webglcontextlost", onContextLost);
    window.addEventListener("resize", resize, { passive: true });

    return () => {
      disposed = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      io.disconnect();
      section.removeEventListener("pointermove", onPointerMove);
      section.removeEventListener("pointerleave", onPointerLeave);
      section.removeEventListener("touchmove", onTouchMove);
      section.removeEventListener("touchend", onTouchEnd);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      window.removeEventListener("resize", resize);
      gl.deleteBuffer(quad);
      gl.deleteTexture(texture);
      gl.deleteProgram(program);
      gl.deleteShader(vert);
      gl.deleteShader(frag);
    };
  }, [reduced]);

  const textVisible = introPhase === "reveal" || introPhase === "done";
  const shutterOpen = introPhase === "reveal" || introPhase === "done";

  return (
    <section
      id="home"
      ref={sectionRef}
      data-surface="obsidian"
      aria-label="Md. Akib Hasan — Attention. Strategy. Impact."
      className="relative w-full h-[100vh] min-h-[100svh] overflow-hidden bg-[#141416] text-[#E8E1D6] select-none"
    >
      {/* Layer 1: Always-present Full-Bleed CSS Background Fallback (instant first paint) */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 w-full h-full bg-no-repeat bg-cover grayscale contrast-[1.08] brightness-[0.82] transition-opacity duration-500 ${
          webglReady && !useFallback ? "opacity-0" : "opacity-100"
        }`}
        style={{
          backgroundImage: `url(${HERO_IMAGE_SRC})`,
          backgroundPosition: isCompact ? "50% 29%" : "50% 23%",
        }}
      />

      {/* Layer 2: Bespoke GPU WebGL GLSL Full-Bleed Canvas */}
      {!useFallback && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className={`absolute inset-0 w-full h-full block transition-opacity duration-700 ${
            webglReady ? "opacity-100" : "opacity-0"
          }`}
        />
      )}

      {/* Layer 3: Editorial Dark Gradient Scrims (Readable left desktop / bottom mobile; face stays clear) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(14,14,16,0.92)_0%,rgba(14,14,16,0.74)_30%,rgba(14,14,16,0.22)_46%,rgba(14,14,16,0.06)_65%,rgba(14,14,16,0.52)_100%)] hidden md:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(14,14,16,0.62)_0%,rgba(14,14,16,0.12)_24%,rgba(14,14,16,0.10)_48%,rgba(14,14,16,0.86)_74%,rgba(14,14,16,0.96)_100%)] md:hidden"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[110px] bg-[linear-gradient(180deg,rgba(14,14,16,0.72)_0%,rgba(14,14,16,0)_100%)]"
      />

      {/* Layer 4: Subtle Microphone Acoustic Pulse Rings (UV-locked to real mic heads, zero audio) */}
      {!reduced && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {MIC_NODES.map((node, i) => (
            <span
              key={node.id}
              ref={(el) => {
                micRefs.current[i] = el;
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center"
              style={{
                opacity: textVisible ? 1 : 0,
                transition: "opacity 900ms cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            >
              <span
                className="absolute inset-0 rounded-full border border-[#E8E1D6]/35 mic-pulse-ring"
                style={{ animationDelay: node.delay }}
              />
              <span
                className="absolute inset-0 rounded-full border border-[#70263D]/55 mic-pulse-ring"
                style={{ animationDelay: `calc(${node.delay} + 1.4s)` }}
              />
              <span className="h-1.5 w-1.5 rounded-full bg-[#E8E1D6]/70" />
            </span>
          ))}
        </div>
      )}

      {/* Layer 5: Foreground Editorial Typography (Left on Desktop, Lower Third on Mobile — Never Covers Face) */}
      <div className="relative z-20 w-full h-full flex flex-col justify-end md:justify-between pt-[var(--header-height)] pb-7 md:pb-10">
        <div className="hidden md:flex editorial-container-wide items-center justify-between pt-5">
          <p
            className={`font-index text-[var(--type-meta)] uppercase tracking-[0.18em] text-[#E8E1D6]/82 transition-all duration-700 ${
              textVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
            }`}
          >
            MD. AKIB HASAN
          </p>
        </div>

        <div className="editorial-container-wide flex flex-col justify-end md:my-auto">
          <div className="w-full max-w-[30rem] md:max-w-[27rem] lg:max-w-[31rem] xl:max-w-[35rem] space-y-4 md:space-y-5">
            {/* Mobile Identity Label */}
            <p
              className={`md:hidden font-index text-[var(--type-meta)] uppercase tracking-[0.18em] text-[#E8E1D6]/85 transition-all duration-700 ${
                textVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
              }`}
            >
              MD. AKIB HASAN
            </p>

            {/* Oversized Masked Kinetic Display Typography */}
            <h1 className="font-display-editorial font-medium uppercase leading-[0.89] tracking-[-0.03em] text-[#F2ECE2]">
              <span className="block overflow-hidden">
                <span
                  className={`block text-[clamp(2.65rem,9.8vw,3.45rem)] md:text-[clamp(3.35rem,5.4vw,5.4rem)] transition-transform duration-700 ease-[var(--ease-editorial)] ${
                    textVisible ? "translate-y-0" : "translate-y-full"
                  }`}
                >
                  ATTENTION.
                </span>
              </span>
              <span className="block overflow-hidden">
                <span
                  className={`block text-[clamp(2.65rem,9.8vw,3.45rem)] md:text-[clamp(3.35rem,5.4vw,5.4rem)] transition-transform duration-700 delay-100 ease-[var(--ease-editorial)] ${
                    textVisible ? "translate-y-0" : "translate-y-full"
                  }`}
                >
                  STRATEGY.
                </span>
              </span>
              <span className="block overflow-hidden">
                <span
                  className={`block italic font-normal text-[clamp(2.65rem,9.8vw,3.45rem)] md:text-[clamp(3.35rem,5.4vw,5.4rem)] text-[#E8E1D6] transition-transform duration-700 delay-200 ease-[var(--ease-editorial)] ${
                    textVisible ? "translate-y-0" : "translate-y-full"
                  }`}
                >
                  IMPACT<span className="text-[#70263D]">.</span>
                </span>
              </span>
            </h1>

            {/* Role & Tagline */}
            <div
              className={`space-y-2 border-t border-[#E8E1D6]/26 pt-4 transition-all duration-700 delay-300 ${
                textVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              <p className="font-index text-[var(--type-meta)] uppercase tracking-[0.16em] text-[#E8E1D6]/90">
                FOUNDER &amp; CREATIVE DIRECTOR
              </p>
              <p className="font-display-editorial text-[clamp(1.125rem,1.5vw,1.375rem)] leading-[1.3] text-[#F2ECE2]">
                Building Brands. Creating Experiences. Driving Growth.
              </p>
            </div>

            {/* Supporting Editorial Copy */}
            <p
              className={`text-[clamp(0.875rem,0.3vw+0.82rem,1rem)] leading-[1.6] text-[#E8E1D6]/82 max-w-[44ch] transition-all duration-700 delay-[380ms] ${
                textVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              Combining creative instinct with commercial thinking to build distinctive brands,
              meaningful experiences, and sustainable business growth.
            </p>

            {/* Primary Editorial Actions */}
            <div
              className={`flex flex-wrap items-center gap-x-7 gap-y-3 pt-1 transition-all duration-700 delay-[460ms] ${
                textVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              <a
                href="#work"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("work", "Work");
                }}
                className="inline-flex min-h-[46px] items-center gap-3 bg-[#E8E1D6] px-5 py-3 text-[0.875rem] font-semibold tracking-[0.02em] text-[#141416] whitespace-nowrap transition-colors duration-150 hover:bg-[#70263D] hover:text-[#E8E1D6]"
              >
                <span>View selected work</span>
                <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
              </a>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("contact", "Contact");
                }}
                className="group inline-flex min-h-[42px] items-center gap-2 border-b border-[#E8E1D6]/50 pb-0.5 text-[0.875rem] font-medium text-[#E8E1D6] whitespace-nowrap transition-colors duration-150 hover:border-[#E8E1D6]"
              >
                <span>Start a conversation</span>
                <ArrowDownRight
                  size={15}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Quiet Cue Strip */}
        <div
          className={`hidden md:flex editorial-container-wide items-center justify-between gap-6 border-t border-[#E8E1D6]/18 pt-4 font-index text-[var(--type-meta)] uppercase tracking-[0.12em] text-[#E8E1D6]/68 transition-opacity duration-700 delay-500 ${
            textVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          <span>Move cursor across frame to reveal</span>
        </div>
      </div>

      {/* Layer 6: Signature <2.6s Cinematic Shutter & Focus Opening */}
      {introPhase !== "done" && !reduced && (
        <div
          aria-hidden={shutterOpen}
          className={`fixed inset-0 z-[90] flex items-center justify-center ${
            introPhase === "reveal" ? "pointer-events-none" : "pointer-events-auto"
          }`}
        >
          {/* Top & Bottom Shutter Blades */}
          <div
            className="absolute inset-x-0 top-0 h-1/2 bg-[#0E0E10] origin-top transition-transform duration-700 ease-[var(--ease-editorial)]"
            style={{ transform: shutterOpen ? "scaleY(0)" : "scaleY(1)" }}
          />
          <div
            className="absolute inset-x-0 bottom-0 h-1/2 bg-[#0E0E10] origin-bottom transition-transform duration-700 ease-[var(--ease-editorial)]"
            style={{ transform: shutterOpen ? "scaleY(0)" : "scaleY(1)" }}
          />

          {/* Camera Focus Reticle */}
          <div
            className={`relative z-10 flex flex-col items-center gap-4 transition-all duration-300 ${
              shutterOpen ? "opacity-0 scale-110" : "opacity-100 scale-100"
            }`}
          >
            <div className="relative h-24 w-24">
              <span className="absolute left-0 top-0 h-5 w-5 border-l border-t border-[#E8E1D6]/85" />
              <span className="absolute right-0 top-0 h-5 w-5 border-r border-t border-[#E8E1D6]/85" />
              <span className="absolute bottom-0 left-0 h-5 w-5 border-b border-l border-[#E8E1D6]/85" />
              <span className="absolute bottom-0 right-0 h-5 w-5 border-b border-r border-[#E8E1D6]/85" />
              <span className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 bg-[#70263D]" />
            </div>
            <span className="font-index text-[0.6875rem] uppercase tracking-[0.2em] text-[#E8E1D6]/80">
              {introPhase === "focus" ? "AF · Focusing" : "Locked"}
            </span>
          </div>

          {/* Single-Frame Subtle Photographic Flash */}
          {introPhase === "shutter" && (
            <div className="absolute inset-0 bg-[#E8E1D6] shutter-flash-pulse" />
          )}

          {/* Skip Intro Control */}
          <button
            type="button"
            onClick={() => setIntroPhase("done")}
            className="pointer-events-auto absolute bottom-7 right-7 z-20 min-h-[38px] border border-[#E8E1D6]/35 bg-[#141416]/80 px-4 py-1.5 font-index text-[0.6875rem] uppercase tracking-[0.14em] text-[#E8E1D6] transition-colors duration-150 hover:border-[#E8E1D6] hover:bg-[#70263D] cursor-pointer"
          >
            Skip intro
          </button>
        </div>
      )}
    </section>
  );
}
