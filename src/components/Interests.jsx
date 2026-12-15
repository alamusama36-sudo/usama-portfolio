import { LuCompass, LuMountain, LuSparkles } from "react-icons/lu";
import { profile } from "../data.js";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SheetHeading.jsx";

const hobbyIcons = {
  Hiking: LuMountain,
  Traveling: LuCompass,
};

export default function Interests() {
  return (
    <section id="interests" className="scroll-mt-24">
      <div className="mx-auto max-w-[88rem] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
        <Reveal>
          <SectionHeading
            icon={LuSparkles}
            title="Personal Interests"
            kicker="A few ways I enjoy spending my time outside engineering."
          />
        </Reveal>
        <ul className="grid max-w-2xl gap-4 sm:grid-cols-2">
          {profile.hobbies.map((hobby, index) => {
            const Icon = hobbyIcons[hobby];
            return (
              <li key={hobby}>
                <Reveal delay={index * 0.07}>
                  <div className="flex items-center gap-4 rounded-2xl border border-line bg-card p-5 shadow-card">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-soft text-amber">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <span className="font-display text-lg font-semibold text-ink">{hobby}</span>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
