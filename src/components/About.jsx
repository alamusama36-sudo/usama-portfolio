import { motion } from "framer-motion";
import { LuArrowUpRight, LuBadgeCheck, LuBookOpen, LuGraduationCap, LuUserRound } from "react-icons/lu";
import { profile } from "../data.js";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SheetHeading.jsx";

const highlights = [
  { icon: LuGraduationCap, value: "BSc Civil", label: "COMSATS Islamabad" },
  { icon: LuBadgeCheck, value: "PEC", label: "Registered Engineer" },
  { icon: LuBookOpen, value: "CSCE '26", label: "Conference Paper" },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-24">
      <div className="mx-auto max-w-[88rem] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <Reveal>
          <SectionHeading
            icon={LuUserRound}
            title="A little about me"
            kicker="A practical, detail-minded approach to civil engineering."
          />
        </Reveal>
        <div className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <div className="group relative mx-auto max-w-sm">
              {/* Blueprint offset accent frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-3 -right-3 inset-0 translate-x-0 translate-y-0 rounded-2xl border border-amber/35 transition-transform duration-500 ease-out group-hover:translate-x-1.5 group-hover:translate-y-1.5"
              />
              {/* Soft ambient glow on hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-2 rounded-3xl bg-amber/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
              />
              <motion.figure
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                whileHover={{ y: -8 }}
                className="relative overflow-hidden rounded-2xl border border-line bg-card shadow-card transition-colors duration-300 group-hover:border-amber/50"
              >
                <span className="pointer-events-none absolute left-3.5 top-3.5 z-10 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/45 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white backdrop-blur-md">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#C2EF85]" aria-hidden="true" />
                  Abbottabad, PK
                </span>
                <img
                  src="/usama.webp"
                  alt="Portrait of Usama Alam"
                  width="949"
                  height="960"
                  className="aspect-[4/5] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  loading="lazy"
                />
                <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/85 via-black/40 to-transparent px-5 pb-5 pt-20">
                  <span>
                    <span className="block font-display text-lg font-semibold text-white">
                      Usama Alam
                    </span>
                    <span className="mt-0.5 block text-sm text-white/75">
                      Civil Engineer · PEC Registered
                    </span>
                  </span>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="View Usama Alam on LinkedIn"
                    className="group/btn flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-black/30 text-white backdrop-blur transition-all duration-200 hover:border-amber hover:bg-amber hover:text-charcoal"
                  >
                    <LuArrowUpRight
                      size={18}
                      className="transition-transform duration-200 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </figcaption>
              </motion.figure>
            </div>
          </Reveal>

          <div className="flex flex-col justify-center">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-amber">
                The person behind the plans
              </p>
              <h3 className="mt-4 max-w-2xl font-display text-2xl font-medium leading-snug tracking-tight text-ink sm:text-3xl">
                Curious about how good ideas become places people rely on.
              </h3>
            </Reveal>
            <div className="mt-5 space-y-4 text-[15px] leading-7 text-slate sm:text-base">
              {profile.about.map((paragraph) => (
                <Reveal key={paragraph}>
                  <p>{paragraph}</p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.12}>
              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {highlights.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.value}
                      className="flex items-center gap-3 rounded-xl border border-line bg-card/80 p-3.5 transition-colors hover:border-amber/40"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-soft text-amber-deep">
                        <Icon size={18} aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-display text-sm font-semibold text-ink">
                          {item.value}
                        </p>
                        <p className="truncate text-xs text-slate">
                          {item.label}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
