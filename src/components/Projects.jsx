import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  LuFolderKanban,
  LuCalculator,
  LuCalendarClock,
  LuBuilding2,
  LuArrowUpRight,
  LuX,
} from "react-icons/lu";
import SectionHeading from "./SheetHeading.jsx";
import Reveal from "./Reveal.jsx";
import { projects } from "../data.js";

const projectIcons = [LuCalculator, LuCalendarClock, LuBuilding2];

export default function Projects() {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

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
                <button
                  type="button"
                  onClick={() => setSelected({ ...p, Icon })}
                  className="group flex h-full w-full flex-col rounded-2xl border border-line bg-card p-5 text-left shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:border-amber/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber"
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-soft text-amber-deep">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <span className="rounded-full border border-line bg-canvas/80 px-2.5 py-0.5 font-mono text-[11px] font-medium text-amber-deep">
                      {p.period}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink transition-colors group-hover:text-amber-deep">
                    {p.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate">{p.org}</p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate line-clamp-3">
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
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-amber-deep">
                    View details
                    <LuArrowUpRight
                      size={13}
                      className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>

      {createPortal(
        <AnimatePresence>
          {selected && (
            <motion.div
              key={selected.title}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setSelected(null)}
              className="fixed inset-0 z-[60] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6 print:hidden"
              role="dialog"
              aria-modal="true"
              aria-label={selected.title}
            >
              <motion.div
                initial={{ scale: 0.96, opacity: 0, y: 10 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.96, opacity: 0, y: 10 }}
                transition={{ duration: 0.2 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto overscroll-contain rounded-2xl border border-line bg-card p-6 shadow-lift sm:p-8"
              >
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close project details"
                  className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-line bg-canvas text-ink transition-colors hover:border-amber hover:text-amber"
                >
                  <LuX size={18} aria-hidden="true" />
                </button>
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-soft text-amber-deep">
                    <selected.Icon size={20} aria-hidden="true" />
                  </span>
                  <span className="rounded-full border border-line bg-canvas px-3 py-1 font-mono text-xs font-medium text-amber-deep">
                    {selected.period}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-2xl font-semibold leading-snug text-ink">
                  {selected.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-slate">{selected.org}</p>
                <div className="mt-5 border-t border-line pt-5">
                  <p className="mb-2 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-slate">
                    Project overview
                  </p>
                  <p className="text-[15px] leading-7 text-ink/90">
                    {selected.description}
                  </p>
                </div>
                <div className="mt-6">
                  <p className="mb-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-slate">
                    Key work
                  </p>
                  <ul className="space-y-2 text-sm leading-relaxed text-ink/90">
                    {selected.keyWork.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-amber" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6">
                  <p className="mb-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-slate">
                    Skills & methods
                  </p>
                  <ul className="flex flex-wrap gap-2">
                    {selected.skills.map((s) => (
                      <li
                        key={s}
                        className="rounded-lg border border-amber/25 bg-amber-soft/70 px-3 py-1 text-xs font-medium text-amber-deep"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </section>
  );
}
