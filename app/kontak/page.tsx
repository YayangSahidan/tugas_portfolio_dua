import type { Metadata } from "next";
import { PROFILE } from "@/lib/portfolio";
import { FlowerBullet } from "@/components/FlowerBullet";
import { CopyEmailButton } from "@/components/CopyEmailButton";

export const metadata: Metadata = { title: "Kontak" };

/** Titik patah baris yang wajar di layar sempit: setelah "@" (email) dan setelah "/" terakhir (URL). */
function softBreak(text: string) {
  const at = text.indexOf("@");
  const cut = at >= 0 ? at + 1 : text.lastIndexOf("/") + 1;
  if (cut <= 0) return text;
  return (
    <>
      {text.slice(0, cut)}
      <wbr />
      {text.slice(cut)}
    </>
  );
}

/** 06 · Call to action & kanal kontak (template Halaman 07, Blok B). Semua ikon kontak tertaut aktif. */
export default function KontakPage() {
  const { email, linkedin, github } = PROFILE.contacts;
  const row = "flex min-h-[76px] min-w-0 items-center gap-3 rounded-2xl border border-line bg-card px-4 py-5 transition-colors hover:border-coral sm:gap-5 sm:px-7";
  return (
    <div className="grid gap-12 lg:grid-cols-12">
      <section className="flex flex-col gap-5 lg:col-span-5">
        <span className="self-start bg-coral px-3 py-1 font-label text-sm font-bold text-ink">KONTAK</span>
        <h1 className="text-5xl font-bold leading-[1.05] md:text-6xl">
          <span className="block">Mari</span>
          <span className="block">terhubung</span>
        </h1>
        <p className="text-[17px] leading-relaxed">
          <span className="text-coral">&gt;</span> {PROFILE.contactStatus}
        </p>
      </section>

      <ul className="flex min-w-0 flex-col gap-5 lg:col-span-7" aria-label="Saluran kontak">
        <li className={row}>
          <FlowerBullet className="h-5 w-5 shrink-0 text-coral" />
          <span className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-6">
            <span className="shrink-0 font-label text-[13px] text-muted sm:w-28 sm:text-[15px]">{email.label}</span>
            <a href={email.href} className="min-w-0 break-words text-[13px] hover:text-coral sm:text-[15px]">
              {softBreak(email.display)}
            </a>
          </span>
          <CopyEmailButton email={email.display} />
        </li>
        {[linkedin, github].map((c) => (
          <li key={c.label}>
            <a href={c.href} target="_blank" rel="noopener noreferrer" className={row}>
              <FlowerBullet className="h-5 w-5 shrink-0 text-coral" />
              <span className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-6">
                <span className="shrink-0 font-label text-[13px] text-muted sm:w-28 sm:text-[15px]">{c.label}</span>
                <span className="min-w-0 break-words text-[13px] sm:text-[15px]">{softBreak(c.display)}</span>
              </span>
              <span aria-hidden="true" className="text-muted">
                ↗
              </span>
            </a>
          </li>
        ))}
        <li className={row}>
          <FlowerBullet className="h-5 w-5 shrink-0 text-coral" />
          <span className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-6">
            <span className="shrink-0 font-label text-[13px] text-muted sm:w-28 sm:text-[15px]">Domisili</span>
            <span className="text-sm sm:text-[15px]">{PROFILE.location}</span>
          </span>
        </li>
      </ul>
    </div>
  );
}
