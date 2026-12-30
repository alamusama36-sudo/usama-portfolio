import { useEffect, useRef } from "react";

export default function CursorGlow() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let rafId = null;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;

    const onMove = (e) => {
      x = e.clientX;
      y = e.clientY;
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        el.style.background = `radial-gradient(850px circle at ${x}px ${y}px, var(--cursor-glow), transparent 72%)`;
        el.style.opacity = "1";
        rafId = null;
      });
    };

    const onLeave = () => {
      el.style.opacity = "0";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 hidden opacity-0 transition-opacity duration-500 print:hidden md:block"
    />
  );
}
