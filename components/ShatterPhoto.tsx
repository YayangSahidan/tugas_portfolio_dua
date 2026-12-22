"use client";

import { useEffect, useRef, useState } from "react";
import { PETAL_FRAME_PATH } from "@/components/PatrakomalaIcons";
import { PetalPhoto } from "@/components/PetalPhoto";
import { waitForReveal } from "@/lib/page-reveal";

/**
 * Foto kelopak yang muncul sebagai pecahan bertaburan, lalu menyatu utuh (three.js / WebGL).
 *
 * Cara kerja:
 * 1. Foto + bingkai kelopak digambar ke kanvas 2D (object-cover, posisi 50% 20%, sama dengan PetalPhoto).
 * 2. Bidang foto dipecah menjadi segitiga tak beraturan (grid yang titiknya digeser acak).
 * 3. Setiap segitiga punya atribut sendiri: titik pusat, arah lempar, sumbu putar, sudut, jeda.
 *    Vertex shader menghitung posisi semua pecahan dari satu uniform waktu (uTime), jadi ringan.
 * 4. Setelah semua pecahan menyatu, kanvas memudar dan foto asli (next/image) tampil tajam.
 *    Renderer WebGL lalu dibuang supaya tidak memakan memori.
 *
 * Referensi: three.js example "webgl_custom_attributes_points" (atribut per item + ShaderMaterial)
 * dan Codrops "Exploding 3D Objects with Three.js" (pecahan dianimasikan di vertex shader).
 * Pengguna "kurangi gerakan", atau browser tanpa WebGL, langsung melihat foto utuh.
 */

const COLS = 9;
const ROWS = 12;
const PHOTO_ASPECT = 4 / 3; // tinggi / lebar (aspect-[3/4])
const CANVAS_SCALE = 1.7; // kanvas lebih besar dari foto supaya pecahan bisa bertaburan di sekitarnya
const TEX_W = 600;
const TEX_H = 800;

// Linimasa (detik)
const APPEAR = 0.55; // pecahan muncul dalam keadaan berserakan
const HOLD = 0.35; // diam sejenak dalam keadaan pecah
const MAX_DELAY = 0.7; // jeda acak antarpecahan saat menyatu
const ASSEMBLE = 1.25; // lama tiap pecahan terbang ke tempatnya
const TOTAL = APPEAR + HOLD + MAX_DELAY + ASSEMBLE;

type Phase = "loading" | "animating" | "done";

/** Angka acak yang bisa diulang (pola pecahan sama setiap kali halaman dibuka). */
function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new window.Image();
    img.decoding = "async";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

/**
 * Foto untuk tekstur pecahan: pakai <img> next/image yang sudah ada di halaman,
 * jadi file yang sama (ukuran sudah dioptimasi) tidak diunduh dua kali.
 */
function photoFromPage(host: HTMLElement, src: string) {
  const el = host.querySelector<HTMLImageElement>("img");
  if (!el) return loadImage(src);
  return new Promise<HTMLImageElement>((resolve, reject) => {
    if (el.complete) {
      if (el.naturalWidth > 0) resolve(el);
      else reject(new Error("foto gagal dimuat"));
      return;
    }
    el.addEventListener("load", () => resolve(el), { once: true });
    el.addEventListener("error", reject, { once: true });
  });
}

/** Janji yang selesai saat elemen masuk layar (atau mendekati layar lewat rootMargin). */
function whenInView(el: Element, options: IntersectionObserverInit) {
  let io: IntersectionObserver | undefined;
  const promise = new Promise<void>((resolve) => {
    io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        io?.disconnect();
        resolve();
      }
    }, options);
    io.observe(el);
  });
  return { promise, stop: () => io?.disconnect() };
}

/** Janji yang selesai saat pengunjung mulai berinteraksi (gulir, sentuh, klik, tombol). */
function whenUserActs() {
  const events = ["scroll", "wheel", "touchstart", "pointerdown", "keydown"] as const;
  let done: () => void = () => {};
  const promise = new Promise<void>((resolve) => {
    done = () => {
      events.forEach((e) => window.removeEventListener(e, done));
      resolve();
    };
    events.forEach((e) => window.addEventListener(e, done, { passive: true }));
  });
  return { promise, stop: () => events.forEach((e) => window.removeEventListener(e, done)) };
}

const sleep = (ms: number) => new Promise<null>((resolve) => window.setTimeout(() => resolve(null), ms));

/** Foto (object-cover, 50% 20%) di atas latar putih + garis koral, dipotong bentuk kelopak. */
function drawPetalTexture(img: HTMLImageElement) {
  const c = document.createElement("canvas");
  c.width = TEX_W;
  c.height = TEX_H;
  const ctx = c.getContext("2d", { willReadFrequently: true })!;
  const petal = new Path2D();
  petal.addPath(new Path2D(PETAL_FRAME_PATH), new DOMMatrix().scale(TEX_W, TEX_H));

  ctx.save();
  ctx.clip(petal);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, TEX_W, TEX_H);
  const scale = Math.max(TEX_W / img.naturalWidth, TEX_H / img.naturalHeight);
  const w = img.naturalWidth * scale;
  const h = img.naturalHeight * scale;
  ctx.drawImage(img, (TEX_W - w) * 0.5, (TEX_H - h) * 0.2, w, h);
  ctx.restore();

  ctx.strokeStyle = "#f4664b";
  ctx.lineWidth = 6;
  ctx.stroke(petal);
  return { canvas: c, ctx };
}

const vertexShader = /* glsl */ `
  uniform float uTime;
  attribute vec3 aCentroid;
  attribute vec3 aOffset;
  attribute vec3 aAxis;
  attribute float aAngle;
  attribute float aDelay;
  varying vec2 vUv;
  varying float vAlpha;
  varying float vShade;

  vec3 rotateAxis(vec3 v, vec3 axis, float a) {
    float c = cos(a);
    float s = sin(a);
    return v * c + cross(axis, v) * s + axis * dot(axis, v) * (1.0 - c);
  }

  float easeOutCubic(float t) { return 1.0 - pow(1.0 - t, 3.0); }

  void main() {
    vUv = uv;
    float appear = clamp((uTime - aDelay * 0.5) / ${APPEAR.toFixed(2)}, 0.0, 1.0);
    float p = clamp((uTime - ${(APPEAR + HOLD).toFixed(2)} - aDelay) / ${ASSEMBLE.toFixed(2)}, 0.0, 1.0);
    float e = easeOutCubic(p);
    float spread = 1.0 - e;

    // Selama masih pecah, pecahan sedikit melayang
    vec3 drift = vec3(sin(uTime * 1.3 + aAngle * 3.0), cos(uTime * 1.1 + aAngle * 2.0), 0.0) * 0.015 * spread;
    float angle = aAngle * spread;
    float scale = mix(0.7, 1.0, e);

    vec3 local = rotateAxis((position - aCentroid) * scale, aAxis, angle);
    vec3 pos = aCentroid + local + aOffset * spread + drift;

    // Pecahan yang miring tampak lebih gelap, memberi kesan 3D
    vec3 normal = rotateAxis(vec3(0.0, 0.0, 1.0), aAxis, angle);
    vShade = mix(0.5, 1.0, abs(normal.z));
    vAlpha = appear;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform sampler2D uTexture;
  varying vec2 vUv;
  varying float vAlpha;
  varying float vShade;

  void main() {
    vec4 tex = texture2D(uTexture, vUv);
    float a = tex.a * vAlpha;
    if (a < 0.01) discard;
    gl_FragColor = vec4(tex.rgb * vShade, a);
  }
`;

export function ShatterPhoto({
  src,
  alt,
  clipId,
  className = "w-[240px]",
  sizes = "240px",
}: {
  src: string;
  alt: string;
  clipId: string;
  className?: string;
  /** Lebar tampil foto (atribut sizes next/image), harus cocok dengan className. */
  sizes?: string;
}) {
  const [phase, setPhase] = useState<Phase>("loading");
  const [canvasGone, setCanvasGone] = useState(false);
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let disposed = false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // State diatur lewat microtask, bukan langsung di badan effect (aturan react-hooks/set-state-in-effect)
      queueMicrotask(() => {
        if (disposed) return;
        setPhase("done");
        setCanvasGone(true);
      });
      return () => {
        disposed = true;
      };
    }

    // Saat Beranda dibuka lagi (halaman disimpan Next.js), sembunyikan foto dulu lalu ulangi animasinya.
    // Microtask ini antre lebih dulu daripada langkah animasi di bawah, jadi urutannya tetap sama.
    queueMicrotask(() => {
      if (disposed) return;
      setPhase("loading");
      setCanvasGone(false);
    });

    let raf = 0;
    // Animasi baru dimulai saat foto terlihat di layar
    const visible = whenInView(host, { threshold: 0.35 });
    // three.js (sekitar 130 KB) baru diunduh saat foto terlihat, atau begitu pengunjung mulai
    // menggulir/menyentuh layar. Di HP foto ada di bawah: pengunjung yang tidak menggulir tidak
    // ikut mengunduhnya, dan yang menggulir sudah mulai mengunduh sebelum foto sampai di layar.
    const acts = whenUserActs();
    const near = { promise: Promise.race([visible.promise, acts.promise]), stop: acts.stop };
    let cleanupGL: (() => void) | undefined;
    const fallback = () => {
      if (disposed) return;
      setPhase("done");
      setCanvasGone(true);
    };
    // Jaga-jaga: kalau ada yang gagal atau terlalu lama, foto tetap muncul
    let safety = 0;

    (async () => {
      try {
        await near.promise;
        if (disposed) return;
        const assets = Promise.all([import("@/lib/shatter-three"), photoFromPage(host, src)]);
        assets.catch(() => {}); // kegagalan ditangani di bawah
        await waitForReveal();
        await visible.promise;
        if (disposed) return;
        // Internet lambat: kalau three.js/foto belum siap 2,5 detik setelah foto terlihat,
        // tampilkan foto langsung daripada membiarkan tempatnya kosong
        const ready = await Promise.race([assets, sleep(2500)]);
        if (disposed) return;
        if (!ready) {
          fallback();
          return;
        }
        const [THREE, img] = ready;
        safety = window.setTimeout(fallback, 8000);

        const { canvas: texCanvas, ctx: texCtx } = drawPetalTexture(img);
        const alpha = texCtx.getImageData(0, 0, TEX_W, TEX_H).data;
        const insidePetal = (u: number, v: number) => {
          const x = Math.min(TEX_W - 1, Math.max(0, Math.round(u * (TEX_W - 1))));
          const y = Math.min(TEX_H - 1, Math.max(0, Math.round((1 - v) * (TEX_H - 1))));
          return alpha[(y * TEX_W + x) * 4 + 3] > 8;
        };

        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setClearColor(0x000000, 0);
        const el = renderer.domElement;
        el.setAttribute("aria-hidden", "true");
        el.style.cssText = `position:absolute;left:50%;top:50%;width:${CANVAS_SCALE * 100}%;height:${CANVAS_SCALE * 100}%;transform:translate(-50%,-50%);pointer-events:none;transition:opacity .5s ease-out;`;
        host.appendChild(el);

        // Satuan dunia: lebar foto = 1, tinggi = 4/3, pusat foto di (0, 0)
        const W = 1;
        const H = PHOTO_ASPECT;
        const fov = 30;
        const camera = new THREE.PerspectiveCamera(fov, 1, 0.1, 50);
        camera.position.set(0, 0, (H * CANVAS_SCALE) / 2 / Math.tan((fov * Math.PI) / 360));

        const resize = () => {
          const r = host.getBoundingClientRect();
          const cw = Math.max(1, r.width * CANVAS_SCALE);
          const ch = Math.max(1, r.height * CANVAS_SCALE);
          renderer.setSize(cw, ch, false);
          camera.aspect = cw / ch;
          camera.updateProjectionMatrix();
        };
        resize();
        const ro = new ResizeObserver(resize);
        ro.observe(host);

        // Titik grid digeser acak (kecuali tepi) supaya pecahan tidak berbentuk kotak
        const rand = rng(20240613);
        const grid: [number, number][] = [];
        for (let j = 0; j <= ROWS; j++) {
          for (let i = 0; i <= COLS; i++) {
            const edge = i === 0 || j === 0 || i === COLS || j === ROWS;
            const ju = edge ? 0 : (rand() - 0.5) * 0.7;
            const jv = edge ? 0 : (rand() - 0.5) * 0.7;
            grid.push([(i + ju) / COLS, (j + jv) / ROWS]);
          }
        }
        const at = (i: number, j: number) => grid[j * (COLS + 1) + i];

        const pos: number[] = [];
        const uv: number[] = [];
        const cen: number[] = [];
        const off: number[] = [];
        const axis: number[] = [];
        const ang: number[] = [];
        const del: number[] = [];

        const addTri = (a: [number, number], b: [number, number], c: [number, number]) => {
          const cu = (a[0] + b[0] + c[0]) / 3;
          const cv = (a[1] + b[1] + c[1]) / 3;
          // Pecahan di luar kelopak tidak dibuat
          if (![a, b, c, [cu, cv] as [number, number]].some(([u, v]) => insidePetal(u, v))) return;

          const cx = (cu - 0.5) * W;
          const cy = (cv - 0.5) * H;
          // Arah lempar: menjauh dari pusat foto + acak; kedalaman z acak
          const dx = cx + (rand() - 0.5) * 0.6;
          const dy = cy + (rand() - 0.5) * 0.6;
          const len = Math.hypot(dx, dy) || 1;
          const mag = 0.18 + rand() * 0.34;
          const ox = (dx / len) * mag;
          const oy = (dy / len) * mag * 0.75;
          const oz = (rand() - 0.3) * 1.1;
          let ax = rand() - 0.5;
          let ay = rand() - 0.5;
          let az = (rand() - 0.5) * 0.6;
          const al = Math.hypot(ax, ay, az) || 1;
          ax /= al;
          ay /= al;
          az /= al;
          const angle = (rand() - 0.5) * Math.PI * 2.4;
          // Pecahan di tepi menyatu belakangan, ditambah sedikit acak
          const delay = Math.min(MAX_DELAY, (Math.hypot(cu - 0.5, cv - 0.45) * 0.9 + rand() * 0.45) * MAX_DELAY);

          for (const [u, v] of [a, b, c]) {
            pos.push((u - 0.5) * W, (v - 0.5) * H, 0);
            uv.push(u, v);
            cen.push(cx, cy, 0);
            off.push(ox, oy, oz);
            axis.push(ax, ay, az);
            ang.push(angle);
            del.push(delay);
          }
        };

        for (let j = 0; j < ROWS; j++) {
          for (let i = 0; i < COLS; i++) {
            const p00 = at(i, j);
            const p10 = at(i + 1, j);
            const p01 = at(i, j + 1);
            const p11 = at(i + 1, j + 1);
            if (rand() < 0.5) {
              addTri(p00, p10, p11);
              addTri(p00, p11, p01);
            } else {
              addTri(p00, p10, p01);
              addTri(p10, p11, p01);
            }
          }
        }

        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
        geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
        geometry.setAttribute("aCentroid", new THREE.Float32BufferAttribute(cen, 3));
        geometry.setAttribute("aOffset", new THREE.Float32BufferAttribute(off, 3));
        geometry.setAttribute("aAxis", new THREE.Float32BufferAttribute(axis, 3));
        geometry.setAttribute("aAngle", new THREE.Float32BufferAttribute(ang, 1));
        geometry.setAttribute("aDelay", new THREE.Float32BufferAttribute(del, 1));

        // Kanvas 2D sebagai tekstur, tanpa konversi ruang warna: warnanya sama dengan <img>
        const texture = new THREE.CanvasTexture(texCanvas);
        texture.colorSpace = THREE.NoColorSpace;
        texture.minFilter = THREE.LinearFilter;
        texture.generateMipmaps = false;

        const material = new THREE.ShaderMaterial({
          uniforms: { uTime: { value: 0 }, uTexture: { value: texture } },
          vertexShader,
          fragmentShader,
          transparent: true,
          depthWrite: false,
          side: THREE.DoubleSide,
        });
        const scene = new THREE.Scene();
        scene.add(new THREE.Mesh(geometry, material));

        cleanupGL = () => {
          ro.disconnect();
          geometry.dispose();
          material.dispose();
          texture.dispose();
          renderer.dispose();
          renderer.forceContextLoss();
          el.remove();
        };

        setPhase("animating");
        let start = -1;
        const tick = (now: number) => {
          if (disposed) return;
          if (start < 0) start = now;
          const t = (now - start) / 1000;
          material.uniforms.uTime.value = Math.min(t, TOTAL);
          renderer.render(scene, camera);
          if (t < TOTAL) {
            raf = requestAnimationFrame(tick);
            return;
          }
          // Selesai: foto asli muncul, kanvas memudar, lalu WebGL dibuang
          window.clearTimeout(safety);
          setPhase("done");
          el.style.opacity = "0";
          window.setTimeout(() => {
            if (disposed) return;
            cleanupGL?.();
            cleanupGL = undefined;
            setCanvasGone(true);
          }, 550);
        };
        raf = requestAnimationFrame(tick);
      } catch {
        fallback();
      }
    })();

    return () => {
      disposed = true;
      near.stop();
      visible.stop();
      cancelAnimationFrame(raf);
      window.clearTimeout(safety);
      cleanupGL?.();
    };
  }, [src]);

  const done = phase === "done";

  return (
    <div ref={hostRef} className={`relative aspect-[3/4] ${className}`} data-shatter={canvasGone ? "selesai" : phase}>
      {/* Foto asli selalu ada di DOM (alt untuk pembaca layar); tampil setelah pecahan menyatu */}
      <div className={`shatter-final absolute inset-0 transition-opacity duration-500 ease-out ${done ? "opacity-100" : "opacity-0"}`}>
        <PetalPhoto src={src} alt={alt} clipId={clipId} className="h-full w-full" sizes={sizes} eager />
      </div>
      <noscript>
        <style>{`.shatter-final{opacity:1!important}`}</style>
      </noscript>
    </div>
  );
}
