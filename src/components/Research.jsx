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
          <div className="overflow-hidden rounded-2xl border border-line bg-card shadow-card">
            <div className="px-6 pb-2 pt-7 sm:px-10 sm:pt-9">
              <h3 className="max-w-3xl font-display text-2xl font-semibold leading-snug tracking-tight text-ink sm:text-3xl">
                {research.title}
              </h3>
              <p className="mt-2 text-sm text-slate">{research.subtitle}</p>
            </div>
            <div className="grid gap-4 px-6 py-7 sm:grid-cols-3 sm:px-10">
              {research.stats.map((s, i) => {
                const Icon = statIcons[i % statIcons.length];
                return (
                  <motion.div
                    key={s.label}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ delay: 0.1 + i * 0.1, duration: 0.5, ease: "easeOut" }}
                    className="rounded-xl bg-base p-5"
                  >
                    <Icon size={20} className="text-amber-deep" aria-hidden="true" />
                    <p className="mt-3 font-display text-4xl font-semibold tabular-nums tracking-tight text-ink">
                      {s.value}
                      <span className="ml-1 text-base font-semibold text-slate">{s.unit}</span>
                    </p>
                    <p className="mt-1 text-sm text-slate">{s.label}</p>
                  </motion.div>
                );
              })}
            </div>
            <div className="px-6 pb-7 sm:px-10 sm:pb-9">
              <p className="max-w-3xl leading-relaxed text-slate">{research.description}</p>
              <div className="mt-6 flex gap-4 rounded-xl bg-amber-soft p-5">
                <LuBookOpen size={20} className="mt-0.5 shrink-0 text-amber-deep" aria-hidden="true" />
                <div>
                  <p className="text-sm leading-relaxed text-ink">{research.paper.citation}</p>
                  <p className="mt-1 text-sm text-slate">{research.paper.venue}</p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
