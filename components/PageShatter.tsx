"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { endTransitionFlag, startTransitionFlag } from "@/lib/page-reveal";

/**
 * Transisi antarhalaman: isi halaman yang sedang tampil retak, pecah berhamburan, lalu halaman tujuan muncul.
 * Berlaku untuk semua link internal (icon bar, dropdown, tombol, footer). Header tetap diam sebagai navigasi.
 *
 * Cara kerja:
 * 1. Klik link internal ditangkap lebih dulu (fase capture), navigasi bawaan Next.js ditahan.
 * 2. Bagian <main> yang terlihat di layar dibagi jadi segitiga tak beraturan. Tiap segitiga berisi
 *    salinan DOM halaman yang dipotong clip-path, jadi pecahannya persis tampilan asli (tanpa screenshot).
 * 3. Garis retak muncul sebentar, lalu pecahan terlempar menjauh dari titik klik, berputar 3D, dan jatuh.
 * 4. Bersamaan, router.push() memuat halaman tujuan di balik pecahan. Setelah pecahan habis, halaman baru muncul.
 *
 * Tidak aktif untuk: pengguna "kurangi gerakan", klik dengan Cmd/Ctrl/Shift, link eksternal / tab baru,
 * dan link ke halaman yang sama.
 */

const CRACK_MS = 140; // garis retak terlihat sebelum pecahan lepas
const FLY_MS = 760; // lama tiap pecahan terbang
const WAVE_MS = 300; // jeda maksimum: pecahan jauh dari titik klik lepas belakangan
const REVEAL_MS = 420; // halaman tujuan muncul

type Pt = [number, number];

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

/** Salinan DOM memakai id unik supaya clip-path url(#id) tetap jalan setelah halaman lama dilepas. */
function uniquifyIds(root: HTMLElement, suffix: string) {
  const map = new Map<string, string>();
  root.querySelectorAll<HTMLElement>("[id]").forEach((el) => {
    const next = `${el.id}${suffix}`;
    map.set(el.id, next);
    el.id = next;
  });
  if (!map.size) return;
  root.querySelectorAll("*").forEach((el) => {
    for (const attr of Array.from(el.attributes)) {
      let v = attr.value;
      if (!v.includes("#")) continue;
      for (const [from, to] of map) {
        v = v.split(`url(#${from})`).join(`url(#${to})`).split(`url("#${from}")`).join(`url("#${to}")`);
        if (v === `#${from}`) v = `#${to}`;
      }
      if (v !== attr.value) el.setAttribute(attr.name, v);
    }
  });
}

type Shatter = { ready: Promise<void>; finished: Promise<void> };

function shatter(main: HTMLElement, origin: Pt): Shatter {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const mr = main.getBoundingClientRect();
  const region = {
    left: Math.max(0, mr.left),
    top: Math.max(0, mr.top),
    right: Math.min(vw, mr.right),
    bottom: Math.min(vh, mr.bottom),
  };
  const rw = region.right - region.left;
  const rh = region.bottom - region.top;
  if (rw < 40 || rh < 40) return { ready: Promise.resolve(), finished: Promise.resolve() };

  const cols = vw >= 1024 ? 6 : vw >= 640 ? 4 : 3;
  const rows = Math.max(3, Math.min(7, Math.round(rh / (rw / cols))));
  const rand = rng((Date.now() & 0xffff) ^ 0x5bd1);

  // Grid yang titik dalamnya digeser acak -> segitiga tak beraturan
  const grid: Pt[] = [];
  for (let j = 0; j <= rows; j++) {
    for (let i = 0; i <= cols; i++) {
      const edge = i === 0 || j === 0 || i === cols || j === rows;
      const ju = edge ? 0 : (rand() - 0.5) * 0.75;
      const jv = edge ? 0 : (rand() - 0.5) * 0.75;
      grid.push([region.left + ((i + ju) / cols) * rw, region.top + ((j + jv) / rows) * rh]);
    }
  }
  const at = (i: number, j: number) => grid[j * (cols + 1) + i];
  const tris: [Pt, Pt, Pt][] = [];
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const a = at(i, j), b = at(i + 1, j), c = at(i, j + 1), d = at(i + 1, j + 1);
      if (rand() < 0.5) tris.push([a, b, d], [a, d, c]);
      else tris.push([a, b, c], [b, d, c]);
    }
  }

  const overlay = document.createElement("div");
  overlay.setAttribute("aria-hidden", "true");
  overlay.style.cssText = "position:fixed;inset:0;z-index:40;overflow:hidden;perspective:1400px;pointer-events:auto;";

  // Ruang gelap di balik pecahan
  const voidEl = document.createElement("div");
  voidEl.style.cssText = `position:absolute;left:${region.left}px;top:${region.top}px;width:${rw}px;height:${rh}px;background:#0b0c05;`;
  overlay.appendChild(voidEl);

  const ox = Math.min(region.right, Math.max(region.left, origin[0]));
  const oy = Math.min(region.bottom, Math.max(region.top, origin[1]));
  const maxDist = Math.hypot(Math.max(ox - region.left, region.right - ox), Math.max(oy - region.top, region.bottom - oy)) || 1;

  const animations: Animation[] = [];
  const edges = new Set<string>();
  const lines: string[] = [];

  tris.forEach((tri, k) => {
    const cx = (tri[0][0] + tri[1][0] + tri[2][0]) / 3;
    const cy = (tri[0][1] + tri[1][1] + tri[2][1]) / 3;
    // Sedikit diperbesar dari titik tengah supaya tidak ada celah di awal
    const pts = tri.map(([x, y]) => {
      const dx = x - cx, dy = y - cy, l = Math.hypot(dx, dy) || 1;
      return [x + (dx / l) * 0.8, y + (dy / l) * 0.8] as Pt;
    });
    const minX = Math.floor(Math.min(...pts.map((p) => p[0])));
    const minY = Math.floor(Math.min(...pts.map((p) => p[1])));
    const maxX = Math.ceil(Math.max(...pts.map((p) => p[0])));
    const maxY = Math.ceil(Math.max(...pts.map((p) => p[1])));

    const tile = document.createElement("div");
    tile.style.cssText = `position:absolute;left:${minX}px;top:${minY}px;width:${maxX - minX}px;height:${maxY - minY}px;overflow:hidden;background:#131507;` +
      `clip-path:polygon(${pts.map(([x, y]) => `${(x - minX).toFixed(1)}px ${(y - minY).toFixed(1)}px`).join(",")});` +
      `transform-origin:${(cx - minX).toFixed(1)}px ${(cy - minY).toFixed(1)}px;will-change:transform,opacity;`;

    const clone = main.cloneNode(true) as HTMLElement;
    clone.removeAttribute("id");
    clone.setAttribute("inert", "");
    uniquifyIds(clone, `-ps${k}`);
    clone.querySelectorAll("img").forEach((img) => {
      img.loading = "eager";
      img.decoding = "sync";
    });
    clone.style.cssText = `position:absolute;margin:0;left:${mr.left - minX}px;top:${mr.top - minY}px;width:${mr.width}px;height:${mr.height}px;`;
    tile.appendChild(clone);

    // Kilap: pecahan yang berputar sedikit lebih terang
    const shade = document.createElement("div");
    shade.style.cssText = "position:absolute;inset:0;background:#f7f5ef;opacity:0;";
    tile.appendChild(shade);
    overlay.appendChild(tile);

    // Garis retak (tepi dalam saja)
    for (let e = 0; e < 3; e++) {
      const p = tri[e], q = tri[(e + 1) % 3];
      const key = [p, q].map((v) => v.map((n) => n.toFixed(1)).join(",")).sort().join("|");
      const onBorder = (p[0] === q[0] && (p[0] === region.left || p[0] === region.right)) || (p[1] === q[1] && (p[1] === region.top || p[1] === region.bottom));
      if (!onBorder && !edges.has(key)) {
        edges.add(key);
        lines.push(`<line x1="${p[0].toFixed(1)}" y1="${p[1].toFixed(1)}" x2="${q[0].toFixed(1)}" y2="${q[1].toFixed(1)}"/>`);
      }
    }

    // Arah lempar: menjauh dari titik klik, lalu jatuh (gravitasi)
    const vx = cx - ox, vy = cy - oy, len = Math.hypot(vx, vy) || 1;
    const push = 90 + rand() * 220;
    const dx = (vx / len) * push + (rand() - 0.5) * 90;
    const dy = (vy / len) * push * 0.6 + 240 + rand() * 380;
    const dz = (rand() - 0.35) * 600;
    let ax = rand() - 0.5, ay = rand() - 0.5, az = (rand() - 0.5) * 0.5;
    const al = Math.hypot(ax, ay, az) || 1;
    ax /= al; ay /= al; az /= al;
    const angle = (rand() < 0.5 ? -1 : 1) * (70 + rand() * 160);
    const delay = CRACK_MS + (Math.hypot(vx, vy) / maxDist) * WAVE_MS + rand() * 60;
    const rot = (deg: number) => `rotate3d(${ax.toFixed(3)},${ay.toFixed(3)},${az.toFixed(3)},${deg.toFixed(1)}deg)`;

    animations.push(
      tile.animate(
        [
          { transform: `translate3d(0,0,0) ${rot(0)}`, opacity: 1 },
          { offset: 0.14, transform: `translate3d(${((vx / len) * 5).toFixed(1)}px,${((vy / len) * 5).toFixed(1)}px,0) ${rot(angle * 0.05)}`, opacity: 1 },
          { offset: 0.75, opacity: 1 },
          { transform: `translate3d(${dx.toFixed(0)}px,${dy.toFixed(0)}px,${dz.toFixed(0)}px) ${rot(angle)} scale(0.85)`, opacity: 0 },
        ],
        { duration: FLY_MS, delay, easing: "cubic-bezier(.45,.05,.8,.4)", fill: "both" },
      ),
      shade.animate([{ opacity: 0 }, { opacity: 0.04 + rand() * 0.1 }], { duration: FLY_MS * 0.6, delay, fill: "both" }),
    );
  });

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("width", String(vw));
  svg.setAttribute("height", String(vh));
  svg.style.cssText = "position:absolute;inset:0;pointer-events:none;";
  svg.innerHTML = `<g stroke="#f7f5ef" stroke-width="1.2" stroke-linecap="round" opacity="0.6">${lines.join("")}</g>`;
  overlay.appendChild(svg);
  animations.push(svg.animate([{ opacity: 0 }, { opacity: 1, offset: 0.35 }, { opacity: 0 }], { duration: CRACK_MS + 260, fill: "both" }));

  document.body.appendChild(overlay);
  main.style.opacity = "0";

  // Halaman tujuan mulai muncul saat sebagian besar pecahan sudah lepas (tanpa jeda layar kosong)
  const revealAt = CRACK_MS + WAVE_MS * 0.5 + FLY_MS * 0.55;
  animations.push(voidEl.animate([{ opacity: 1 }, { opacity: 0 }], { duration: REVEAL_MS, delay: revealAt, fill: "both" }));

  const ready = new Promise<void>((resolve) => window.setTimeout(resolve, revealAt));
  const finished = Promise.all(animations.map((a) => a.finished))
    .catch(() => undefined)
    .then(() => overlay.remove());
  return { ready, finished };
}

export function PageShatter() {
  const router = useRouter();
  const pathname = usePathname();
  const busy = useRef(false);
  const waiting = useRef<{ path: string; resolve: () => void } | null>(null);

  // Halaman tujuan sudah dirender?
  useEffect(() => {
    if (waiting.current && waiting.current.path === pathname) {
      waiting.current.resolve();
      waiting.current = null;
    }
  }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname === window.location.pathname) return;
      if (busy.current) {
        e.preventDefault();
        return;
      }
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const main = document.getElementById("isi");
      if (!main) return;

      e.preventDefault(); // menahan navigasi bawaan <Link>
      busy.current = true;
      const href = url.pathname + url.search + url.hash;
      const origin: Pt = e.clientX || e.clientY ? [e.clientX, e.clientY] : [window.innerWidth / 2, 0];

      (async () => {
        let anim: Shatter | undefined;
        try {
          const routeReady = new Promise<void>((resolve) => {
            waiting.current = { path: url.pathname, resolve };
            window.setTimeout(resolve, 5000); // jangan sampai macet
          });
          startTransitionFlag();
          anim = shatter(main, origin);
          router.push(href);
          await Promise.all([anim.ready, routeReady]);
        } finally {
          // Halaman tujuan muncul di bawah sisa pecahan yang masih jatuh
          const el = document.getElementById("isi");
          if (el) {
            el.style.opacity = "";
            el.animate([{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }], { duration: REVEAL_MS, easing: "cubic-bezier(.2,.7,.2,1)" });
          }
          endTransitionFlag();
          await anim?.finished;
          busy.current = false;
        }
      })();
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  return null;
}
