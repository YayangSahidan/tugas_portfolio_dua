"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment, useEffect, useId, useRef, useState } from "react";
import { NAV_ITEMS, PAGES, PROFILE } from "@/lib/portfolio";
import { PatrakomalaIcon } from "@/components/PatrakomalaIcons";
import { FlowerBullet } from "@/components/FlowerBullet";

/**
 * Header dengan icon bar 5 ikon Patrakomala (template Prodi SI: icon bar di bilah atas setiap halaman).
 * Ikon daun langsung menuju halaman Kontak (halaman Sertifikasi dihapus).
 */
export function SiteHeader() {
  const pathname = usePathname();
  const page = PAGES.find((p) => p.href === pathname) ?? PAGES[0];
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLLIElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const menuId = useId();

  // Tutup menu setiap kali halaman berganti (termasuk tombol Back browser)
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMenuOpen(false);
  }

  useEffect(() => {
    if (!menuOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink/95 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-[1280px] items-center justify-center px-4 py-3 md:px-12 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-6">
        <Link href="/" className="hidden items-center gap-3 justify-self-start rounded-md lg:flex focus-visible:outline-2 focus-visible:outline-coral" aria-label={`${PROFILE.fullName}, ke Beranda`}>
          <PatrakomalaIcon name="beranda" className="h-7 w-7 text-coral" />
          <span className="flex flex-col leading-tight">
            <span className="text-[15px] font-bold text-cream">{PROFILE.fullName}</span>
            <span className="font-label text-xs text-muted">&lt;/&gt; Sistem Informasi</span>
          </span>
        </Link>

        <nav aria-label="Navigasi utama" className="w-full lg:w-auto">
          <ul className="flex items-start justify-between gap-1 sm:justify-center sm:gap-4">
            {NAV_ITEMS.map((item) => {
              const isActive = page.tab === item.id;
              const box = `flex h-11 w-11 items-center justify-center rounded-xl border-[1.5px] transition-colors ${
                isActive ? "border-coral bg-coral text-ink" : "border-line text-muted group-hover:border-coral group-hover:text-coral"
              }`;
              const label = `font-label text-[11px] font-bold leading-tight text-center ${isActive ? "text-coral" : "text-muted group-hover:text-coral"}`;

              if (item.menu) {
                return (
                  <li key={item.id} ref={menuRef} className="relative">
                    <button
                      ref={buttonRef}
                      type="button"
                      aria-haspopup="true"
                      aria-expanded={menuOpen}
                      aria-controls={menuId}
                      onClick={() => setMenuOpen((v) => !v)}
                      className="group flex min-w-[64px] cursor-pointer flex-col items-center gap-1.5 rounded-lg focus-visible:outline-2 focus-visible:outline-coral"
                    >
                      <span className={`${box} ${menuOpen && !isActive ? "border-coral text-coral" : ""}`}>
                        <PatrakomalaIcon name={item.icon} />
                      </span>
                      <span className={`${label} flex items-center gap-1`}>
                        {item.label}
                        <svg viewBox="0 0 24 24" className={`h-3 w-3 transition-transform ${menuOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M6 9l6 6 6-6" />
                        </svg>
                      </span>
                    </button>

                    {menuOpen && (
                      <div id={menuId} className="absolute right-0 top-full z-50 mt-3 w-[264px] rounded-2xl border border-line bg-page p-2 shadow-[0_14px_36px_rgba(0,0,0,0.5)] lg:left-1/2 lg:right-auto lg:-translate-x-1/2">
                        {item.menu.map((entry, i) => (
                          <Fragment key={entry.href}>
                            {i > 0 && <div className="mx-2 my-1 h-px bg-line" aria-hidden="true" />}
                            <Link
                              href={entry.href}
                              onClick={() => setMenuOpen(false)}
                              aria-current={pathname === entry.href ? "page" : undefined}
                              className={`flex items-start gap-3 rounded-xl px-3 py-3 transition-colors hover:bg-card focus-visible:outline-2 focus-visible:outline-coral ${pathname === entry.href ? "bg-card" : ""}`}
                            >
                              <FlowerBullet className="mt-0.5 h-4 w-4 shrink-0 text-coral" />
                              <span className="flex flex-col gap-0.5">
                                <span className="text-sm font-bold text-cream">{entry.label}</span>
                                <span className="font-label text-xs text-muted">{entry.description}</span>
                              </span>
                            </Link>
                          </Fragment>
                        ))}
                      </div>
                    )}
                  </li>
                );
              }

              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className="group flex min-w-[56px] flex-col items-center gap-1.5 rounded-lg focus-visible:outline-2 focus-visible:outline-coral"
                  >
                    <span className={box}>
                      <PatrakomalaIcon name={item.icon} />
                    </span>
                    <span className={label}>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden flex-col items-end justify-self-end text-right leading-tight lg:flex">
          <span className="font-label text-xs text-muted">Halaman</span>
          <span className="text-[15px] font-bold text-cream">
            <span className="text-coral">{page.code}</span> · {page.title}
          </span>
        </div>
      </div>
    </header>
  );
}
