import React from "react";

interface FlowerBulletProps {
  className?: string;
}

/**
 * Bullet bunga Patrakomala 4 kelopak (stilisasi motif batik).
 * Kelopak digambar sebagai garis dengan celah dan titik putik di tengah,
 * supaya di ukuran kecil tetap terbaca sebagai bunga, bukan tanda silang.
 */
export function FlowerBullet({ className = "w-4 h-4 text-coral shrink-0" }: FlowerBulletProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <path
        d="M12 10.3C8.7 8.5 9.2 3.4 12 3.4C14.8 3.4 15.3 8.5 12 10.3zM13.7 12C15.5 8.7 20.6 9.2 20.6 12C20.6 14.8 15.5 15.3 13.7 12zM12 13.7C15.3 15.5 14.8 20.6 12 20.6C9.2 20.6 8.7 15.5 12 13.7zM10.3 12C8.5 15.3 3.4 14.8 3.4 12C3.4 9.2 8.5 8.7 10.3 12z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="1.2" fill="currentColor" />
    </svg>
  );
}
