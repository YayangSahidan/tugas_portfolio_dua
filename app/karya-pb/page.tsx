import type { Metadata } from "next";
import { Fragment } from "react";
import { CASES_PB, type CaseStudy } from "@/lib/portfolio";
import { PatrakomalaDivider } from "@/components/PatrakomalaDivider";
import { ActionList, ArtifactFigure, CaseHeader, CaseNote, RepoButton, ResultCards, StarRow } from "@/components/CaseStudy";

export const metadata: Metadata = { title: "Karya Project Based" };

/** Satu karya PB: grid 12 kolom, STAR di kiri (5), artefak di kanan (7). */
function PbCase({ study, level }: { study: CaseStudy; level: 1 | 2 }) {
  return (
    <article id={study.id} className="flex scroll-mt-28 flex-col gap-10">
      <CaseHeader study={study} level={level} />
      <PatrakomalaDivider />

      <div className="grid gap-10 lg:grid-cols-12 lg:gap-6">
        <section aria-label="Narasi STAR" className="flex min-w-0 flex-col gap-6 lg:col-span-5">
          <StarRow letter="S" title="Situation">
            <p>{study.situation}</p>
          </StarRow>
          <StarRow letter="T" title="Task">
            <p>{study.task}</p>
          </StarRow>
          <StarRow letter="A" title="Action">
            <ActionList actions={study.actions} />
          </StarRow>
          <StarRow letter="R" title="Result" filled>
            <ResultCards results={study.results} />
          </StarRow>
        </section>

        <section aria-label="Artefak visual" className="flex min-w-0 flex-col gap-6 lg:col-span-7">
          <ArtifactFigure artifact={study.artifacts[0]} />
          <ArtifactFigure artifact={study.artifacts[1]} />
          <RepoButton repo={study.repo} />
          <CaseNote note={study.note} />
        </section>
      </div>
    </article>
  );
}

/** 03 · Karya Project Based: dua karya PB berurutan. */
export default function KaryaPbPage() {
  return (
    <div className="flex flex-col gap-16">
      {CASES_PB.map((study, i) => (
        <Fragment key={study.id}>
          {i > 0 && <hr className="border-line" />}
          <PbCase study={study} level={i === 0 ? 1 : 2} />
        </Fragment>
      ))}
    </div>
  );
}
