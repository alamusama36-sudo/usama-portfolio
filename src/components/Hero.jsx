import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LuArrowDown, LuArrowUpRight, LuBadgeCheck, LuDownload, LuMail, LuMapPin } from "react-icons/lu";
import { FaLinkedin } from "react-icons/fa";
import { profile } from "../data.js";

const slides = [
  {
    id: "01",
    label: "Field notes / 01",
    title: "Structure & site",
    subtitle: "Grounded in detail. Built to endure.",
    diagram: "structure",
  },
  {
    id: "02",
    label: "Quantity & BOQ / 02",
    title: "Quantity & cost",
    subtitle: "Measured accurately. Costed clearly.",
    diagram: "boq",
  },
  {
    id: "03",
    label: "Scheduling / 03",
    title: "Planning & P6",
    subtitle: "Sequenced well. Delivered on time.",
    diagram: "schedule",
  },
  {
    id: "04",
    label: "Research / 04",
    title: "Green materials",
    subtitle: "Zero cement. Built for sustainability.",
    diagram: "research",
  },
];

function BlueprintDiagram({ type }) {
  const draw = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: { duration: 0.9, ease: "easeOut" },
    },
  };

  if (type === "boq") {
    return (
      <svg viewBox="0 0 360 330" fill="none" className="mx-auto w-full max-w-[22rem]" aria-hidden="true">
        <path d="M56 263h248M76 74v189M76 122h212M76 170h212M76 218h212" stroke="currentColor" className="text-line" strokeWidth="1" />
        <motion.path variants={draw} initial="hidden" animate="visible" d="M96 246v-44h36v44M152 246v-86h36v86M208 246v-124h36v124M264 246v-156h28v156" stroke="currentColor" className="text-amber" strokeWidth="1.6" />
        <motion.path variants={draw} initial="hidden" animate="visible" d="M96 184 170 140 226 102 278 68" stroke="currentColor" className="text-amber/80" strokeWidth="1.2" strokeDasharray="4 5" />
        <motion.circle animate={{ scale: [1, 1.35, 1], opacity: [1, 0.55, 1] }} transition={{ duration: 2.2, repeat: Infinity }} cx="226" cy="102" r="4" fill="currentColor" className="text-amber" />
        <circle cx="96" cy="184" r="3" fill="currentColor" className="text-amber" />
        <circle cx="170" cy="140" r="3" fill="currentColor" className="text-amber" />
        <circle cx="278" cy="68" r="3" fill="currentColor" className="text-amber" />
      </svg>
    );
  }

  if (type === "schedule") {
    return (
      <svg viewBox="0 0 360 330" fill="none" className="mx-auto w-full max-w-[22rem]" aria-hidden="true">
        <path d="M56 263h248M80 76v187M135 76v187M190 76v187M245 76v187M300 76v187" stroke="currentColor" className="text-line" strokeWidth="1" />
        <motion.path variants={draw} initial="hidden" animate="visible" d="M80 108h82v22H80zM135 150h96v22h-96zM190 192h110v22H190zM110 234h120v16H110z" stroke="currentColor" className="text-amber" strokeWidth="1.5" />
        <motion.path variants={draw} initial="hidden" animate="visible" d="M162 119h12v31M231 161h14v31" stroke="currentColor" className="text-amber/70" strokeWidth="1.2" />
        <motion.line animate={{ opacity: [0.35, 1, 0.35] }} transition={{ duration: 2.2, repeat: Infinity }} x1="190" y1="68" x2="190" y2="270" stroke="currentColor" className="text-amber" strokeWidth="1.2" strokeDasharray="3 4" />
        <circle cx="190" cy="68" r="3.5" fill="currentColor" className="text-amber" />
      </svg>
    );
  }

  if (type === "research") {
    return (
      <svg viewBox="0 0 360 330" fill="none" className="mx-auto w-full max-w-[22rem]" aria-hidden="true">
        <circle cx="180" cy="172" r="108" stroke="currentColor" className="text-line/80" strokeDasharray="3 7" />
        <motion.path variants={draw} initial="hidden" animate="visible" d="M180 78 262 125v94l-82 47-82-47v-94z" stroke="currentColor" className="text-amber" strokeWidth="1.5" />
        <motion.path variants={draw} initial="hidden" animate="visible" d="M180 78v188M98 125l82 47 82-47M98 219l82-47 82 47" stroke="currentColor" className="text-amber/70" strokeWidth="1.2" />
        <motion.circle animate={{ r: [4, 14, 4], opacity: [0.7, 0, 0.7] }} transition={{ duration: 2.4, repeat: Infinity }} cx="180" cy="172" r="4" stroke="currentColor" className="text-amber" strokeWidth="1" />
        <circle cx="180" cy="172" r="4.5" fill="currentColor" className="text-amber" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 360 330" fill="none" className="mx-auto w-full max-w-[22rem]" aria-hidden="true">
      <path d="M56 263h248M80 263V91h200v172M80 120h200M80 178h200M80 220h200" stroke="currentColor" className="text-line" strokeWidth="1" />
      <motion.path variants={draw} initial="hidden" animate="visible" d="M112 263V120h136v143M112 178h136M112 220h136M148 120v143M212 120v143" stroke="currentColor" className="text-amber" strokeWidth="1.5" />
      <path d="M56 278h248M67 274v8M293 274v8M66 79h228M72 74v10M288 74v10" stroke="currentColor" className="text-slate/70" strokeWidth="1" />
      <motion.path variants={draw} initial="hidden" animate="visible" d="M62 65 80 46l18 19M262 65l18-19 18 19M180 91V50m-6 7 6-7 6 7" stroke="currentColor" className="text-amber/70" strokeWidth="1" />
      <circle cx="180" cy="178" r="115" stroke="currentColor" className="text-line/80" strokeDasharray="2 7" />
      <motion.circle animate={{ r: [4, 14, 4], opacity: [0.7, 0, 0.7] }} transition={{ duration: 2.4, repeat: Infinity }} cx="180" cy="178" r="4" stroke="currentColor" className="text-amber" strokeWidth="1" />
      <circle cx="180" cy="178" r="4" fill="currentColor" className="text-amber" />
    </svg>
  );
}

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const current = slides[activeSlide];

  return (
    <section id="top" className="relative overflow-hidden border-b border-line">
      <div className="hero-grid absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-[88rem] items-center gap-12 px-5 pb-20 pt-16 sm:px-8 sm:pb-24 sm:pt-24 lg:grid-cols-[1.2fr_0.8fr] lg:px-12 lg:py-32">
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="mb-6 flex items-center gap-4"
          >
            <div className="relative h-20 w-20 shrink-0 sm:h-24 sm:w-24">
              <span
                aria-hidden="true"
                className="animate-spinSlow absolute -inset-1.5 rounded-full border border-dashed border-amber/60"
              />
              <motion.img
                src="/usama-headshot.webp"
                alt="Usama Alam"
                width="400"
                height="400"
                whileHover={{ scale: 1.06 }}
                transition={{ duration: 0.25 }}
                className="relative h-full w-full rounded-full border-2 border-amber/40 object-cover object-top shadow-card"
              />
            </div>
            <div>
              <p className="font-display text-base font-semibold text-ink sm:text-lg">
                Usama Alam
              </p>
              <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-amber">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber" />
                Civil Engineer · Abbottabad
              </p>
            </div>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.55 }}
            className="mt-7 max-w-4xl font-display text-5xl font-semibold leading-[0.98] tracking-[-0.06em] text-ink sm:text-7xl lg:text-[6.25rem]"
          >
            Building with
            <span className="block text-amber">intent.</span>
          </motion.h1>
          <p
            className="mt-7 max-w-xl text-base leading-7 text-slate sm:text-lg sm:leading-8"
          >
            I’m <span className="font-medium text-ink">Usama Alam</span>, a PEC
            registered civil engineer focused on thoughtful site execution,
            practical project planning, and resilient materials.
          </p>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24, duration: 0.5 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-amber px-6 py-3 text-sm font-semibold text-charcoal shadow-[0_8px_24px_-8px_rgba(194,239,133,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-ink hover:text-canvas"
            >
              Explore my work
              <LuArrowUpRight
                size={16}
                className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="group inline-flex items-center gap-2 rounded-full border border-amber/50 bg-amber-soft/60 px-5 py-3 text-sm font-semibold text-amber-deep transition-all duration-200 hover:-translate-y-0.5 hover:border-amber hover:bg-amber hover:text-charcoal"
            >
              <LuMail size={16} aria-hidden="true" />
              Contact me
            </a>
            <a
              href="/resume.pdf"
              download="Usama Alam CV.pdf"
              className="group inline-flex items-center gap-2 rounded-full border border-line bg-card/90 px-5 py-3 text-sm font-medium text-ink shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-amber/60 hover:text-amber"
            >
              <LuDownload
                size={16}
                className="transition-transform duration-200 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
              Download Resume
            </a>
            <span className="mx-1 hidden h-6 w-px bg-line sm:inline-block" aria-hidden="true" />
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-line/80 bg-transparent px-4 py-3 text-sm font-medium text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0A66C2]/70 hover:bg-[#0A66C2]/10 hover:text-[#0A66C2]"
            >
              <FaLinkedin size={16} className="text-[#0A66C2]" aria-hidden="true" />
              LinkedIn
            </a>
            <a
              href="#about"
              className="group inline-flex items-center gap-1.5 px-3 py-3 text-sm font-medium text-slate transition-colors duration-200 hover:text-amber"
            >
              More about me
              <LuArrowDown
                size={15}
                className="transition-transform duration-200 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </motion.div>
          <div className="mt-11 flex flex-wrap gap-x-6 gap-y-3 border-t border-line pt-5 text-xs text-slate sm:text-sm">
            <span className="inline-flex items-center gap-2"><LuBadgeCheck className="text-amber" size={15} aria-hidden="true" /> PEC Registered Engineer</span>
            <span className="inline-flex items-center gap-2"><LuMapPin className="text-amber" size={15} aria-hidden="true" /> Abbottabad, Pakistan</span>
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="group relative mx-auto w-full max-w-[28rem]"
          aria-label="Interactive civil engineering blueprint card"
        >
          {/* Corner CAD crosshairs */}
          <span aria-hidden="true" className="pointer-events-none absolute -left-2 -top-2 font-mono text-xs text-amber/60 transition-opacity group-hover:text-amber">+</span>
          <span aria-hidden="true" className="pointer-events-none absolute -right-2 -top-2 font-mono text-xs text-amber/60 transition-opacity group-hover:text-amber">+</span>
          <span aria-hidden="true" className="pointer-events-none absolute -bottom-2 -left-2 font-mono text-xs text-amber/60 transition-opacity group-hover:text-amber">+</span>
          <span aria-hidden="true" className="pointer-events-none absolute -bottom-2 -right-2 font-mono text-xs text-amber/60 transition-opacity group-hover:text-amber">+</span>

          <div className="relative aspect-[0.92] overflow-hidden rounded-[1.75rem] border border-line bg-card/80 p-6 transition-colors duration-300 group-hover:border-amber/40 sm:p-8">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,var(--bg-glow),transparent_48%)]" />
            <div className="relative flex h-full flex-col justify-between">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-slate">
                <span className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber" aria-hidden="true" />
                  {current.label}
                </span>
                <span>34°09′N 73°13′E</span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="my-auto"
                >
                  <BlueprintDiagram type={current.diagram} />
                </motion.div>
              </AnimatePresence>

              <div className="flex flex-col gap-3 border-t border-line pt-4 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25 }}
                  >
                    <p className="font-display text-sm font-medium text-ink">{current.title}</p>
                    <p className="mt-1 text-xs text-slate">{current.subtitle}</p>
                  </motion.div>
                </AnimatePresence>
                <div className="flex items-center gap-1.5 self-end sm:self-auto" role="tablist" aria-label="Blueprint slides">
                  {slides.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeSlide}
                      aria-label={`Show ${s.title}`}
                      onClick={() => setActiveSlide(idx)}
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full"
                    >
                      <span
                        aria-hidden="true"
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          idx === activeSlide
                            ? "w-5 bg-amber"
                            : "w-1.5 bg-line"
                        }`}
                      />
                    </button>
                  ))}
                  <span className="ml-1.5 font-mono text-[11px] text-amber">{current.id}</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
