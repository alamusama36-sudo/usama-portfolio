import { LuArrowUpRight, LuCompass, LuMountain, LuUserRound } from "react-icons/lu";
import { profile } from "../data.js";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SheetHeading.jsx";

const hobbyIcons = {
  Hiking: LuMountain,
  Traveling: LuCompass,
};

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
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <Reveal>
            <figure className="relative mx-auto max-w-sm overflow-hidden rounded-2xl border border-line bg-card">
              <img
                src="/usama.jpg"
                alt="Portrait of Usama Alam"
                className="aspect-[4/5] w-full object-cover object-top"
                loading="lazy"
              />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/80 via-black/35 to-transparent px-5 pb-5 pt-16">
                <span>
                  <span className="block font-display text-lg font-semibold text-white">Usama Alam</span>
                  <span className="mt-1 block text-sm text-white/70">Civil Engineer · PEC Registered</span>
                </span>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="View Usama Alam on LinkedIn"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:bg-white hover:text-charcoal"
                >
                  <LuArrowUpRight size={18} aria-hidden="true" />
                </a>
              </figcaption>
            </figure>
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
            <Reveal>
              <div className="mt-8 border-t border-line pt-6">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-slate">
                  Away from the site
                </p>
                <ul className="mt-4 flex flex-wrap gap-3">
                  {profile.hobbies.map((hobby) => {
                    const Icon = hobbyIcons[hobby];
                    return (
                      <li
                        key={hobby}
                        className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-4 py-2 text-sm text-ink"
                      >
                        <Icon size={16} className="text-amber" aria-hidden="true" />
                        {hobby}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
