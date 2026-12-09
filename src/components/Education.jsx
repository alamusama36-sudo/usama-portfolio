import { LuGraduationCap, LuSchool, LuLandmark, LuAward, LuArrowUpRight } from "react-icons/lu";
import SectionHeading from "./SheetHeading.jsx";
import Reveal from "./Reveal.jsx";
import { education, certifications } from "../data.js";

const eduIcons = [LuGraduationCap, LuSchool, LuLandmark];

export default function Education() {
  return (
    <section id="education" className="scroll-mt-24">
      <div className="mx-auto max-w-[88rem] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
        <Reveal>
          <SectionHeading
            icon={LuGraduationCap}
            title="Education"
            kicker="From DAE Civil Technology to a BSc in Civil Engineering"
          />
        </Reveal>
        <div className="grid gap-5 lg:grid-cols-[1.35fr_1fr]">
          <div className="space-y-5">
            {education.map((e, i) => {
              const Icon = eduIcons[i % eduIcons.length];
              return (
                <Reveal key={e.degree} delay={i * 0.07}>
                  <div className="flex gap-5 rounded-2xl border border-line bg-card p-6 shadow-card transition-colors hover:border-amber/40 sm:gap-6 sm:p-7">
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
          <Reveal delay={0.12}>
            <div className="h-full rounded-2xl border border-line bg-card p-6 shadow-card sm:p-7">
              <h3 className="mb-5 font-display text-lg font-semibold text-ink">
                Certifications & Seminars
              </h3>
              <ul className="space-y-4">
                {certifications.map((c) => (
                  <li key={c.name} className="flex gap-3.5">
                    <LuAward size={18} className="mt-0.5 shrink-0 text-amber-deep" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-medium text-amber-deep">{c.year}</p>
                      <p className="text-sm leading-relaxed text-slate">{c.name}</p>
                      {c.url && (
                        <a
                          href={c.url}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-amber transition-colors hover:text-amber-deep"
                        >
                          Verify credential{c.credentialId ? ` · ID ${c.credentialId}` : ""}
                          <LuArrowUpRight size={13} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
