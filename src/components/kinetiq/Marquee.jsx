const ITEMS = [
  "POWER",
  "PRECISION",
  "MOTION",
  "PRIVATE COACHING",
  "STRENGTH",
  "CONDITIONING",
  "BOXING",
  "PHYSIQUE",
];

const Row = ({ hidden }) => (
  <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
    {ITEMS.map((t) => (
      <span key={t} className="flex items-center">
        <span className="font-display px-8 text-2xl font-semibold uppercase tracking-[0.14em] text-[#EDEFF2]/15 md:text-4xl">
          {t}
        </span>
        <span className="h-1.5 w-1.5 rounded-full bg-[#2FA9E0]/50" aria-hidden="true" />
      </span>
    ))}
  </div>
);

export const Marquee = () => (
  <div
    className="relative overflow-hidden border-y border-[#EDEFF2]/6 py-8 md:py-10"
    style={{ background: "#070A0F" }}
    data-testid="editorial-marquee"
  >
    <div className="marquee-track">
      <Row />
      <Row hidden />
    </div>
  </div>
);
