import Image from "next/image";
import { PETAL_FRAME_PATH } from "@/components/PatrakomalaIcons";

/**
 * Foto berbingkai kelopak Patrakomala (Pilar 1: siluet budaya sebagai bingkai foto).
 * Bentuk yang sama dipakai ikon Profil di header.
 */
export function PetalPhoto({
  src,
  alt,
  clipId,
  className = "w-[240px]",
  sizes = "240px",
  eager = false,
}: {
  src: string;
  alt: string;
  clipId: string;
  className?: string;
  /** Lebar tampil foto yang sebenarnya, supaya browser memilih ukuran file yang pas. */
  sizes?: string;
  /** Muat langsung (tanpa lazy-load). Pengganti prop `priority` yang deprecated di Next.js 16. */
  eager?: boolean;
}) {
  return (
    <div className={`relative aspect-[3/4] ${className}`}>
      <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path d={PETAL_FRAME_PATH} />
          </clipPath>
        </defs>
      </svg>

      {/* Kelopak kedua sedikit bergeser, memberi kedalaman */}
      <svg viewBox="0 0 1 1" preserveAspectRatio="none" className="absolute inset-0 h-full w-full translate-x-3 translate-y-2 text-rust" aria-hidden="true">
        <path d={PETAL_FRAME_PATH} fill="none" stroke="currentColor" strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
      </svg>

      <div className="absolute inset-0 bg-white" style={{ clipPath: `url(#${clipId})` }}>
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover object-[50%_20%]" loading={eager ? "eager" : "lazy"} />
      </div>

      <svg viewBox="0 0 1 1" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full text-coral" aria-hidden="true">
        <path d={PETAL_FRAME_PATH} fill="none" stroke="currentColor" strokeWidth={2} vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  );
}
