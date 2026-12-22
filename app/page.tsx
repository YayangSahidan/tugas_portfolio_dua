import Link from "next/link";
import { PROFILE } from "@/lib/portfolio";
import { HeroIntro } from "@/components/HeroIntro";
import { ShatterPhoto } from "@/components/ShatterPhoto";
import { PatrakomalaSvg } from "@/components/PatrakomalaSvg";
import { FlowerBullet } from "@/components/FlowerBullet";

/** 01 · Sampul & identitas (template Halaman 01). */
export default function BerandaPage() {
  const { email, linkedin, github } = PROFILE.contacts;
  return (
    <div className="grid items-center gap-12 lg:grid-cols-12">
      <section className="flex flex-col gap-6 lg:col-span-7">
        <HeroIntro
          hello="_Halo, saya"
          firstName="Yayang"
          lastName="Sahidan"
          role={PROFILE.role}
          tagline={PROFILE.tagline}
          badge={<span className="block bg-coral px-3 py-1 font-label text-sm font-bold text-ink">PORTOFOLIO DIGITAL • {PROFILE.portfolioYear}</span>}
          contacts={
            <ul className="flex flex-wrap gap-x-6 gap-y-2 font-label text-[15px]" aria-label="Kontak cepat">
              {[email, linkedin, github].map((c) => (
                <li key={c.label} className="flex items-center gap-2">
                  <FlowerBullet className="h-4 w-4 text-coral" />
                  <a href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined} className="text-cream underline-offset-4 hover:text-coral hover:underline">
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
          }
          actions={
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/karya-pb" className="rounded-full bg-coral px-6 py-3 text-sm font-bold text-ink transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral">
                Lihat Karya PB →
              </Link>
              <Link href="/profil" className="rounded-full border-[1.5px] border-cream px-6 py-3 text-sm font-bold transition-colors hover:border-coral hover:text-coral focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral">
                Profil &amp; kompetensi
              </Link>
            </div>
          }
        />
      </section>

      <section className="relative flex flex-col items-center gap-5 lg:col-span-5" aria-label="Foto profil">
        <PatrakomalaSvg className="pointer-events-none absolute -top-6 left-1/2 w-[420px] max-w-full -translate-x-1/2 text-rust opacity-40" strokeWidth={9} />
        <ShatterPhoto src={PROFILE.profileImage} alt="Foto Yayang Sahidan dalam bingkai kelopak Patrakomala" clipId="petal-cover" className="w-[240px] md:w-[290px]" sizes="(max-width: 767px) 240px, 290px" />
        <div className="relative flex flex-col items-center gap-1.5 text-center font-label text-[13px] text-muted">
          <p>
            <span className="text-coral">&gt;</span> {PROFILE.batikNote}
          </p>
          <span className="mt-1 flex gap-1" aria-hidden="true">
            <span className="h-3 w-3 rounded-full border border-line bg-ink" />
            <span className="h-3 w-3 rounded-full bg-coral" />
            <span className="h-3 w-3 rounded-full bg-sage" />
          </span>
          <p className="max-w-[40ch]">{PROFILE.paletteNote}</p>
          <p className="max-w-[40ch]">{PROFILE.iconNote}</p>
        </div>
      </section>
    </div>
  );
}
