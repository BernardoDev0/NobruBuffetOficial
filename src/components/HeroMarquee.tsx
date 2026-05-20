const TERMS = [
  "OMAKASE",
  "SASHIMI",
  "NIGUIRI",
  "BARCAS IMPERIAIS",
  "ESTAÇÕES AO VIVO",
  "HOT ROLLS",
  "URAMAKIS",
  "TEMAKI",
  "SAQUÊ PREMIUM",
  "CHEFS CERTIFICADOS",
];

const SEP = "·";

export default function HeroMarquee() {
  const sequence = TERMS.flatMap((t) => [t, SEP]);

  return (
    <div
      className="absolute bottom-0 left-0 right-0 z-20 pointer-events-none select-none"
      aria-hidden="true"
    >
      {/* Top hairline divider */}
      <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-sand-gold/30 to-transparent" />

      <div
        className="relative overflow-hidden py-5"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, #000 12%, #000 88%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, #000 12%, #000 88%, transparent 100%)",
        }}
      >
        <div
          className="flex whitespace-nowrap will-change-transform"
          style={{
            animation: "marquee-slide 38s linear infinite",
          }}
        >
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center shrink-0">
              {sequence.map((term, idx) => {
                const isSep = term === SEP;
                return (
                  <span
                    key={`${dup}-${idx}`}
                    className={`inline-flex items-center mx-6 font-display ${
                      isSep
                        ? "text-sand-gold/50 text-2xl font-light"
                        : "text-warm-offwhite/70 tracking-[0.18em] font-light italic"
                    }`}
                    style={!isSep ? { fontSize: "clamp(1.1rem, 1.6vw, 1.6rem)" } : undefined}
                  >
                    {term}
                  </span>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
