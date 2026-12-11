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
      <div className="mx-auto max-w-[88rem] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
        <Reveal>
          <SectionHeading
            icon={LuFolderKanban}
            title="Engineering Projects"
            kicker="Academic and technical projects in estimation, scheduling and geotechnical design"
          />
        </Reveal>
        <div className="grid gap-5 lg:grid-cols-3">
          {projects.map((p, i) => {
            const Icon = projectIcons[i % projectIcons.length];
            return (
              <Reveal key={p.title} delay={i * 0.08}>
                <article className="flex h-full flex-col rounded-2xl border border-line bg-card p-6 shadow-card transition-colors hover:border-amber/40 sm:p-7">
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-soft text-amber-deep">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <span className="text-sm font-medium text-amber-deep">{p.period}</span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold leading-snug text-ink">
                    {p.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate">{p.org}</p>
                  <p className="mt-4 flex-1 text-[15px] leading-relaxed text-slate">
                    {p.description}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {p.skills.map((s) => (
                      <li
                        key={s}
                        className="rounded-md border border-line bg-canvas px-2.5 py-1 text-xs font-medium text-ink"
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
