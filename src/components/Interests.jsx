import { LuCompass, LuMountain, LuSparkles } from "react-icons/lu";
import { profile } from "../data.js";
import Reveal from "./Reveal.jsx";

const hobbyMeta = {
  Hiking: {
    icon: LuMountain,
    note: "Exploring northern trails & peaks",
  },
  Traveling: {
    icon: LuCompass,
    note: "Discovering new places & cultures",
  },
};

export default function Interests() {
  return (
    <section id="interests" className="scroll-mt-24">
      <div className="mx-auto max-w-[88rem] px-5 py-6 sm:px-8 sm:py-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col gap-6 rounded-2xl border border-line bg-card p-6 shadow-card sm:p-7 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-soft text-amber">
                <LuSparkles size={20} aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
                  Personal Interests
                </h2>
                <p className="mt-1 text-sm text-slate">
                  A few ways I enjoy spending my time outside engineering.
                </p>
              </div>
            </div>

            <ul className="grid gap-3 sm:grid-cols-2 lg:w-[28rem] lg:shrink-0">
              {profile.hobbies.map((hobby) => {
                const meta = hobbyMeta[hobby] || { icon: LuSparkles, note: "" };
                const Icon = meta.icon;
                return (
                  <li
                    key={hobby}
                    className="flex items-center gap-3.5 rounded-xl border border-line/80 bg-canvas/70 px-4 py-3.5 transition-colors hover:border-amber/40"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-soft text-amber-deep">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-sm font-semibold text-ink">
                        {hobby}
                      </p>
                      {meta.note && (
                        <p className="truncate text-xs text-slate">{meta.note}</p>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
