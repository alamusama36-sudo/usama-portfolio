import { LuBriefcase, LuConstruction, LuRuler, LuLandmark, LuMapPin } from "react-icons/lu";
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
            title="Site experience"
            kicker="From field training to live-project coordination, with a focus on sound execution."
          />
        </Reveal>

        <div className="relative">
          {/* Vertical timeline rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-[19px] top-4 hidden w-px bg-line sm:block"
          />

          <div className="space-y-5">
            {experience.map((job, i) => {
              const Icon = jobIcons[i % jobIcons.length];
              const isCurrent = /present/i.test(job.period);
              return (
                <Reveal key={`${job.period}-${job.org}`} delay={i * 0.08}>
                  <div className="group relative sm:pl-14">
                    {/* Timeline node dot */}
                    <span
                      aria-hidden="true"
                      className={`absolute left-[13px] top-9 hidden h-3.5 w-3.5 items-center justify-center rounded-full border-2 sm:flex ${
                        isCurrent
                          ? "border-amber bg-amber shadow-[0_0_12px_rgba(194,239,133,0.65)]"
                          : "border-line bg-canvas transition-colors group-hover:border-amber"
                      }`}
                    >
                      {isCurrent && (
                        <span className="h-3.5 w-3.5 animate-ping rounded-full bg-amber opacity-50" />
                      )}
                    </span>

                    <article
                      className={`rounded-2xl border bg-card p-6 shadow-card transition-all duration-300 group-hover:-translate-y-0.5 sm:p-7 ${
                        isCurrent
                          ? "border-amber/40 hover:border-amber/70"
                          : "border-line hover:border-amber/40"
                      }`}
                    >
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                        <div className="flex items-start gap-4">
                          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-soft text-amber-deep">
                            <Icon size={20} aria-hidden="true" />
                          </span>
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2.5">
                              <h3 className="font-display text-xl font-semibold text-ink sm:text-2xl">
                                {job.role}
                              </h3>
                              {isCurrent && (
                                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber/35 bg-amber-soft px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-amber-deep">
                                  <span className="h-1.5 w-1.5 rounded-full bg-amber" aria-hidden="true" />
                                  Current
                                </span>
                              )}
                            </div>
                            <p className="mt-1 text-sm font-medium text-slate sm:text-base">
                              {job.org}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 sm:flex-col sm:items-end sm:gap-1.5">
                          <span className="inline-flex rounded-full border border-line bg-canvas/80 px-3 py-1 font-mono text-[11px] font-medium text-amber-deep">
                            {job.period}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs text-slate">
                            <LuMapPin size={12} aria-hidden="true" />
                            {job.place}
                          </span>
                        </div>
                      </div>

                      <ul className="mt-5 max-w-3xl space-y-2 border-t border-line/70 pt-4 text-sm text-slate sm:text-[15px]">
                        {job.points.map((p) => (
                          <li key={p} className="flex gap-3">
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-deep"
                              aria-hidden="true"
                            />
                            <span className="leading-relaxed">{p}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
