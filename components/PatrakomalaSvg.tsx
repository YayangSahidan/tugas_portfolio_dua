import React from "react";

interface PatrakomalaSvgProps {
  className?: string;
  strokeWidth?: number;
}

/*
 * Data garis motif Batik Patrakomala (viewBox 0 0 720 564).
 * Dipakai bersama oleh <PatrakomalaSvg> dan ubin strip pemisah, jadi bentuknya selalu sama.
 */
const PETALS = [
  // Kelopak kiri atas
  "M244 298 C192 272 128 242 74 202 C36 174 18 124 22 86 C26 48 64 26 106 24 C144 22 174 56 170 86 C166 106 140 112 118 96 C94 82 78 102 88 142 C102 192 162 246 248 292",
  // Kelopak tengah atas
  "M254 288 C274 236 306 172 312 108 C316 74 300 58 282 64 C260 72 238 78 232 58 C226 36 254 16 296 18 C326 20 352 6 374 26 C394 44 422 44 414 78 C408 102 396 126 392 152 C386 188 352 222 308 262 C288 278 274 290 264 298",
  // Kelopak kiri bawah
  "M240 314 C194 328 146 346 96 366 C66 378 46 404 52 426 C58 446 38 464 56 490 C74 514 96 508 112 534 C126 554 152 552 168 532 C182 514 204 532 222 528 C236 524 222 496 208 462 C192 420 194 374 246 322",
  // Kelopak kanan bawah
  "M270 318 C326 314 396 312 454 334 C492 348 504 376 494 402 C484 424 480 450 456 468 C428 488 386 488 364 468 C346 452 338 426 356 416 C374 406 398 416 404 394 C410 374 374 352 334 342 C308 334 286 328 268 322",
];

/** 5 benang sari: [path, faktor tebal garis] */
const STAMENS: [string, number][] = [
  ["M262 300 C338 220 442 146 562 118", 0.92],
  ["M268 304 C372 226 508 178 646 190", 0.92],
  ["M272 308 C402 252 558 232 698 326", 0.92],
  ["M268 314 C394 278 526 286 626 368", 0.9],
  ["M262 318 C378 326 488 362 544 474", 0.85],
];

/** Ujung serbuk sari: [cx, cy, r] */
const TIPS: [number, number, number][] = [
  [562, 118, 14],
  [646, 190, 14],
  [698, 326, 14],
  [626, 368, 14],
  [544, 474, 12],
];

/**
 * Lightweight vector Batik Patrakomala motif traced faithfully from the portfolio PDF.
 * Consists of 4 undulating flame-like petals, central receptacle, and 5 sweeping stamens.
 */
export function PatrakomalaSvg({ className = "w-full h-auto", strokeWidth = 10 }: PatrakomalaSvgProps) {
  return (
    <svg viewBox="0 0 720 564" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      {PETALS.map((d) => (
        <path key={d} d={d} stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
      ))}

      {STAMENS.map(([d, k]) => (
        <path key={d} d={d} stroke="currentColor" strokeWidth={strokeWidth * k} strokeLinecap="round" />
      ))}

      {TIPS.map(([cx, cy, r]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} fill="currentColor" />
      ))}

      {/* Central Flower Receptacle */}
      <ellipse cx="256" cy="307" rx="24" ry="18" transform="rotate(-12 256 307)" fill="currentColor" />
    </svg>
  );
}

/*
 * Strip pemisah di bawah header: motif diulang dengan CSS (mask-image), bukan 40 salinan <svg>.
 * Ukurannya sama dengan versi lama: tiap motif 32 x 24 px, jarak 12 px, berpusat di tengah layar.
 * Hasilnya 1 elemen DOM, bukan sekitar 600, jadi halaman lebih ringan saat dimuat di HP.
 */
const TILE_ITEM_W = 32;
const TILE_GAP = 12;
const TILE_H = 24;
const TILE_W = TILE_ITEM_W + TILE_GAP;
const STRIP_STROKE = 13;

function stripTileUrl() {
  // Satuan viewBox per piksel = 564 / 24. Motif selebar 720 dipusatkan di kotak 32 px (geser 16 satuan).
  const unit = 564 / TILE_H;
  const vbW = Math.round(TILE_W * unit);
  const shift = Math.round((TILE_ITEM_W * unit - 720) / 2);
  const parts = [
    ...PETALS.map((d) => `<path d="${d}" stroke-width="${STRIP_STROKE}" stroke-linecap="round" stroke-linejoin="round"/>`),
    ...STAMENS.map(([d, k]) => `<path d="${d}" stroke-width="${STRIP_STROKE * k}" stroke-linecap="round"/>`),
    ...TIPS.map(([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#000" stroke="none"/>`),
    `<ellipse cx="256" cy="307" rx="24" ry="18" transform="rotate(-12 256 307)" fill="#000" stroke="none"/>`,
  ];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${vbW} 564"><g transform="translate(${shift} 0)" fill="none" stroke="#000">${parts.join("")}</g></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

const STRIP_TILE = stripTileUrl();

/**
 * Repeating Batik Patrakomala decorative border strip.
 * Warna diambil dari kelas teks (mis. text-rust/60) lewat background-color: currentColor.
 */
export function PatrakomalaBorderStrip({ count = 40, className = "" }: { count?: number; className?: string }) {
  const mask = {
    maskImage: STRIP_TILE,
    WebkitMaskImage: STRIP_TILE,
    maskSize: `${TILE_W}px ${TILE_H}px`,
    WebkitMaskSize: `${TILE_W}px ${TILE_H}px`,
    maskRepeat: "repeat-x",
    WebkitMaskRepeat: "repeat-x",
    // Titik tengah strip jatuh di tengah celah antarmotif, sama seperti 40 motif yang dipusatkan
    maskPosition: `calc(50% - ${TILE_ITEM_W / 2}px) center`,
    WebkitMaskPosition: `calc(50% - ${TILE_ITEM_W / 2}px) center`,
    maxWidth: `${count * TILE_W - TILE_GAP}px`,
  } as React.CSSProperties;

  return <div className={`pointer-events-none mx-auto h-10 w-full shrink-0 select-none bg-current ${className}`} style={mask} aria-hidden="true" />;
}
