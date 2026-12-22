import { PROFILE } from "@/lib/portfolio";
import { PatrakomalaBorderStrip } from "@/components/PatrakomalaSvg";

/** Footer template: nama • Prodi SI, plus kontak satu klik dan kanal repositori di setiap halaman. */
export function SiteFooter() {
  const { email, linkedin } = PROFILE.contacts;
  const repo = PROFILE.repository;
  const link = "rounded-sm transition-colors hover:text-coral focus-visible:outline-2 focus-visible:outline-coral";
  return (
    <footer>
      {/* Pita tepi kain yang sama dengan bawah header: membingkai halaman atas dan bawah */}
      <div className="bg-coral">
        <PatrakomalaBorderStrip count={40} className="text-ink" />
      </div>
      <div className="mx-auto flex w-full max-w-[1280px] flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 py-5 font-label text-[13px] text-muted md:px-12">
        <span>
          {PROFILE.fullName} • {PROFILE.program}
        </span>
        <span className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <a href={email.href} className={`${link} text-cream`}>
            {email.display}
          </a>
          <a href={linkedin.href} target="_blank" rel="noopener noreferrer" className={`${link} text-cream`}>
            LinkedIn
          </a>
          <span>
            Repositori:{" "}
            <a href={repo.href} target="_blank" rel="noopener noreferrer" className={`${link} break-words text-sage`}>
              {/* Titik patah setelah "/" terakhir: alamat repo panjang tetap muat di HP kecil */}
              {repo.display.slice(0, repo.display.lastIndexOf("/") + 1)}
              <wbr />
              {repo.display.slice(repo.display.lastIndexOf("/") + 1)}
            </a>
          </span>
        </span>
      </div>
    </footer>
  );
}
