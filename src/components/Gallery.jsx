import { LuAperture, LuImagePlus } from "react-icons/lu";
import { gallery } from "../data.js";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SheetHeading.jsx";

function BuildingSketch() {
  return (
    <svg viewBox="0 0 640 360" className="h-full w-full" fill="none" aria-hidden="true">
      <path d="M75 298h490M127 298V99h386v199M127 132h386M127 197h386M127 252h386" stroke="currentColor" className="text-line" strokeWidth="2" />
      <path d="M173 298V132h294v166M173 197h294M173 252h294M246 132v166M394 132v166" stroke="currentColor" className="text-amber/80" strokeWidth="2" />
      <path d="M95 83h450M105 75v16M535 75v16M100 318h438" stroke="currentColor" className="text-slate/60" strokeWidth="1.5" />
      <path d="M320 99V44m-9 10 9-10 9 10" stroke="currentColor" className="text-amber" strokeWidth="2" />
      <circle cx="320" cy="197" r="152" stroke="currentColor" className="text-line/80" strokeDasharray="4 10" />
    </svg>
  );
}

export default function Gallery() {
  return (
    <section id="gallery" className="scroll-mt-24 border-y border-line/80 bg-card/30">
      <div className="mx-auto max-w-[88rem] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <Reveal>
          <SectionHeading
            icon={LuAperture}
            title="Projects & field notes"
            kicker="A growing visual record of engineering work and places along the way."
          />
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {gallery.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.06} className="sm:col-span-2 lg:col-span-2">
              <article className="group h-full overflow-hidden rounded-2xl border border-line bg-card">
                <div className="relative aspect-[1.55] overflow-hidden bg-canvas">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={`${item.title} project`}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[radial-gradient(circle_at_50%_45%,rgba(194,239,133,0.08),transparent_58%)] p-6 text-slate">
                      <BuildingSketch />
                      <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full border border-line bg-canvas/90 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-slate">
                        <LuImagePlus size={13} aria-hidden="true" />
                        Add project photo
                      </span>
                    </div>
                  )}
                  <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-canvas/75 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-amber backdrop-blur">
                    {item.category}
                  </span>
                </div>
                <div className="flex items-start justify-between gap-4 p-5 sm:p-6">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-ink">{item.title}</h3>
                    <p className="mt-1 text-sm text-slate">{item.description}</p>
                  </div>
                  <span className="font-mono text-xs text-slate">0{index + 1}</span>
                </div>
              </article>
            </Reveal>
          ))}
          {[
            {
              image: "/building-exterior.png",
              title: "Building exterior",
              alt: "Exterior architectural rendering of a two-storey building",
            },
            {
              image: "/building-interior.png",
              title: "Interior hall",
              alt: "Interior architectural rendering of a large hall",
            },
          ].map((photo, index) => (
            <Reveal key={photo.image} delay={0.15 + index * 0.05} className="min-w-0">
              <figure className="overflow-hidden rounded-2xl border border-line bg-card">
                <div className="aspect-video bg-canvas p-2 sm:p-3">
                  <img
                    src={photo.image}
                    alt={photo.alt}
                    className="h-full w-full object-contain"
                    loading="lazy"
                  />
                </div>
                <figcaption className="border-t border-line px-4 py-3 font-display text-sm font-medium text-ink">
                  {photo.title}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
