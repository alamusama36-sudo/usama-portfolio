import {
  LuFolderKanban,
  LuCalculator,
  LuCalendarClock,
  LuBuilding2,
} from "react-icons/lu";
import SectionHeading from "./SheetHeading.jsx";
import Reveal from "./Reveal.jsx";
import { projects } from "../data.js";

const projectIcons = [LuCalculator, LuCalendarClock, LuBuilding2];

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-24">
      <div className="mx-auto max-w-[88rem] px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
        <Reveal>
          <SectionHeading
            icon={LuFolderKanban}
            title="Engineering Projects"
            kicker="Academic and technical projects in estimation, scheduling and geotechnical design"
          />
        </Reveal>
        <div className="grid gap-4 md:grid-cols-3">
          {projects.map((p, i) => {
            const Icon = projectIcons[i % projectIcons.length];
            return (
              <Reveal key={p.title} delay={i * 0.06}>
                <article className="flex h-full flex-col rounded-2xl border border-line bg-card p-5 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:border-amber/40">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-soft text-amber-deep">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <span className="rounded-full border border-line bg-canvas/80 px-2.5 py-0.5 font-mono text-[11px] font-medium text-amber-deep">
                      {p.period}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink">
                    {p.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate">{p.org}</p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate">
                    {p.description}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {p.skills.map((s) => (
                      <li
                        key={s}
                        className="rounded-md border border-line bg-canvas px-2 py-0.5 text-[11px] font-medium text-ink"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
