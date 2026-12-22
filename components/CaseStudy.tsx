import Image from "next/image";
import type { ReactNode } from "react";
import type { CaseArtifact, CaseStudy } from "@/lib/portfolio";
import { FlowerBullet } from "@/components/FlowerBullet";

/** Zona header proyek (15%): badge, judul berorientasi solusi, mata kuliah, tahun, peran, tech stack. */
export function CaseHeader({ study, level = 1 }: { study: CaseStudy; level?: 1 | 2 }) {
  const Heading = level === 1 ? "h1" : "h2";
  return (
    <section className="flex flex-col gap-3.5">
      <span className="self-start bg-coral px-3 py-1 font-label text-sm font-bold text-ink">{study.badge}</span>
      <Heading className="text-3xl font-bold leading-tight md:text-[40px]">{study.title}</Heading>
      <p className="font-label text-[15px] text-muted">
        {study.course} · {study.year} · {study.role}
      </p>
      <div className="flex flex-wrap items-center gap-2.5">
        <span className="font-label text-[13px] text-muted">_{study.toolsLabel.toLowerCase()}</span>
        {study.tools.map((tool) => (
          <span key={tool} className="rounded-full border-[1.5px] border-sage bg-sage px-3.5 py-1 text-[13px] font-bold text-ink">
            {tool}
          </span>
        ))}
      </div>
    </section>
  );
}

/** Penanda komponen STAR berbentuk kelopak (satu sudut lancip) = ikon budaya sebagai penanda STAR. */
export function StarMarker({ letter, filled = false }: { letter: string; filled?: boolean }) {
  return (
    <span
      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-[16px_16px_16px_3px] border-[1.5px] font-label font-bold text-ink ${filled ? "border-coral bg-coral" : "border-sage bg-sage"}`}
      aria-hidden="true"
    >
      {letter}
    </span>
  );
}

export function StarRow({ letter, title, filled, children }: { letter: string; title: string; filled?: boolean; children: ReactNode }) {
  return (
    <div className="flex gap-3.5">
      <StarMarker letter={letter} filled={filled} />
      <div className="min-w-0 flex-1">
        <h2 className="font-label text-[13px] font-bold text-coral">{title}</h2>
        <div className="mt-1.5 text-[15px] leading-relaxed">{children}</div>
      </div>
    </div>
  );
}

export function ActionList({ actions }: { actions: CaseStudy["actions"] }) {
  return (
    <ul className="flex flex-col gap-2.5">
      {actions.map((action, i) => (
        <li key={i} className="flex items-start gap-2.5">
          <FlowerBullet className="mt-1 h-4 w-4 shrink-0 text-coral" />
          <span>
            <strong className="font-bold">{action.lead}</strong> {action.text}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function ResultCards({ results, stacked = false }: { results: CaseStudy["results"]; stacked?: boolean }) {
  // stacked: untuk kolom sempit (alur horizontal CB), kartu disusun ke bawah di layar lebar
  // HP: kartu bertumpuk supaya label tidak terpotong; layar sedang: berjajar
  const row = results.length >= 3 ? "sm:grid-cols-3" : "sm:grid-cols-2";
  const cols = stacked ? `grid-cols-1 ${row} lg:grid-cols-1` : `grid-cols-1 ${row}`;
  return (
    <div className={`grid gap-3 ${cols}`}>
      {results.map((r, i) => (
        <div key={i} className="flex flex-col gap-1 rounded-xl border border-coral bg-coral p-3.5 text-ink">
          <span className="text-2xl font-bold md:text-[28px]">{r.value}</span>
          <span className="break-words font-label text-[13px] leading-snug">{r.label}</span>
        </div>
      ))}
    </div>
  );
}

/** Artefak visual: kartu putih (P13: latar putih untuk diagram teknis), nomor gambar berurutan. */
export function ArtifactFigure({ artifact, aspect = "aspect-[16/8]" }: { artifact: CaseArtifact; aspect?: string }) {
  return (
    <figure className="flex flex-col gap-2.5">
      {artifact.table ? (
        <div className="overflow-x-auto rounded-xl border border-line bg-card">
          <table className="w-full min-w-[560px] border-collapse text-left text-[13px] leading-snug">
            <thead>
              <tr className="border-b border-line">
                {artifact.table.columns.map((col) => (
                  <th key={col} scope="col" className="px-3 py-2.5 font-label font-bold text-coral">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {artifact.table.rows.map((row, i) => (
                <tr key={i} className="border-b border-line/60 last:border-0 odd:bg-ink/40">
                  {row.map((cell, j) => {
                    const last = j === row.length - 1;
                    const tone = last ? (cell === "Normal" || cell === "Lulus" ? "font-bold text-sage" : "font-bold text-coral") : j === 0 ? "text-muted" : "";
                    return (
                      <td key={j} className={`px-3 py-2 align-top ${tone}`}>
                        {cell}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : artifact.src ? (
        <a href={artifact.src} target="_blank" rel="noopener noreferrer" className="block rounded-xl bg-white p-2 transition-shadow hover:shadow-[0_0_0_2px_#f4664b] focus-visible:outline-2 focus-visible:outline-coral" aria-label={`Buka ${artifact.figure} ukuran penuh`}>
          <Image src={artifact.src} alt={`${artifact.figure}: ${artifact.caption}`} width={artifact.width ?? 1600} height={artifact.height ?? 900} sizes="(max-width: 1024px) 92vw, 640px" className="h-auto w-full rounded-md" />
        </a>
      ) : (
        <div className={`flex w-full items-center justify-center rounded-xl bg-white p-4 text-center text-[15px] text-line ${aspect}`}>
          <span>
            {artifact.placeholder}
            <span className="mt-1 block font-label text-xs text-[#6e715f]">[taruh gambar di /public/images, isi src di lib/portfolio.ts]</span>
          </span>
        </div>
      )}
      <figcaption className="font-label text-[13px] text-muted">
        <b className="text-cream">{artifact.figure}</b> · {artifact.caption}
      </figcaption>
    </figure>
  );
}

export function RepoButton({ repo }: { repo: CaseStudy["repo"] }) {
  // Template: tautan repositori dicantumkan "bila tersedia". Tanpa link, tombol tidak ditampilkan.
  if (!repo.href) return null;
  return (
    <a
      href={repo.href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2.5 self-start rounded-full border-[1.5px] border-coral bg-coral px-5 py-3 text-sm font-bold text-ink transition-colors hover:bg-transparent hover:text-coral focus-visible:outline-2 focus-visible:outline-coral"
    >
      {repo.label}
      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 17L17 7" />
        <path d="M8 7h9v9" />
      </svg>
    </a>
  );
}

/** Catatan keterbatasan karya (mis. belum diimplementasikan). */
export function CaseNote({ note }: { note?: string }) {
  if (!note) return null;
  return <p className="font-label text-[13px] leading-relaxed text-muted">{note}</p>;
}
