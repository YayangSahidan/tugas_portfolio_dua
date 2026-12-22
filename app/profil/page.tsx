import type { Metadata } from "next";
import { COMPETENCY, PROFILE } from "@/lib/portfolio";
import { PatrakomalaIcon } from "@/components/PatrakomalaIcons";
import { FlowerBullet } from "@/components/FlowerBullet";
import { PatrakomalaDivider } from "@/components/PatrakomalaDivider";

export const metadata: Metadata = { title: "Profil & Kompetensi" };

/** 02 · Profil eksekutif & matriks kompetensi (template Halaman 02). Profil: 2 kolom simetris. */
export default function ProfilPage() {
  return (
    <div className="flex flex-col gap-12 md:gap-8">
      <header className="flex flex-col gap-3">
        <span className="self-start bg-coral px-3 py-1 font-label text-sm font-bold text-ink">PROFIL EKSEKUTIF</span>
        <h1 className="text-3xl font-bold md:text-[40px]">Profil &amp; Kompetensi</h1>
      </header>

      {/* Blok A: ringkasan eksekutif 3–4 kalimat */}
      <section className="rounded-2xl border border-line bg-card p-6 md:p-8">
        <h2 className="font-label text-[13px] font-bold text-coral">_ringkasan eksekutif</h2>
        <p className="mt-3 max-w-[75ch] text-[17px] leading-relaxed">{PROFILE.executiveSummary.join(" ")}</p>
      </section>

      <PatrakomalaDivider />

      {/* Blok B1 Technical & B2 Analytical, Blok C: ikon budaya sebagai penanda kategori */}
      <div className="grid gap-10 md:grid-cols-2 md:gap-6">
        {COMPETENCY.map((block) => (
          <section key={block.title} className="rounded-2xl border border-line bg-card p-6 md:p-8">
            <h2 className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border-[1.5px] border-coral bg-coral text-ink">
                <PatrakomalaIcon name={block.icon} />
              </span>
              <span className="text-xl font-bold">{block.title}</span>
            </h2>
            <div className="mt-5 flex flex-col gap-5">
              {block.groups.map((group) => (
                <div key={group.label}>
                  <p className="font-label text-[13px] text-muted">_{group.label.toLowerCase()}</p>
                  <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-2 text-[15px]">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <FlowerBullet className="h-4 w-4 shrink-0 text-coral" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
