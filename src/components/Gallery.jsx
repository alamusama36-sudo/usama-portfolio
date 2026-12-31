import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { LuAperture, LuExpand, LuX } from "react-icons/lu";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SheetHeading.jsx";

const photos = [
  {
    image: "/cpsp-building.webp",
    title: "CPSP Abbottabad",
    category: "3D Render",
    subtitle: "College of Physicians and Surgeons Pakistan · Abbottabad",
    alt: "CPSP Abbottabad architectural front elevation render",
  },
  {
    image: "/building-exterior.webp",
    title: "Building exterior",
    category: "3D Render",
    subtitle: "Side perspective elevation render",
    alt: "Exterior architectural rendering of a two-storey building",
  },
  {
    image: "/building-interior.webp",
    title: "Interior hall",
    category: "3D Render",
    subtitle: "Ceiling grid & lighting layout",
    alt: "Interior architectural rendering of a large hall",
  },
  {
    image: "/site-cpsp-front.webp",
    title: "CPSP front elevation",
    category: "Site progress",
    subtitle: "Upper-floor RC frame & parapet rebar",
    alt: "CPSP Abbottabad front elevation under active upper-floor construction",
  },
  {
    image: "/site-cpsp-interior.webp",
    title: "Brick masonry & slab",
    category: "Site progress",
    subtitle: "Interior walls, openings & testing cylinders",
    alt: "Interior brick masonry walls, concrete slab, and testing cylinders on site",
  },
  {
    image: "/site-cpsp-frame.webp",
    title: "RC frame & formwork",
    category: "Site progress",
    subtitle: "Staircase formwork & timber shoring",
    alt: "Reinforced concrete frame, staircase formwork, and timber shoring at CPSP site",
  },
];

export default function Gallery() {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  return (
    <section id="gallery" className="scroll-mt-24 border-y border-line/80 bg-card/30">
      <div className="mx-auto max-w-[88rem] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <Reveal>
          <SectionHeading
            icon={LuAperture}
            title="Projects & field notes"
            kicker="A visual record of CPSP Abbottabad — from architectural renders to live site execution."
          />
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((photo, index) => (
            <Reveal key={photo.image} delay={index * 0.05}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-card transition-colors hover:border-amber/40">
                <button
                  type="button"
                  onClick={() => setSelected(photo)}
                  aria-label={`View ${photo.title} full size`}
                  className="relative aspect-[4/3] w-full cursor-zoom-in overflow-hidden bg-canvas focus:outline-none focus-visible:ring-2 focus-visible:ring-amber"
                >
                  <img
                    src={photo.image}
                    alt={photo.alt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    loading="lazy"
                  />
                  <span className="pointer-events-none absolute left-3.5 top-3.5 rounded-full border border-white/15 bg-canvas/75 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-amber backdrop-blur">
                    {photo.category}
                  </span>
                  <span className="pointer-events-none absolute bottom-3.5 right-3.5 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-canvas/70 text-white opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
                    <LuExpand size={14} aria-hidden="true" />
                  </span>
                </button>
                <div className="flex items-start justify-between gap-3 p-4 sm:p-5">
                  <div className="min-w-0">
                    <h3 className="font-display text-base font-semibold text-ink sm:text-lg">
                      {photo.title}
                    </h3>
                    <p className="mt-0.5 text-sm text-slate">{photo.subtitle}</p>
                  </div>
                  <span className="shrink-0 font-mono text-xs text-slate">
                    0{index + 1}
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {createPortal(
        <AnimatePresence>
          {selected && (
            <motion.div
              key={selected.image}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setSelected(null)}
              className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-8"
              role="dialog"
              aria-modal="true"
              aria-label={selected.title}
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close image preview"
                className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-canvas/80 text-white transition-colors hover:border-amber hover:text-amber"
              >
                <LuX size={20} aria-hidden="true" />
              </button>
              <motion.figure
                initial={{ scale: 0.96, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.96, opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={(e) => e.stopPropagation()}
                className="max-h-[90vh] max-w-5xl overflow-hidden rounded-2xl border border-line bg-card"
              >
                <img
                  src={selected.image}
                  alt={selected.alt}
                  className="max-h-[78vh] w-auto object-contain"
                />
                <figcaption className="flex items-center justify-between gap-4 border-t border-line px-5 py-3">
                  <div>
                    <p className="font-display text-sm font-semibold text-ink">{selected.title}</p>
                    <p className="text-xs text-slate">{selected.subtitle}</p>
                  </div>
                  <span className="shrink-0 rounded-full border border-amber/30 bg-amber-soft px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-amber">
                    {selected.category}
                  </span>
                </figcaption>
              </motion.figure>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </section>
  );
}
