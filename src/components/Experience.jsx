import { LuBriefcase, LuConstruction, LuRuler, LuLandmark } from "react-icons/lu";
import SectionHeading from "./SheetHeading.jsx";
import Reveal from "./Reveal.jsx";
import { experience } from "../data.js";

const jobIcons = [LuConstruction, LuLandmark, LuRuler];

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-24">
      <div className="mx-auto max-w-[88rem] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
        <Reveal>
          <SectionHeading
            icon={LuBriefcase}
            title="Site Experience"
            kicker="Trainee roles on live construction projects: supervision, estimation and quality control"
          />
        </Reveal>
        <div className="space-y-5">
          {experience.map((job, i) => {
            const Icon = jobIcons[i % jobIcons.length];
            return (
              <Reveal key={job.period} delay={i * 0.08}>
                <article className="group rounded-2xl border border-line bg-card p-6 shadow-card transition-colors hover:border-amber/40 sm:p-8">
                  <div className="flex flex-col gap-5 sm:flex-row sm:gap-7">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-soft text-amber-deep">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-amber-deep">{job.period}</p>
                      <h3 className="mt-1 font-display text-xl font-semibold text-ink sm:text-2xl">
                        {job.role}
                      </h3>
                      <p className="mt-0.5 text-slate">
                        {job.org} · {job.place}
                      </p>
                      <ul className="mt-4 max-w-2xl space-y-2 text-slate">
                        {job.points.map((p) => (
                          <li key={p} className="flex gap-3">
                            <span
                              className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-deep"
                              aria-hidden="true"
                            />
                            <span className="leading-relaxed">{p}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
