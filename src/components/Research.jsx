import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { LuFlaskConical, LuGauge, LuRecycle, LuLayers, LuBookOpen, LuExpand, LuX } from "react-icons/lu";
import SectionHeading from "./SheetHeading.jsx";
import Reveal from "./Reveal.jsx";
import { research } from "../data.js";

const statIcons = [LuGauge, LuRecycle, LuLayers];

const labPhotos = [
  {
    image: "/research-hdpe-20.webp",
    title: "HDPE 20% / Sand 80%",
    alt: "Cementless paver block cube specimens made with 20% HDPE and 80% sand",
  },
  {
    image: "/research-hdpe-45.webp",
    title: "HDPE 45% / Sand 55%",
    alt: "Cementless paver block cube specimens made with 45% HDPE and 55% sand",
  },
  {
    image: "/research-weight.webp",
    title: "Mass measurement",
    alt: "Paver block specimen being weighed on a digital lab balance (207.99 g)",
  },
  {
    image: "/research-testing.webp",
    title: "Compressive testing",
    alt: "Specimen under compressive strength testing in the laboratory machine",
  },
];

export default function Research() {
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
                <div className="mt-6">
                  <p className="mb-3 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-slate">
                    Study parameters
                  </p>
                  <dl className="grid gap-2 sm:grid-cols-2">
                    {research.parameters.map((parameter) => (
                      <div
                        key={parameter.label}
                        className="rounded-xl border border-line bg-canvas/60 px-3.5 py-3"
                      >
                        <dt className="font-mono text-[10px] font-medium uppercase tracking-wider text-amber-deep">
                          {parameter.label}
                        </dt>
                        <dd className="mt-1 text-sm leading-relaxed text-ink">
                          {parameter.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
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

            {/* Lab specimens & testing photo strip */}
            <div className="relative border-t border-line bg-canvas/40 p-6 sm:p-8 lg:px-10">
              <div className="mb-4 flex items-center justify-between gap-3">
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-slate">
                  Lab specimens & testing
                </p>
                <span className="font-mono text-[11px] text-amber-deep">Click to zoom</span>
              </div>
              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                {labPhotos.map((photo) => (
                  <button
                    key={photo.image}
                    type="button"
                    onClick={() => setSelected(photo)}
                    aria-label={`View ${photo.title} full size`}
                    className="group overflow-hidden rounded-xl border border-line bg-card text-left transition-colors hover:border-amber/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-canvas">
                      <img
                        src={photo.image}
                        alt={photo.alt}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                        loading="lazy"
                      />
                      <span className="pointer-events-none absolute bottom-2.5 right-2.5 flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-canvas/70 text-white opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
                        <LuExpand size={13} aria-hidden="true" />
                      </span>
                    </div>
                    <p className="px-3 py-2.5 font-display text-xs font-medium text-ink sm:text-sm">
                      {photo.title}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {createPortal(
        <AnimatePresence>
          {selected && (
            <motion.div
              key={selected.image}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setSelected(null)}
              className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-8"
              role="dialog"
              aria-modal="true"
              aria-label={selected.title}
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close image preview"
                className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-canvas/80 text-white transition-colors hover:border-amber hover:text-amber"
              >
                <LuX size={20} aria-hidden="true" />
              </button>
              <motion.figure
                initial={{ scale: 0.96, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.96, opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={(e) => e.stopPropagation()}
                className="max-h-[90vh] max-w-4xl overflow-hidden rounded-2xl border border-line bg-card"
              >
                <img
                  src={selected.image}
                  alt={selected.alt}
                  className="max-h-[78vh] w-auto object-contain"
                />
                <figcaption className="border-t border-line px-5 py-3 text-center font-display text-sm font-semibold text-ink">
                  {selected.title}
                </figcaption>
              </motion.figure>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </section>
  );
}
