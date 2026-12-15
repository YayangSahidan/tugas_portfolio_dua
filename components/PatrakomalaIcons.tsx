import type { ReactNode } from "react";
import type { NavIcon } from "@/lib/portfolio";

/**
 * Lima ikon turunan ornamen Batik Patrakomala (Pilar 3 template):
 * garis seragam 1.75px, viewBox 24.
 * - beranda: bunga 4 kelopak + benang sari berujung bulatan
 * - profil:  satu kelopak sebagai bingkai, orang di dalamnya (sama dengan bingkai foto)
 * - pb:      kurung kode mengapit kuncup
 * - cb:      benang sari bercabang = alur analisis
 * - daun:    daun bergelombang seperti isian hijau di kain
 */
const PATHS: Record<NavIcon, ReactNode> = {
  beranda: (
    <>
      <path d="M9.5 12C6.8 10.4 7.21 6.7 9.5 6.7C11.79 6.7 12.2 10.4 9.5 12z" />
      <path d="M11 13.5C12.6 10.8 16.3 11.21 16.3 13.5C16.3 15.79 12.6 16.2 11 13.5z" />
      <path d="M9.5 15C12.2 16.6 11.79 20.3 9.5 20.3C7.21 20.3 6.8 16.6 9.5 15z" />
      <path d="M8 13.5C6.4 16.2 2.7 15.8 2.7 13.5C2.7 11.21 6.4 10.8 8 13.5z" />
      <circle cx="9.5" cy="13.5" r="0.6" />
      <path d="M10.6 12.4L14 9C15.4 7.6 16.6 5.9 17.6 4.2" />
      <circle cx="18.3" cy="3.2" r="1.1" />
      <path d="M10.6 14.6L13.6 17.6C15.4 19.2 17.6 19.7 19.8 19.4" />
      <circle cx="21" cy="19.2" r="1.1" />
    </>
  ),
  profil: (
    <>
      <path d="M12 2.5C7.6 6.2 5 10.2 5 14a7 7 0 0 0 14 0c0-3.8-2.6-7.8-7-11.5z" />
      <circle cx="12" cy="12.2" r="2.4" />
      <path d="M7.9 18.6c.9-2 2.4-3.1 4.1-3.1s3.2 1.1 4.1 3.1" />
    </>
  ),
  pb: (
    <>
      <path d="M8 7.5L3.5 12 8 16.5" />
      <path d="M16 7.5l4.5 4.5-4.5 4.5" />
      <path d="M12 16c-1.7-1.4-2.1-3.5-1.1-5.2.5-.8 1.7-.8 2.2 0 1 1.7.6 3.8-1.1 5.2z" />
    </>
  ),
  cb: (
    <>
      <path d="M5 19C8.5 15 11 10.5 12.5 5.5" />
      <path d="M5 19c3.8-3.2 7.6-6.2 12-8.2" />
      <path d="M5 19c4.4-1.6 8.8-2.6 13.5-2.6" />
      <circle cx="12.8" cy="4.3" r="1.3" />
      <circle cx="18" cy="10.2" r="1.3" />
      <circle cx="19.8" cy="16.4" r="1.3" />
    </>
  ),
  daun: (
    <>
      <path d="M5 19C5 11 10.5 5.5 19 5A2 2 0 0 1 17.96 9.56A2 2 0 0 1 16.04 13.24A2 2 0 0 1 13.24 16.04A2 2 0 0 1 9.56 17.96A2 2 0 0 1 5 19" />
      <path d="M5.5 18.5L15.5 8.5" />
    </>
  ),
};

export function PatrakomalaIcon({ name, className = "h-6 w-6" }: { name: NavIcon; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {PATHS[name]}
    </svg>
  );
}

/** Bentuk kelopak untuk bingkai foto (Pilar 1), dipakai sebagai clip-path objectBoundingBox. */
export const PETAL_FRAME_PATH = "M0.5,0 C0.24,0.13 0.02,0.37 0.02,0.63 C0.02,0.86 0.24,1 0.5,1 C0.76,1 0.98,0.86 0.98,0.63 C0.98,0.37 0.76,0.13 0.5,0 Z";
