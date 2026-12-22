import type { Metadata } from "next";
import { Fragment } from "react";
import { CASES_CB, type CaseStudy } from "@/lib/portfolio";
import { PatrakomalaDivider } from "@/components/PatrakomalaDivider";
import { ActionList, ArtifactFigure, CaseHeader, CaseNote, RepoButton, ResultCards, StarMarker } from "@/components/CaseStudy";

export const metadata: Metadata = { title: "Studi Kasus Case Based" };

/**
 * Satu studi kasus CB. Visual pacing (P13): alur horizontal.
 * Narasi STAR berjalan kiri ke kanan, lalu dua artefak berdampingan (wireframe CB template).
 */
function CbCase({ study, level }: { study: CaseStudy; level: 1 | 2 }) {
  const steps = [
    { letter: "S", title: "Situation", body: <p>{study.situation}</p> },
    { letter: "T", title: "Task", body: <p>{study.task}</p> },
    { letter: "A", title: "Action", body: <ActionList actions={study.actions} /> },
    { letter: "R", title: "Result", body: <ResultCards results={study.results} stacked />, filled: true },
  ];

  return (
    <article id={study.id} className="flex scroll-mt-28 flex-col gap-14 md:gap-10">
      <CaseHeader study={study} level={level} />
      <PatrakomalaDivider />

      <ol aria-label="Narasi STAR" className="grid gap-8 md:grid-cols-2 md:gap-4 xl:grid-cols-4">
        {steps.map((step, i) => (
          <li key={step.letter} className="relative flex flex-col gap-3 rounded-2xl border border-line bg-card p-5">
            <div className="flex items-center gap-3">
              <StarMarker letter={step.letter} filled={step.filled} />
              <h2 className="font-label text-[13px] font-bold text-coral">{step.title}</h2>
              {i < steps.length - 1 && (
                <svg aria-hidden="true" className="ml-auto hidden h-4 w-4 text-muted xl:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14" />
                  <path d="M13 6l6 6-6 6" />
                </svg>
              )}
            </div>
            <div className="text-[15px] leading-relaxed">{step.body}</div>
          </li>
        ))}
      </ol>

      <section aria-label="Artefak visual" className="grid gap-10 md:grid-cols-2 md:gap-6">
        <ArtifactFigure artifact={study.artifacts[0]} aspect="aspect-[4/3]" />
        <ArtifactFigure artifact={study.artifacts[1]} aspect="aspect-[4/3]" />
      </section>

      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap gap-3">
          {study.extraLinks?.map((link) => <RepoButton key={link.href} repo={link} />)}
          <RepoButton repo={study.repo} />
        </div>
        <CaseNote note={study.note} />
      </div>
    </article>
  );
}

/** 04 · Studi Kasus Case Based: dua studi kasus CB berurutan. */
export default function StudiKasusCbPage() {
  return (
    <div className="flex flex-col gap-16">
      {CASES_CB.map((study, i) => (
        <Fragment key={study.id}>
          {i > 0 && <hr className="border-line" />}
          <CbCase study={study} level={i === 0 ? 1 : 2} />
        </Fragment>
      ))}
    </div>
  );
}
