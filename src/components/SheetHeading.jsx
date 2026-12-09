export default function SectionHeading({ icon: Icon, title, kicker }) {
  return (
    <div className="mb-10">
      <div className="flex items-center gap-3.5">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-soft text-amber">
          <Icon size={20} aria-hidden="true" />
        </span>
        <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          {title}
        </h2>
      </div>
      {kicker && <p className="mt-3 max-w-xl text-slate">{kicker}</p>}
    </div>
  );
}
