import type { Metadata } from "next";
import { CASE_PB } from "@/lib/portfolio";
import { PatrakomalaDivider } from "@/components/PatrakomalaDivider";
import { ActionList, ArtifactFigure, CaseHeader, RepoButton, ResultCards, StarRow } from "@/components/CaseStudy";

export const metadata: Metadata = { title: "Karya Project Based" };

/** 03 · Studi kasus Project Based: grid 12 kolom, STAR di kiri (5), artefak di kanan (7). */
export default function KaryaPbPage() {
  const study = CASE_PB;
  return (
    <div className="flex flex-col gap-10">
      <CaseHeader study={study} />
      <PatrakomalaDivider />

      <div className="grid gap-10 lg:grid-cols-12 lg:gap-6">
        <section aria-label="Narasi STAR" className="flex flex-col gap-6 lg:col-span-5">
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

        <section aria-label="Artefak visual" className="flex flex-col gap-6 lg:col-span-7">
          <ArtifactFigure artifact={study.artifacts[0]} />
          <ArtifactFigure artifact={study.artifacts[1]} />
          <RepoButton repo={study.repo} />
        </section>
      </div>
    </div>
  );
}
