import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { LuMoon, LuSun } from "react-icons/lu";

const links = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#research", label: "Research" },
  { href: "#skills", label: "Skills" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });
  const [light, setLight] = useState(() => {
    try {
      return localStorage.getItem("theme") === "light";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("theme-switching");
    root.classList.toggle("light", light);
    const id = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        root.classList.remove("theme-switching");
      });
    });
    try {
      localStorage.setItem("theme", light ? "light" : "dark");
    } catch {
      // ignore storage errors
    }
    return () => cancelAnimationFrame(id);
  }, [light]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    const sections = links
      .map((l) => document.querySelector(l.href))
      .filter(Boolean);
    if (!sections.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActive(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: [0.1, 0.4, 0.7] }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-canvas/90 backdrop-blur-xl print:hidden">
      <motion.div
        style={{ scaleX }}
        aria-hidden="true"
        className="h-[2px] origin-left bg-amber"
      />
      <div className="mx-auto flex max-w-[88rem] items-center justify-between px-5 py-3.5 sm:px-8 lg:px-12">
        <a href="#top" className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-amber/50 font-display text-xs font-semibold tracking-wide text-amber">
            UA
          </span>
          <span className="font-display text-sm font-semibold tracking-tight text-ink sm:text-base">
            Usama Alam<span className="ml-1.5 font-normal text-slate">/ Civil Engineer</span>
          </span>
        </a>
        <nav className="hidden items-center gap-5 text-xs font-medium text-slate lg:flex xl:gap-6 xl:text-sm">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              aria-current={active === l.href ? "location" : undefined}
              className={`relative py-1 transition-colors hover:text-ink ${active === l.href ? "text-amber" : ""}`}
            >
              {l.label}
              {active === l.href && (
                <motion.span
                  layoutId="activeNav"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-amber"
                />
              )}
            </a>
          ))}
          <button
            type="button"
            onClick={() => setLight((v) => !v)}
            aria-label={light ? "Switch to dark mode" : "Switch to light mode"}
            title={light ? "Switch to dark mode" : "Switch to light mode"}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-card text-ink transition-colors hover:border-amber/60 hover:text-amber"
          >
            {light ? <LuMoon size={16} aria-hidden="true" /> : <LuSun size={16} aria-hidden="true" />}
          </button>
          <a
            href="#contact"
            className="min-h-11 rounded-full bg-amber px-4 py-2 text-xs font-semibold text-charcoal transition-colors hover:bg-ink hover:text-canvas"
          >
            Let’s talk
          </a>
        </nav>
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => setLight((v) => !v)}
            aria-label={light ? "Switch to dark mode" : "Switch to light mode"}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-card text-ink transition-colors hover:border-amber/60 hover:text-amber"
          >
            {light ? <LuMoon size={17} aria-hidden="true" /> : <LuSun size={17} aria-hidden="true" />}
          </button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls={open ? "mobile-nav" : undefined}
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-11 w-11 flex-col items-center justify-center gap-[5px] rounded-full border border-line bg-card"
          >
            <span
              className={`h-[2px] w-5 rounded bg-ink transition-transform ${open ? "translate-y-[7px] rotate-45" : ""}`}
            />
            <span className={`h-[2px] w-5 rounded bg-ink transition-opacity ${open ? "opacity-0" : ""}`} />
            <span
              className={`h-[2px] w-5 rounded bg-ink transition-transform ${open ? "-translate-y-[7px] -rotate-45" : ""}`}
            />
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden border-t border-line lg:hidden"
          >
            <ul className="flex flex-col px-5 py-3">
              {[...links, { href: "#contact", label: "Contact" }].map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block py-3 font-display text-lg font-medium text-ink transition-colors hover:text-amber"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
