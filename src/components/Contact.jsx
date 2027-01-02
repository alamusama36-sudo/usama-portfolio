import { LuMail, LuMapPin, LuBadgeCheck } from "react-icons/lu";
import { FaLinkedin } from "react-icons/fa";
import Reveal from "./Reveal.jsx";
import { profile } from "../data.js";

export default function Contact() {
  const year = new Date().getFullYear();

  return (
    <section id="contact" className="scroll-mt-24">
      <div className="mx-auto max-w-[88rem] px-5 pb-14 pt-6 sm:px-8 sm:pb-16 sm:pt-8 lg:px-12">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-line bg-card px-6 py-14 text-center sm:px-10 sm:py-20">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,var(--bg-glow),transparent_55%)]" aria-hidden="true" />
            <div className="relative">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-amber-deep">
                What&apos;s Next?
              </p>
              <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
                Get In Touch
              </h2>
              <p className="mx-auto mt-4 max-w-xl leading-relaxed text-slate">
                I&apos;m open to graduate study opportunities, site engineering
                roles, and research collaborations. Whether you have a role, a
                project, or just want to connect, my inbox is open.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2.5 rounded-full border border-amber bg-amber-soft/80 px-9 py-3.5 text-sm font-semibold text-amber-deep transition-all duration-200 hover:-translate-y-0.5 hover:bg-amber hover:text-charcoal"
                >
                  <LuMail size={17} aria-hidden="true" />
                  Say Hello
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  className="font-mono text-xs tracking-wide text-slate transition-colors hover:text-amber"
                >
                  {profile.email}
                </a>
              </div>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-slate">
                <span className="inline-flex items-center gap-2">
                  <LuMapPin size={16} className="text-amber" aria-hidden="true" />
                  {profile.location}
                </span>
                <span className="inline-flex items-center gap-2">
                  <LuBadgeCheck size={16} className="text-amber" aria-hidden="true" />
                  PEC Registered Engineer
                </span>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-ink"
                >
                  <FaLinkedin size={16} className="text-amber" aria-hidden="true" />
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </Reveal>
        <p className="pt-10 text-center text-sm text-slate">
          © {year} Usama Alam · Civil Engineer
        </p>
      </div>
    </section>
  );
}
