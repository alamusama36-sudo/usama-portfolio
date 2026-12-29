import { LuDownload, LuMail, LuPhone } from "react-icons/lu";
import { FaLinkedinIn } from "react-icons/fa";
import { profile } from "../data.js";

export default function SideRails() {
  return (
    <>
      {/* Left vertical social & quick-action rail (xl+ screens) */}
      <div
        aria-label="Quick contact links"
        className="fixed bottom-0 left-5 z-30 hidden flex-col items-center gap-4 print:hidden xl:flex 2xl:left-8"
      >
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
          title="LinkedIn"
          className="text-slate transition-all duration-200 hover:-translate-y-0.5 hover:text-amber"
        >
          <FaLinkedinIn size={18} aria-hidden="true" />
        </a>
        <a
          href={`mailto:${profile.email}`}
          aria-label="Send email"
          title="Send email"
          className="text-slate transition-all duration-200 hover:-translate-y-0.5 hover:text-amber"
        >
          <LuMail size={18} aria-hidden="true" />
        </a>
        <a
          href={`tel:${profile.phone.replace(/\s+/g, "")}`}
          aria-label="Call Usama Alam"
          title={profile.phone}
          className="text-slate transition-all duration-200 hover:-translate-y-0.5 hover:text-amber"
        >
          <LuPhone size={17} aria-hidden="true" />
        </a>
        <a
          href="/resume.pdf"
          download="Usama Alam CV.pdf"
          aria-label="Download Resume"
          title="Download Resume"
          className="text-slate transition-all duration-200 hover:-translate-y-0.5 hover:text-amber"
        >
          <LuDownload size={17} aria-hidden="true" />
        </a>
        <span aria-hidden="true" className="mt-1 h-20 w-px bg-line" />
      </div>

      {/* Right vertical email rail (xl+ screens) */}
      <div className="fixed bottom-0 right-5 z-30 hidden flex-col items-center gap-4 print:hidden xl:flex 2xl:right-8">
        <a
          href={`mailto:${profile.email}`}
          className="font-mono text-[11px] tracking-[0.14em] text-slate transition-all duration-200 hover:-translate-y-0.5 hover:text-amber"
          style={{ writingMode: "vertical-rl" }}
        >
          {profile.email}
        </a>
        <span aria-hidden="true" className="mt-1 h-20 w-px bg-line" />
      </div>
    </>
  );
}
