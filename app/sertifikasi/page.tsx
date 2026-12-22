import type { Metadata } from "next";
import Image from "next/image";
import { ACTIVITIES, CERT_FOLDER, CERTIFICATIONS } from "@/lib/portfolio";
import { FlowerBullet } from "@/components/FlowerBullet";
import { RepoButton } from "@/components/CaseStudy";
import { PatrakomalaDivider } from "@/components/PatrakomalaDivider";

export const metadata: Metadata = { title: "Sertifikasi" };

/** 05 · Sertifikasi (template: Sertifikasi & Kontak). Sertifikat pelatihan di atas, kegiatan TI di bawah. */
export default function SertifikasiPage() {
  return (
    <div className="flex flex-col gap-12 md:gap-10">
      <header className="flex flex-col gap-3">
        <span className="self-start bg-coral px-3 py-1 font-label text-sm font-bold text-ink">SERTIFIKASI</span>
        <h1 className="text-3xl font-bold md:text-[40px]">Sertifikasi &amp; Pengembangan Diri</h1>
      </header>

      <section aria-label="Sertifikat pelatihan" className="grid gap-8 md:grid-cols-3 md:gap-6">
        {CERTIFICATIONS.map((c) => (
          <article key={c.title} className="flex min-w-0 flex-col gap-4 rounded-2xl border border-line bg-card p-4">
            <a href={c.src} target="_blank" rel="noopener noreferrer" className="block rounded-xl bg-white p-1.5 transition-shadow hover:shadow-[0_0_0_2px_#f4664b] focus-visible:outline-2 focus-visible:outline-coral" aria-label={`Buka sertifikat ${c.title} ukuran penuh`}>
              <Image src={c.src} alt={`Sertifikat ${c.title} atas nama Yayang Sahidan`} width={c.width} height={c.height} sizes="(max-width: 767px) 92vw, 380px" className="aspect-[1400/1082] h-auto w-full rounded-md object-contain" />
            </a>
            <div className="flex flex-col gap-1.5 px-1 pb-1">
              <h2 className="text-lg font-bold leading-snug">{c.title}</h2>
              <p className="font-label text-[13px] text-sage">{c.issuer}</p>
              <p className="font-label text-[13px] text-muted">
                {c.date}
                {c.credential && <> · {c.credential}</>}
              </p>
              {c.detail && <p className="font-label text-[13px] text-muted">{c.detail}</p>}
            </div>
          </article>
        ))}
      </section>

      <RepoButton repo={CERT_FOLDER} />

      <PatrakomalaDivider />

      <section aria-labelledby="kegiatan" className="flex flex-col gap-4">
        <h2 id="kegiatan" className="font-label text-[13px] font-bold text-coral">
          _seminar &amp; kegiatan TI
        </h2>
        <ul className="grid gap-3 md:grid-cols-2">
          {ACTIVITIES.map((a) => (
            <li key={a.name} className="flex min-w-0 items-start gap-3 rounded-xl border border-line bg-card p-4">
              <FlowerBullet className="mt-1 h-4 w-4 shrink-0 text-coral" />
              <span className="flex min-w-0 flex-col gap-1">
                <span className="text-[15px] font-bold leading-snug">{a.name}</span>
                <span className="font-label text-[13px] text-muted">
                  {a.role} · {a.organizer} · {a.date}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
