import { motion } from "framer-motion";
import { LuArrowDown, LuArrowUpRight, LuBadgeCheck, LuDownload, LuMapPin } from "react-icons/lu";
import { FaLinkedin } from "react-icons/fa";
import { profile } from "../data.js";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-line">
      <div className="hero-grid absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-[88rem] items-center gap-12 px-5 pb-20 pt-16 sm:px-8 sm:pb-24 sm:pt-24 lg:grid-cols-[1.2fr_0.8fr] lg:px-12 lg:py-32">
        <div className="relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-amber"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-amber" />
            Civil engineer · Abbottabad, Pakistan
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.55 }}
            className="mt-7 max-w-4xl font-display text-5xl font-semibold leading-[0.98] tracking-[-0.06em] text-ink sm:text-7xl lg:text-[6.25rem]"
          >
            Building with
            <span className="block text-amber">intent.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16, duration: 0.55 }}
            className="mt-7 max-w-xl text-base leading-7 text-slate sm:text-lg sm:leading-8"
          >
            I’m <span className="font-medium text-ink">Usama Alam</span>, a PEC
            registered civil engineer focused on thoughtful site execution,
            practical project planning, and resilient materials.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24, duration: 0.5 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-amber px-6 py-3 text-sm font-semibold text-charcoal shadow-[0_8px_24px_-8px_rgba(194,239,133,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_10px_28px_-8px_rgba(255,255,255,0.35)]"
            >
              Explore my work
              <LuArrowUpRight
                size={16}
                className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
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
              className="group inline-flex items-center gap-2 rounded-full border border-line/80 bg-transparent px-4 py-3 text-sm font-medium text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0A66C2]/70 hover:bg-[#0A66C2]/10 hover:text-white"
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
          className="relative mx-auto w-full max-w-[28rem]"
          aria-label="Abstract structural engineering drawing"
          role="img"
        >
          <div className="relative aspect-[0.92] overflow-hidden rounded-[1.75rem] border border-line bg-card/80 p-6 sm:p-8">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(194,239,133,0.10),transparent_44%)]" />
            <div className="relative flex h-full flex-col justify-between">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-slate">
                <span>Field notes / 01</span>
                <span>34°09′N 73°13′E</span>
              </div>
              <svg viewBox="0 0 360 330" fill="none" className="mx-auto w-full max-w-[22rem]" aria-hidden="true">
                <path d="M56 263h248M80 263V91h200v172M80 120h200M80 178h200M80 220h200" stroke="currentColor" className="text-line" strokeWidth="1" />
                <path d="M112 263V120h136v143M112 178h136M112 220h136M148 120v143M212 120v143" stroke="currentColor" className="text-amber" strokeWidth="1.5" />
                <path d="M56 278h248M67 274v8M293 274v8M66 79h228M72 74v10M288 74v10" stroke="currentColor" className="text-slate/70" strokeWidth="1" />
                <path d="M62 65 80 46l18 19M262 65l18-19 18 19M180 91V50m-6 7 6-7 6 7" stroke="currentColor" className="text-amber/70" strokeWidth="1" />
                <circle cx="180" cy="178" r="115" stroke="currentColor" className="text-line/80" strokeDasharray="2 7" />
                <circle cx="180" cy="178" r="4" fill="currentColor" className="text-amber" />
              </svg>
              <div className="flex items-end justify-between border-t border-line pt-4">
                <div>
                  <p className="font-display text-sm font-medium text-ink">Structure & site</p>
                  <p className="mt-1 text-xs text-slate">Grounded in detail. Built to endure.</p>
                </div>
                <span className="font-mono text-xs text-amber">01 — 04</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
