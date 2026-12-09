import { LuMail, LuPhone, LuMapPin, LuBadgeCheck } from "react-icons/lu";
import { FaLinkedin } from "react-icons/fa";
import Reveal from "./Reveal.jsx";
import { profile } from "../data.js";

export default function Contact() {
  const year = new Date().getFullYear();
  return (
    <section id="contact" className="scroll-mt-24">
      <div className="mx-auto max-w-[88rem] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#133a6b] via-[#0f2a4d] to-[#0b1a33] px-6 py-14 text-center sm:px-10 sm:py-20">
            <div className="relative">
              <h2 className="font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                Let's build something
              </h2>
              <p className="mx-auto mt-4 max-w-xl leading-relaxed text-white/70">
                Open to graduate study opportunities, site engineering roles, and
                research collaboration in construction management and sustainable
                materials.
              </p>
              <a
                href={`mailto:${profile.email}`}
                className="mt-9 inline-flex items-center gap-2.5 rounded-lg bg-white px-7 py-4 font-medium text-[#0A1220] transition-colors hover:bg-sky-100 sm:px-9"
              >
                <LuMail size={18} aria-hidden="true" />
                <span className="break-all">{profile.email}</span>
              </a>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-white/70">
                <a
                  href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-white"
                >
                  <LuPhone size={16} className="text-amber" aria-hidden="true" />
                  {profile.phone}
                </a>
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
                  className="inline-flex items-center gap-2 transition-colors hover:text-white"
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
