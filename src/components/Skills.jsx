import { useState } from "react";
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
  LuHardHat,
  LuShieldCheck,
} from "react-icons/lu";
import { SiAutocad, SiAutodeskrevit } from "react-icons/si";
import SectionHeading from "./SheetHeading.jsx";
import Reveal from "./Reveal.jsx";
import { profile } from "../data.js";

function Tile({ bg, text, size = 44 }) {
  return (
    <span
      className="flex shrink-0 items-center justify-center rounded-xl font-display font-bold text-white"
      style={{
        background: bg,
        width: size,
        height: size,
        fontSize: text.length > 2 ? 12 : 18,
      }}
      aria-hidden="true"
    >
      {text}
    </span>
  );
}

function Logo({ item, size = "lg" }) {
  const [failed, setFailed] = useState(false);
  const boxClass = size === "lg" ? "h-12 w-12 rounded-xl" : "h-8 w-8 rounded-md";
  const iconSize = size === "lg" ? 26 : 18;

  if (item.logo && !failed) {
    return (
      <span
        className={`flex shrink-0 items-center justify-center overflow-hidden shadow-sm ring-1 ring-line ${boxClass} ${
          item.logoBg ? "bg-white p-1.5" : ""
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
      <span
        className={`flex shrink-0 items-center justify-center bg-white shadow-sm ring-1 ring-line ${boxClass}`}
      >
        <I size={iconSize} color={item.color} aria-hidden="true" />
      </span>
    );
  }
  if (item.tile) {
    return (
      <Tile
        bg={item.tile.bg}
        text={item.tile.text}
        size={size === "lg" ? 48 : 32}
      />
    );
  }
  const I = item.icon;
  return <I size={18} className="shrink-0 text-amber-deep" aria-hidden="true" />;
}

const software = [
  { brandIcon: SiAutocad, color: "#E51050", name: "AutoCAD", role: "Drafting" },
  { brandIcon: SiAutodeskrevit, color: "#186BFF", name: "Revit", role: "BIM" },
  { tile: { bg: "#1F3A5F", text: "ETABS" }, name: "ETABS", role: "Structural", logo: "/etabs.png", logoBg: true },
  { tile: { bg: "#2B6CB0", text: "SAP" }, name: "SAP2000", role: "Analysis", logo: "/sap2000.jpg", logoBg: true },
  { tile: { bg: "#005F9E", text: "SK" }, name: "SketchUp", role: "3D Modeling", logo: "/sketchup.jpg", logoBg: true },
  { tile: { bg: "#0A7336", text: "SG" }, name: "SewerGEMS", role: "Hydraulics", logo: "/sewergems.jpg", logoCover: true },
  { tile: { bg: "#C74634", text: "P6" }, name: "Primavera P6", role: "Scheduling", logo: "/primavera.png" },
];

const capabilityGroups = [
  {
    title: "Planning & Estimation",
    caption: "Project delivery",
    items: [
      { icon: LuRuler, name: "Quantity take-off" },
      { icon: LuClipboardList, name: "BOQ preparation" },
      { icon: LuTrendingUp, name: "Rate analysis" },
      { icon: LuCalculator, name: "Cost estimation" },
      { icon: LuNetwork, name: "WBS & resource planning" },
      { icon: LuListChecks, name: "Bar bending schedules" },
    ],
  },
  {
    title: "Geotechnical & Field",
    caption: "Ground & site",
    items: [
      { icon: LuHardHat, name: "Site supervision" },
      { icon: LuShieldCheck, name: "Quality control" },
      { icon: LuLayers, name: "Geotechnical engineering" },
      { icon: LuBuilding2, name: "Foundation design" },
      { icon: LuSearchCheck, name: "Site investigation" },
    ],
  },
];

const officeTools = [
  { tile: { bg: "#107C41", text: "X" }, name: "Excel", logo: "/excel.svg", logoBg: true },
  { tile: { bg: "#185ABD", text: "W" }, name: "Word", logo: "/word.svg", logoBg: true },
  { tile: { bg: "#C43E1C", text: "P" }, name: "PowerPoint", logo: "/powerpoint.svg", logoBg: true },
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

        {/* Row 1: Full-width Software Stack */}
        <Reveal>
          <div className="rounded-2xl border border-line bg-card p-5 shadow-card sm:p-6">
            <div className="mb-5 flex items-center justify-between gap-3 border-b border-line pb-3">
              <h3 className="font-display text-lg font-semibold text-ink">
                Engineering Software
              </h3>
              <span className="font-mono text-[10px] uppercase tracking-wider text-amber-deep">
                7 tools
              </span>
            </div>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
              {software.map((item) => (
                <li
                  key={item.name}
                  className="group flex flex-col items-center gap-2.5 rounded-xl border border-line/70 bg-canvas/70 px-3 py-4 text-center transition-colors hover:border-amber/40 hover:bg-amber-soft/50"
                >
                  <Logo item={item} size="lg" />
                  <div>
                    <p className="text-sm font-medium text-ink">{item.name}</p>
                    <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-slate">
                      {item.role}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* Row 2: Two balanced Core Capability cards */}
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          {capabilityGroups.map((group, gi) => (
            <Reveal key={group.title} delay={gi * 0.06}>
              <div className="h-full rounded-2xl border border-line bg-card p-5 shadow-card sm:p-6">
                <div className="mb-4 flex items-center justify-between gap-3 border-b border-line pb-3">
                  <h3 className="font-display text-lg font-semibold text-ink">
                    {group.title}
                  </h3>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-amber-deep">
                    {group.caption}
                  </span>
                </div>
                <ul className="grid gap-2.5 sm:grid-cols-2">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex min-h-12 items-center gap-3 rounded-xl border border-line/70 bg-canvas/70 px-3.5 py-2.5 text-sm text-ink transition-colors hover:border-amber/30 hover:bg-amber-soft/50"
                    >
                      <Logo item={item} size="sm" />
                      <span>{item.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Row 3: Supporting Tools & Languages */}
        <Reveal delay={0.1}>
          <div className="mt-5 grid gap-5 rounded-2xl border border-line bg-card p-5 shadow-card sm:p-6 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-10">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-slate">
                Microsoft 365
              </span>
              <ul className="flex flex-wrap gap-2">
                {officeTools.map((item) => (
                  <li
                    key={item.name}
                    className="inline-flex items-center gap-2 rounded-lg border border-line/70 bg-canvas/70 py-1.5 pl-1.5 pr-3 text-xs font-medium text-ink"
                  >
                    <Logo item={item} size="sm" />
                    <span>{item.name}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-3 border-t border-line pt-4 sm:flex-row sm:items-center sm:gap-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <span className="flex items-center gap-2 font-display text-base font-semibold text-ink">
                <LuLanguages size={18} className="text-amber-deep" aria-hidden="true" />
                Languages
              </span>
              <ul className="flex flex-wrap gap-x-6 gap-y-1.5 text-sm text-slate">
                {profile.languages.map((l) => (
                  <li key={l.name}>
                    <span className="font-medium text-ink">{l.name}</span> · {l.level}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
