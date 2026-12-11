import { motion } from "framer-motion";
import { LuFlaskConical, LuGauge, LuRecycle, LuLayers, LuBookOpen } from "react-icons/lu";
import SectionHeading from "./SheetHeading.jsx";
import Reveal from "./Reveal.jsx";
import { research } from "../data.js";

const statIcons = [LuGauge, LuRecycle, LuLayers];

export default function Research() {
  return (
    <section id="research" className="scroll-mt-24">
      <div className="mx-auto max-w-[88rem] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
        <Reveal>
          <SectionHeading
            icon={LuFlaskConical}
            title="Research"
            kicker="Final year design project, presented at CSCE '26: sustainable paving without cement"
          />
        </Reveal>
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-line bg-card shadow-card">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full bg-amber/10 blur-3xl"
            />
            <div className="relative grid lg:grid-cols-[minmax(0,1.4fr)_minmax(18rem,0.8fr)]">
              <div className="p-6 sm:p-9 lg:p-10">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-amber/30 bg-amber-soft px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-amber-deep">
                    Final year research
                  </span>
                  <span className="font-mono text-xs text-slate">CSCE &apos;26 · Paper 26-109</span>
                </div>
                <h3 className="mt-5 max-w-3xl font-display text-2xl font-semibold leading-snug tracking-tight text-ink sm:text-3xl">
                  {research.title}
                </h3>
                <p className="mt-3 text-sm font-medium text-amber-deep">{research.subtitle}</p>
                <div className="mt-7 border-t border-line pt-6">
                  <p className="mb-2 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-slate">
                    Project overview
                  </p>
                  <p className="max-w-3xl leading-relaxed text-ink/85">{research.description}</p>
                </div>
                <div className="mt-7 flex gap-4 rounded-2xl border border-amber/20 bg-amber-soft/70 p-5">
                  <LuBookOpen size={20} className="mt-0.5 shrink-0 text-amber-deep" aria-hidden="true" />
                  <div>
                    <p className="text-sm leading-relaxed text-ink">{research.paper.citation}</p>
                    <p className="mt-2 text-sm leading-relaxed text-slate">{research.paper.venue}</p>
                  </div>
                </div>
              </div>

              <div className="border-t border-line bg-canvas/60 p-6 sm:p-9 lg:border-l lg:border-t-0 lg:p-8">
                <p className="mb-5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-slate">
                  Key findings
                </p>
                <div className="space-y-3">
                  {research.stats.map((s, i) => {
                    const Icon = statIcons[i % statIcons.length];
                    return (
                      <motion.div
                        key={s.label}
                        initial={{ opacity: 0, x: 12 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{ delay: 0.1 + i * 0.1, duration: 0.45, ease: "easeOut" }}
                        className="flex items-start gap-4 rounded-2xl border border-line bg-card p-4 sm:p-5"
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-soft text-amber-deep">
                          <Icon size={19} aria-hidden="true" />
                        </span>
                        <div>
                          <p className="font-display text-2xl font-semibold tabular-nums tracking-tight text-ink">
                            {s.value}
                            <span className="ml-1.5 text-sm font-medium text-slate">{s.unit}</span>
                          </p>
                          <p className="mt-1 text-sm leading-relaxed text-slate">{s.label}</p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
