import {
  LuWrench,
  LuRuler,
  LuClipboardList,
  LuTrendingUp,
  LuCalculator,
  LuNetwork,
  LuListChecks,
  LuLanguages,
  LuLayers,
  LuBuilding2,
  LuSearchCheck,
} from "react-icons/lu";
import { useState } from "react";
import { SiAutocad, SiAutodeskrevit } from "react-icons/si";
import SectionHeading from "./SheetHeading.jsx";
import Reveal from "./Reveal.jsx";
import { profile } from "../data.js";

// Logo tile: brand colour + letters (used where no official icon is bundled).
// To use an official logo image instead, place the file in public/ and set
// logo: "/etabs.png" (or "/logos/excel.png") on that item below.
function Tile({ bg, text, size = 36 }) {
  return (
    <span
      className="flex shrink-0 items-center justify-center rounded-md font-display font-bold text-white"
      style={{ background: bg, width: size, height: size, fontSize: text.length > 2 ? 11 : 17 }}
      aria-hidden="true"
    >
      {text}
    </span>
  );
}

function Logo({ item }) {
  const [failed, setFailed] = useState(false);
  // If the logo file fails to load, fall back to the tile below.
  if (item.logo && !failed) {
    return (
      <span
        className={`flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-md shadow-sm ring-1 ring-line ${
          item.logoBg ? "bg-white p-1" : ""
        }`}
      >
        <img
          src={item.logo}
          alt=""
          onError={() => setFailed(true)}
          className={`h-full w-full ${item.logoCover ? "object-cover object-center" : "object-contain"}`}
        />
      </span>
    );
  }
  if (item.brandIcon) {
    const I = item.brandIcon;
    return (
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-white shadow-sm ring-1 ring-line">
        <I size={22} color={item.color} aria-hidden="true" />
      </span>
    );
  }
  if (item.tile) return <Tile bg={item.tile.bg} text={item.tile.text} />;
  const I = item.icon;
  return <I size={18} className="shrink-0 text-amber-deep" aria-hidden="true" />;
}

const groups = [
  {
    title: "Design & Analysis",
    caption: "Design software",
    items: [
      { brandIcon: SiAutocad, color: "#E51050", name: "AutoCAD" },
      { brandIcon: SiAutodeskrevit, color: "#186BFF", name: "Revit" },
      { tile: { bg: "#1F3A5F", text: "ETABS" }, name: "ETABS", logo: "/etabs.png", logoBg: true },
      { tile: { bg: "#2B6CB0", text: "SAP" }, name: "SAP2000", logo: "/sap2000.jpg", logoBg: true },
      { tile: { bg: "#005F9E", text: "SK" }, name: "SketchUp", logo: "/sketchup.jpg", logoBg: true },
      { tile: { bg: "#0A7336", text: "SG" }, name: "SewerGEMS", logo: "/sewergems.jpg", logoCover: true },
    ],
  },
  {
    title: "Planning & Estimation",
    caption: "Project delivery",
    items: [
      { tile: { bg: "#C74634", text: "P6" }, name: "Primavera P6", logo: "/primavera.png" },
      { icon: LuRuler, name: "Quantity take-off" },
      { icon: LuClipboardList, name: "BOQ preparation" },
      { icon: LuTrendingUp, name: "Rate analysis" },
      { icon: LuCalculator, name: "Cost estimation" },
      { icon: LuNetwork, name: "WBS & resource planning" },
      { icon: LuListChecks, name: "Bar bending schedules" },
    ],
    supporting: [
      { tile: { bg: "#107C41", text: "X" }, name: "Excel", logo: "/excel.svg", logoBg: true },
      { tile: { bg: "#185ABD", text: "W" }, name: "Word", logo: "/word.svg", logoBg: true },
      { tile: { bg: "#C43E1C", text: "P" }, name: "PowerPoint", logo: "/powerpoint.svg", logoBg: true },
    ],
  },
  {
    title: "Geotechnical & Field",
    caption: "Ground & site",
    items: [
      { icon: LuLayers, name: "Geotechnical engineering" },
      { icon: LuBuilding2, name: "Foundation design" },
      { icon: LuSearchCheck, name: "Site investigation" },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24">
      <div className="mx-auto max-w-[88rem] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
        <Reveal>
          <SectionHeading
            icon={LuWrench}
            title="Tools & Skills"
            kicker="The software and methods behind the drawings, schedules and estimates"
          />
        </Reveal>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {groups.map((group, gi) => (
            <Reveal key={group.title} delay={gi * 0.08}>
              <div className="h-full rounded-2xl border border-line bg-card p-5 shadow-card sm:p-6">
                <div className="mb-4 flex items-center justify-between gap-3 border-b border-line pb-3">
                  <h3 className="font-display text-lg font-semibold text-ink">{group.title}</h3>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-amber-deep">
                    {group.caption}
                  </span>
                </div>
                <ul className="grid grid-cols-2 gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex min-h-14 items-center gap-2.5 rounded-xl border border-line/70 bg-canvas/70 px-2.5 py-2 text-sm leading-snug text-ink transition-colors hover:border-amber/30 hover:bg-amber-soft/60 sm:px-3"
                    >
                      <Logo item={item} />
                      <span>{item.name}</span>
                    </li>
                  ))}
                </ul>
                {group.supporting && (
                  <div className="mt-4 border-t border-line pt-3">
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <p className="text-xs font-medium text-slate">Microsoft 365</p>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-slate">Documentation</p>
                    </div>
                    <ul className="flex flex-wrap gap-2">
                      {group.supporting.map((item) => (
                        <li
                          key={item.name}
                          className="inline-flex items-center gap-2 rounded-lg border border-line/70 bg-canvas/70 py-1.5 pl-1.5 pr-2.5 text-xs font-medium text-ink"
                        >
                          <Logo item={item} />
                          <span>{item.name}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.1}>
          <div className="mt-5 flex flex-col gap-4 rounded-2xl border border-line bg-card p-6 shadow-card sm:flex-row sm:items-center sm:gap-8 sm:p-7">
            <span className="flex items-center gap-2.5 font-display text-lg font-semibold text-ink">
              <LuLanguages size={18} className="text-amber-deep" aria-hidden="true" />
              Languages
            </span>
            <ul className="flex flex-wrap gap-x-8 gap-y-2 text-[15px] text-slate">
              {profile.languages.map((l) => (
                <li key={l.name}>
                  <span className="font-medium text-ink">{l.name}</span> · {l.level}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
