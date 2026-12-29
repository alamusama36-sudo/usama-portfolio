import { useState } from "react";
import { LuMail, LuPhone, LuMapPin, LuBadgeCheck, LuCopy, LuCheck, LuSend } from "react-icons/lu";
import { FaLinkedin } from "react-icons/fa";
import Reveal from "./Reveal.jsx";
import { profile } from "../data.js";

export default function Contact() {
  const year = new Date().getFullYear();
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable; ignore silently
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${form.name || "Visitor"}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setForm({ name: "", email: "", message: "" });
  };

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
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2.5 rounded-full border border-amber bg-amber-soft/80 px-8 py-3.5 text-sm font-semibold text-amber-deep transition-all duration-200 hover:-translate-y-0.5 hover:bg-amber hover:text-charcoal sm:px-10"
                >
                  <LuMail size={17} aria-hidden="true" />
                  Say Hello
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-canvas/70 px-5 py-3.5 text-sm font-medium text-ink transition-colors hover:border-amber/60 hover:text-amber"
                >
                  {copied ? (
                    <>
                      <LuCheck size={16} className="text-amber" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <LuCopy size={16} aria-hidden="true" />
                      Copy email
                    </>
                  )}
                </button>
              </div>
              <form
                onSubmit={handleSubmit}
                className="mx-auto mt-10 max-w-xl space-y-3 text-left"
              >
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-xl border border-line bg-canvas/80 px-4 py-3 text-sm text-ink placeholder:text-slate focus:border-amber focus:outline-none"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Your email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full rounded-xl border border-line bg-canvas/80 px-4 py-3 text-sm text-ink placeholder:text-slate focus:border-amber focus:outline-none"
                  />
                </div>
                <textarea
                  required
                  rows={3}
                  placeholder="Your message..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full resize-none rounded-xl border border-line bg-canvas/80 px-4 py-3 text-sm text-ink placeholder:text-slate focus:border-amber focus:outline-none"
                />
                <div className="text-center">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full border border-amber/60 bg-amber-soft px-6 py-2.5 text-sm font-medium text-amber transition-colors hover:bg-amber hover:text-charcoal"
                  >
                    <LuSend size={15} aria-hidden="true" />
                    Send message
                  </button>
                </div>
              </form>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-slate">
                <a
                  href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-ink"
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
