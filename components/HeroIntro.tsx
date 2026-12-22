"use client";

import { useEffect, useState, type ReactNode } from "react";
import { waitForReveal } from "@/lib/page-reveal";

/**
 * Animasi pembuka Beranda.
 * 1. "_Halo, saya" lalu nama diketik satu per satu.
 * 2. Setelah nama selesai, peran diketik, dihapus, lalu diketik lagi tanpa henti.
 * 3. Tagline muncul perlahan (fade) bersamaan dengan ketikan peran pertama.
 * 4. Badge muncul paling awal; kontak lalu tombol muncul bergantian setelah tagline.
 *    Badge memakai animasi CSS murni (kelas hero-badge di globals.css), jadi langsung tampil
 *    tanpa menunggu JavaScript selesai dimuat. Saat transisi halaman berjalan, animasinya ditahan.
 *
 * Teks utuh selalu ada untuk pembaca layar dan mesin pencari (sr-only).
 * Huruf yang belum diketik tetap memakan tempat (invisible), jadi tata letak tidak bergeser.
 * Pengguna yang mengaktifkan "kurangi gerakan" langsung melihat teks utuh tanpa animasi.
 */

const SPEED = {
  startDelay: 400,
  hello: 60,
  name: 90,
  roleType: 55,
  roleDelete: 25,
  roleHold: 2200,
  roleGap: 500,
};

type Phase = "idle" | "hello" | "name" | "role" | "static";

function TypedText({ text, count, caret, blink }: { text: string; count: number; caret: boolean; blink?: boolean }) {
  return (
    <span aria-hidden="true">
      {text.slice(0, count)}
      {caret && (
        <span className="relative inline-block w-0">
          <span className={`absolute bottom-[0.1em] left-[0.05em] h-[1em] w-[0.12em] bg-coral ${blink ? "caret-blink" : ""}`} />
        </span>
      )}
      <span className="invisible">{text.slice(count)}</span>
    </span>
  );
}

/** Kelas "muncul perlahan": tersembunyi (dan tidak bisa diklik/di-Tab) sampai gilirannya. */
function reveal(shown: boolean, duration: string, delay = "") {
  return `hero-reveal transition-[opacity,transform,visibility] ease-out motion-reduce:transition-none ${duration} ${shown ? `visible translate-y-0 opacity-100 ${delay}` : "invisible translate-y-3 opacity-0"}`;
}

export function HeroIntro({
  hello,
  firstName,
  lastName,
  role,
  tagline,
  badge,
  contacts,
  actions,
}: {
  hello: string;
  firstName: string;
  lastName: string;
  role: string;
  tagline: string;
  badge?: ReactNode;
  contacts?: ReactNode;
  actions?: ReactNode;
}) {
  const [phase, setPhase] = useState<Phase>("idle");
  const [helloCount, setHelloCount] = useState(0);
  const [nameCount, setNameCount] = useState(0);
  const [roleCount, setRoleCount] = useState(0);
  const [roleHolding, setRoleHolding] = useState(false);
  const [taglineShown, setTaglineShown] = useState(false);

  const nameLength = firstName.length + lastName.length;

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cancelled = false;

    if (reduce) {
      // State diatur lewat microtask, bukan langsung di badan effect (aturan react-hooks/set-state-in-effect)
      queueMicrotask(() => {
        if (cancelled) return;
        setHelloCount(hello.length);
        setNameCount(nameLength);
        setRoleCount(role.length);
        setTaglineShown(true);
        setPhase("static");
      });
      return () => {
        cancelled = true;
      };
    }

    // Next.js menyimpan halaman yang ditinggalkan (React Activity). Saat Beranda dibuka lagi,
    // mulai dari kosong supaya teks tidak tampil utuh lalu menghilang.
    queueMicrotask(() => {
      if (cancelled) return;
      setPhase("idle");
      setHelloCount(0);
      setNameCount(0);
      setRoleCount(0);
      setTaglineShown(false);
    });

    let timer: ReturnType<typeof setTimeout> | undefined;
    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        timer = setTimeout(resolve, ms);
      });

    async function type(length: number, speed: number, set: (n: number) => void) {
      for (let i = 1; i <= length; i++) {
        if (cancelled) return;
        set(i);
        await wait(speed);
      }
    }

    async function run() {
      // Datang dari halaman lain: tunggu sampai pecahan halaman lama habis dan Beranda terlihat
      await waitForReveal();
      if (cancelled) return;
      // Jeda awal yang sama seperti sebelumnya: badge (CSS) muncul dulu, lalu ketikan dimulai
      await wait(150 + SPEED.startDelay);
      if (cancelled) return;

      setPhase("hello");
      await type(hello.length, SPEED.hello, setHelloCount);
      await wait(300);
      if (cancelled) return;

      setPhase("name");
      await type(nameLength, SPEED.name, setNameCount);
      await wait(350);
      if (cancelled) return;

      setPhase("role");
      setTaglineShown(true);
      while (!cancelled) {
        setRoleHolding(false);
        await type(role.length, SPEED.roleType, setRoleCount);
        if (cancelled) return;
        setRoleHolding(true);
        await wait(SPEED.roleHold);
        setRoleHolding(false);
        for (let i = role.length - 1; i >= 0 && !cancelled; i--) {
          setRoleCount(i);
          await wait(SPEED.roleDelete);
        }
        setRoleHolding(true);
        await wait(SPEED.roleGap);
      }
    }

    run();
    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
    };
  }, [hello, nameLength, role]);

  const firstCount = Math.min(nameCount, firstName.length);
  const lastCount = Math.max(0, nameCount - firstName.length);
  const typingFirst = phase === "name" && nameCount < firstName.length;

  return (
    <>
      {badge && <div className="hero-badge self-start">{badge}</div>}

      <div className="flex flex-col gap-3">
        <p className="text-[17px] text-muted">
          <span className="sr-only">{hello}</span>
          <TypedText text={hello} count={helloCount} caret={phase === "hello"} />
        </p>
        <h1 className="text-5xl font-bold leading-[1.05] md:text-7xl">
          <span className="sr-only">
            {firstName} {lastName}
          </span>
          <span className="block">
            <TypedText text={firstName} count={firstCount} caret={typingFirst} />
          </span>
          <span className="block">
            <TypedText text={lastName} count={lastCount} caret={phase === "name" && !typingFirst} />
          </span>
        </h1>
      </div>

      <p className="text-xl text-coral md:text-2xl">
        <span className="sr-only">&gt; {role}</span>
        <span aria-hidden="true" className={phase === "role" || phase === "static" ? "" : "opacity-0"}>&gt; </span>
        <TypedText text={role} count={roleCount} caret={phase === "role"} blink={roleHolding} />
      </p>

      <p className={`max-w-[52ch] text-[17px] leading-relaxed ${reveal(taglineShown, "duration-[1400ms]")}`}>{tagline}</p>

      {contacts && <div className={reveal(taglineShown, "duration-[900ms]", "delay-[350ms]")}>{contacts}</div>}
      {actions && <div className={reveal(taglineShown, "duration-[900ms]", "delay-[650ms]")}>{actions}</div>}

      {/* Tanpa JavaScript semua bagian tetap terlihat */}
      <noscript>
        <style>{`.hero-reveal{opacity:1!important;visibility:visible!important;transform:none!important}`}</style>
      </noscript>
    </>
  );
}
