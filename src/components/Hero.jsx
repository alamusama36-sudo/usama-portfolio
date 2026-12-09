import { motion, useReducedMotion } from "framer-motion";
import {
  LuBadgeCheck,
  LuHardHat,
  LuCalculator,
  LuClipboardList,
  LuMapPin,
  LuArrowUpRight,
} from "react-icons/lu";
import { FaLinkedin } from "react-icons/fa";
import { profile } from "../data.js";

const fade = {
  hidden: { opacity: 0, y: 20 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.08 * i, duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  }),
};

const focus = [
  { icon: LuHardHat, label: "Site supervision" },
  { icon: LuClipboardList, label: "Quantity surveying" },
  { icon: LuCalculator, label: "Cost estimation" },
];

export default function Hero() {
  const reduce = useReducedMotion();
  return (
    <section id="top" className="relative overflow-x-clip text-white">
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-sky-500/25 blur-3xl"
        animate={reduce ? {} : { x: [0, -30, 0], y: [0, 24, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl"
        animate={reduce ? {} : { x: [0, 28, 0], y: [0, -20, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="relative mx-auto grid max-w-[88rem] items-center gap-14 px-5 pb-16 pt-14 sm:px-8 sm:pt-20 lg:px-12 lg:grid-cols-[1.35fr_1fr] lg:pb-24">
        <div>
          <motion.div
            custom={0}
            initial="hidden"
            animate="show"
            variants={fade}
            className="inline-flex items-center gap-2 rounded-full border border-sky-300/30 bg-white/10 px-4 py-1.5 text-sm font-medium text-sky-200"
          >
            <LuBadgeCheck size={16} aria-hidden="true" />
            PEC Registered Engineer
          </motion.div>

          <motion.h1
            custom={1}
            initial="hidden"
            animate="show"
            variants={fade}
            className="mt-6 font-display text-[2.1rem] font-extrabold leading-[1.05] tracking-tight text-white sm:whitespace-nowrap sm:text-5xl lg:text-6xl xl:text-[4.25rem]"
          >
            Engr.{" "}
            <span className="bg-gradient-to-r from-sky-300 to-blue-400 bg-clip-text text-transparent">
              Usama Alam
            </span>
          </motion.h1>

          <motion.h2
            custom={1.5}
            initial="hidden"
            animate="show"
            variants={fade}
            className="mt-4 font-display text-xl font-medium text-white/85 sm:text-2xl"
          >
            Building what lasts, costing it right
          </motion.h2>

          <motion.p
            custom={2}
            initial="hidden"
            animate="show"
            variants={fade}
            className="mt-5 max-w-xl text-lg leading-relaxed text-white/70"
          >
            I'm <span className="font-semibold text-white">Usama Alam</span>, a civil
            engineer from COMSATS University Islamabad with trainee experience on
            live construction projects and published research on cementless paving
            materials.
          </motion.p>

          <motion.div
            custom={3}
            initial="hidden"
            animate="show"
            variants={fade}
            className="mt-7 flex flex-wrap gap-2.5"
          >
            {focus.map((f) => (
              <span
                key={f.label}
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-white"
              >
                <f.icon size={16} className="text-sky-300" aria-hidden="true" />
                {f.label}
              </span>
            ))}
          </motion.div>

          <motion.div
            custom={4}
            initial="hidden"
            animate="show"
            variants={fade}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-7 py-3.5 font-medium text-[#0A1220] transition-colors hover:bg-sky-100"
            >
              Get in touch
              <LuArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a
              href="#research"
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-7 py-3.5 font-medium text-white transition-colors hover:border-sky-300 hover:text-sky-200"
            >
              See the research
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-6 py-3.5 font-medium text-white transition-colors hover:border-sky-300 hover:text-sky-200"
            >
              <FaLinkedin size={18} className="text-sky-300" aria-hidden="true" />
              LinkedIn
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-64 sm:w-80"
        >
          <div
            aria-hidden="true"
            className="absolute -inset-3 animate-spinSlow rounded-[1.6rem] bg-[conic-gradient(from_0deg,#38bdf8,transparent_40%,#3b82f6_60%,transparent)] opacity-60 blur-md"
          />
          <motion.div
            animate={reduce ? {} : { y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            whileHover={{ scale: 1.03, rotate: -1 }}
            className="relative"
          >
            <img
              src="/usama.jpg"
              alt="Portrait of Usama Alam"
              className="relative aspect-square w-full rounded-2xl border-4 border-white/90 object-cover object-top shadow-lift"
            />
          </motion.div>
          <div className="absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-lg border border-line bg-card px-4 py-2.5 text-sm font-medium text-ink shadow-card">
            <LuMapPin size={16} className="text-amber-deep" aria-hidden="true" />
            Abbottabad, Pakistan
          </div>
        </motion.div>
      </div>
    </section>
  );
}
