import { FlowerBullet } from "@/components/FlowerBullet";

/**
 * Garis pemisah bagian bermotif Patrakomala (Pilar 1 template: siluet budaya
 * sebagai bingkai foto dan garis pemisah bagian). Dekoratif, dilewati pembaca layar.
 */
export function PatrakomalaDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 text-rust ${className}`} aria-hidden="true">
      <span className="h-px flex-1 bg-line" />
      <FlowerBullet className="h-3.5 w-3.5 shrink-0 text-rust" />
      <FlowerBullet className="h-5 w-5 shrink-0 text-coral" />
      <FlowerBullet className="h-3.5 w-3.5 shrink-0 text-rust" />
      <span className="h-px flex-1 bg-line" />
    </div>
  );
}
