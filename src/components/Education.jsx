import { useState } from "react";
import { LuGraduationCap, LuSchool, LuLandmark, LuAward, LuArrowUpRight, LuChevronDown, LuChevronUp } from "react-icons/lu";
import SectionHeading from "./SheetHeading.jsx";
import Reveal from "./Reveal.jsx";
import { education, certifications } from "../data.js";

const eduIcons = [LuGraduationCap, LuSchool, LuLandmark];
const filters = ["All", "Certification", "Seminar"];
const INITIAL_VISIBLE = 3;

export default function Education() {
  const [filter, setFilter] = useState("All");
  const [showAll, setShowAll] = useState(false);

  const filtered =
    filter === "All"
      ? certifications
      : certifications.filter((c) => c.type === filter);

  const hasMore = filtered.length > INITIAL_VISIBLE;
  const visibleItems = showAll ? filtered : filtered.slice(0, INITIAL_VISIBLE);

  const handleFilterChange = (next) => {
    setFilter(next);
    setShowAll(false);
  };

  return (
    <section id="education" className="scroll-mt-24">
      <div className="mx-auto max-w-[88rem] px-5 pb-8 pt-14 sm:px-8 sm:pb-10 sm:pt-20 lg:px-12">
        <Reveal>
          <SectionHeading
            icon={LuGraduationCap}
            title="Education"
            kicker="From DAE Civil Technology to a BSc in Civil Engineering"
          />
        </Reveal>
        <div className="grid gap-5 md:grid-cols-2">
          {education.map((e, i) => {
            const Icon = eduIcons[i % eduIcons.length];
            return (
              <Reveal key={e.degree} delay={i * 0.07}>
                <div className="flex h-full gap-5 rounded-2xl border border-line bg-card p-6 shadow-card transition-colors hover:border-amber/40 sm:gap-6 sm:p-7">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-soft text-amber-deep">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-amber-deep">{e.period}</p>
                    <h3 className="mt-1 font-display text-lg font-semibold text-ink sm:text-xl">
                      {e.degree}
                    </h3>
                    <p className="mt-0.5 text-slate">{e.school}</p>
                    {e.detail && (
                      <p className="mt-2 text-sm leading-relaxed text-slate">{e.detail}</p>
                    )}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
        <div className="mt-12">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-soft text-amber">
                <LuAward size={18} aria-hidden="true" />
              </span>
              <h3 className="font-display text-xl font-semibold text-ink">
                Certifications & Seminars
              </h3>
            </div>
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter credentials">
              {filters.map((f) => (
                <button
                  key={f}
                  type="button"
                  role="tab"
                  aria-selected={filter === f}
                  onClick={() => handleFilterChange(f)}
                  className={`min-h-11 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    filter === f
                      ? "border-amber bg-amber text-charcoal"
                      : "border-line bg-card text-slate hover:border-amber/50 hover:text-ink"
                  }`}
                >
                  {f === "All" ? `All (${certifications.length})` : `${f}s`}
                </button>
              ))}
            </div>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {visibleItems.map((c, i) => (
              <li key={c.name}>
                <Reveal delay={Math.min(i, 5) * 0.04}>
                  <div className="flex h-full flex-col rounded-2xl border border-line bg-card p-5 shadow-card transition-colors hover:border-amber/40">
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-mono text-xs font-medium uppercase tracking-wide text-amber-deep">
                        {c.year}
                      </p>
                      <span
                        className={`rounded-full border px-2 py-1 font-mono text-[10px] font-medium uppercase tracking-wide ${
                          c.type === "Seminar"
                            ? "border-amber/40 bg-amber-soft text-amber"
                            : "border-line bg-canvas text-slate"
                        }`}
                      >
                        {c.type}
                      </span>
                    </div>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-ink">{c.name}</p>
                    {c.url && (
                      <a
                        href={c.url}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-2 inline-flex min-h-11 items-center gap-1 py-2 text-xs font-medium text-amber transition-colors hover:text-amber-deep"
                      >
                        Verify credential{c.credentialId ? ` · ID ${c.credentialId}` : ""}
                        <LuArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>

          {hasMore && (
            <div className="mt-6 text-center">
              <button
                type="button"
                onClick={() => setShowAll((v) => !v)}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-card px-5 py-2.5 text-sm font-medium text-ink shadow-card transition-colors hover:border-amber/60 hover:text-amber"
              >
                {showAll ? (
                  <>
                    Show less
                    <LuChevronUp size={16} aria-hidden="true" />
                  </>
                ) : (
                  <>
                    Show all {filtered.length} {filter === "All" ? "credentials" : `${filter.toLowerCase()}s`}
                    <LuChevronDown size={16} aria-hidden="true" />
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
