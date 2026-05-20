import { useRef, useMemo } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const MANIFESTO_LINES = [
  "Cada prato",
  "uma cerimônia.",
  "Cada evento",
  "uma assinatura.",
];

const ORBIT_TEXT = "鮨 · OMAKASE · SASHIMI · NOBRU · 寿司 · CERIMÔNIA · 茶 · ALMA JAPONESA · ";

export default function KineticManifesto() {
  const containerRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const orbitRef = useRef<SVGGElement>(null);
  const meshARef = useRef<HTMLDivElement>(null);
  const meshBRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const signatureRef = useRef<HTMLDivElement>(null);
  const kanjiBgRef = useRef<HTMLSpanElement>(null);
  const bottomLineRef = useRef<HTMLDivElement>(null);

  type Token = { type: "word"; chars: string[] } | { type: "space" };
  const splitLines = useMemo<Token[][]>(
    () =>
      MANIFESTO_LINES.map((line) => {
        const tokens: Token[] = [];
        let buf = "";
        for (const ch of line) {
          if (ch === " ") {
            if (buf) {
              tokens.push({ type: "word", chars: Array.from(buf) });
              buf = "";
            }
            tokens.push({ type: "space" });
          } else {
            buf += ch;
          }
        }
        if (buf) tokens.push({ type: "word", chars: Array.from(buf) });
        return tokens;
      }),
    []
  );

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // ============================
      // DESKTOP (≥ 1024px) — full pinned cinematic
      // ============================
      mm.add("(min-width: 1024px)", () => {
        const chars = headlineRef.current?.querySelectorAll<HTMLElement>("[data-char]");
        const charsArr: HTMLElement[] = chars ? Array.from(chars) : [];
        const totalChars = charsArr.length;

        // Smoother spacing
        const charStep = 0.05;
        const charDur = 0.5;
        const revealDuration = totalChars * charStep + charDur;
        const totalDuration = revealDuration + 1.4;

        gsap.set(charsArr, {
          yPercent: 105,
          opacity: 0,
          filter: "blur(10px)",
          transformOrigin: "50% 100%",
        });
        gsap.set(railRef.current, { scaleY: 0, transformOrigin: "top center" });
        gsap.set(eyebrowRef.current, { opacity: 0, y: 24, filter: "blur(6px)" });
        gsap.set(signatureRef.current, { opacity: 0, y: 16 });
        gsap.set(bottomLineRef.current, { opacity: 0, y: 12 });
        gsap.set(kanjiBgRef.current, { opacity: 0, scale: 0.92, yPercent: 4 });
        gsap.set(meshARef.current, { xPercent: -8, yPercent: 4, scale: 1.0, rotate: 0 });
        gsap.set(meshBRef.current, { xPercent: 6, yPercent: -3, scale: 1.0, rotate: 0 });
        gsap.set(orbitRef.current, { rotate: 0, transformOrigin: "center center" });

        const tl = gsap.timeline({
          defaults: { ease: "power1.inOut" },
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: () => `+=${window.innerHeight * 1.8}`,
            pin: stickyRef.current,
            pinSpacing: true,
            scrub: 1.4,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        tl.to(eyebrowRef.current, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.5 }, 0);

        tl.to(
          kanjiBgRef.current,
          { opacity: 0.07, scale: 1.0, yPercent: -10, duration: totalDuration, ease: "none" },
          0
        );

        tl.to(
          railRef.current,
          { scaleY: 1, duration: revealDuration * 0.9, ease: "none" },
          0.1
        );

        tl.to(
          meshARef.current,
          { xPercent: 10, yPercent: -10, scale: 1.18, rotate: 12, duration: totalDuration, ease: "none" },
          0
        );
        tl.to(
          meshBRef.current,
          { xPercent: -8, yPercent: 8, scale: 1.12, rotate: -10, duration: totalDuration, ease: "none" },
          0
        );

        tl.to(
          orbitRef.current,
          { rotate: 200, duration: totalDuration, ease: "none" },
          0
        );

        // Character cascade
        charsArr.forEach((char, idx) => {
          tl.to(
            char,
            {
              yPercent: 0,
              opacity: 1,
              filter: "blur(0px)",
              duration: charDur,
              ease: "power2.out",
            },
            0.5 + idx * charStep
          );
        });

        tl.to(
          signatureRef.current,
          { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
          revealDuration * 0.85
        );

        tl.to(
          bottomLineRef.current,
          { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
          revealDuration * 0.9
        );
      });

      // ============================
      // TABLET (768–1023px) — light pinned, no orbit
      // ============================
      mm.add("(min-width: 768px) and (max-width: 1023px)", () => {
        const chars = headlineRef.current?.querySelectorAll<HTMLElement>("[data-char]");
        const charsArr: HTMLElement[] = chars ? Array.from(chars) : [];
        const totalChars = charsArr.length;

        const charStep = 0.04;
        const charDur = 0.45;
        const revealDuration = totalChars * charStep + charDur;
        const totalDuration = revealDuration + 1.0;

        gsap.set(charsArr, {
          yPercent: 90,
          opacity: 0,
          filter: "blur(6px)",
          transformOrigin: "50% 100%",
        });
        gsap.set(railRef.current, { scaleY: 0, transformOrigin: "top center" });
        gsap.set(eyebrowRef.current, { opacity: 0, y: 18, filter: "blur(4px)" });
        gsap.set(signatureRef.current, { opacity: 0, y: 14 });
        gsap.set(bottomLineRef.current, { opacity: 0, y: 10 });
        gsap.set(kanjiBgRef.current, { opacity: 0, scale: 0.94 });
        gsap.set(meshARef.current, { xPercent: -4, yPercent: 2, scale: 1.0 });
        gsap.set(meshBRef.current, { xPercent: 3, yPercent: -2, scale: 1.0 });

        const tl = gsap.timeline({
          defaults: { ease: "power1.inOut" },
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: () => `+=${window.innerHeight * 1.3}`,
            pin: stickyRef.current,
            pinSpacing: true,
            scrub: 1.3,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        tl.to(eyebrowRef.current, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.5 }, 0);
        tl.to(kanjiBgRef.current, { opacity: 0.06, scale: 1.0, duration: totalDuration, ease: "none" }, 0);
        tl.to(railRef.current, { scaleY: 1, duration: revealDuration * 0.85, ease: "none" }, 0.1);
        tl.to(meshARef.current, { xPercent: 6, yPercent: -6, scale: 1.12, duration: totalDuration, ease: "none" }, 0);
        tl.to(meshBRef.current, { xPercent: -4, yPercent: 4, scale: 1.08, duration: totalDuration, ease: "none" }, 0);

        charsArr.forEach((char, idx) => {
          tl.to(
            char,
            {
              yPercent: 0,
              opacity: 1,
              filter: "blur(0px)",
              duration: charDur,
              ease: "power2.out",
            },
            0.4 + idx * charStep
          );
        });

        tl.to(signatureRef.current, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, revealDuration * 0.8);
        tl.to(bottomLineRef.current, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, revealDuration * 0.88);
      });

      // ============================
      // MOBILE (< 768px) — NO pin, gentle staggered fade-in
      // ============================
      mm.add("(max-width: 767px)", () => {
        const chars = headlineRef.current?.querySelectorAll<HTMLElement>("[data-char]");
        const charsArr: HTMLElement[] = chars ? Array.from(chars) : [];

        gsap.set(charsArr, {
          yPercent: 50,
          opacity: 0,
          filter: "blur(4px)",
          transformOrigin: "50% 100%",
        });
        gsap.set(eyebrowRef.current, { opacity: 0, y: 14 });
        gsap.set(railRef.current, { scaleY: 0, transformOrigin: "top center" });
        gsap.set(signatureRef.current, { opacity: 0, y: 12 });
        gsap.set(bottomLineRef.current, { opacity: 0, y: 8 });
        gsap.set(kanjiBgRef.current, { opacity: 0.05, scale: 1.0 });
        gsap.set(meshARef.current, { xPercent: 0, yPercent: 0 });
        gsap.set(meshBRef.current, { xPercent: 0, yPercent: 0 });

        const tl = gsap.timeline({
          defaults: { ease: "power2.out" },
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 78%",
            toggleActions: "play none none reverse",
          },
        });

        tl.to(eyebrowRef.current, { opacity: 1, y: 0, duration: 0.7 }, 0);

        tl.to(
          railRef.current,
          { scaleY: 1, duration: 1.4, ease: "power2.inOut" },
          0.05
        );

        // Smooth per-line stagger (split by line ranges)
        // Reveal chars line by line with subtle stagger
        const linesMap: HTMLElement[][] = [];
        let cursor = 0;
        splitLines.forEach((line) => {
          const lineCharCount = line.reduce(
            (sum, tok) => sum + (tok.type === "word" ? tok.chars.length : 1),
            0
          );
          linesMap.push(charsArr.slice(cursor, cursor + lineCharCount));
          cursor += lineCharCount;
        });

        linesMap.forEach((lineChars, lineIdx) => {
          tl.to(
            lineChars,
            {
              yPercent: 0,
              opacity: 1,
              filter: "blur(0px)",
              duration: 0.65,
              stagger: 0.018,
              ease: "power2.out",
            },
            0.25 + lineIdx * 0.28
          );
        });

        tl.to(signatureRef.current, { opacity: 1, y: 0, duration: 0.6 }, "-=0.4");
        tl.to(bottomLineRef.current, { opacity: 1, y: 0, duration: 0.5 }, "-=0.35");
      });

      return () => {
        mm.revert();
      };
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative bg-warm-offwhite text-charcoal border-t border-sand-gold/15 overflow-hidden"
      aria-label="Manifesto Nobru"
    >
      <div
        ref={stickyRef}
        className="relative w-full min-h-[100dvh] overflow-hidden flex items-center py-20 sm:py-24 md:py-20 lg:py-0"
      >
        {/* Mesh blobs */}
        <div
          ref={meshARef}
          className="absolute -top-20 -right-20 md:-top-32 md:-right-32 w-[120vw] sm:w-[90vw] md:w-[80vw] aspect-square max-w-[1100px] pointer-events-none will-change-transform"
          style={{
            background:
              "radial-gradient(circle at 35% 40%, rgba(212,180,131,0.22) 0%, rgba(212,180,131,0.08) 35%, transparent 65%)",
            filter: "blur(28px)",
          }}
          aria-hidden="true"
        />
        <div
          ref={meshBRef}
          className="absolute -bottom-32 -left-20 md:-bottom-40 md:-left-40 w-[100vw] sm:w-[80vw] md:w-[70vw] aspect-square max-w-[900px] pointer-events-none will-change-transform"
          style={{
            background:
              "radial-gradient(circle at 60% 60%, rgba(37,110,105,0.10) 0%, rgba(37,110,105,0.04) 40%, transparent 70%)",
            filter: "blur(36px)",
          }}
          aria-hidden="true"
        />

        {/* Giant background kanji — clamp scales perfectly for all viewports */}
        <span
          ref={kanjiBgRef}
          className="absolute select-none pointer-events-none font-display text-charcoal leading-none"
          style={{
            fontSize: "clamp(18rem, 60vw, 56rem)",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            opacity: 0,
            mixBlendMode: "multiply",
            fontWeight: 300,
          }}
          aria-hidden="true"
        >
          鮨
        </span>

        {/* Vertical hairline rail — desktop only (cleaner mobile) */}
        <div className="hidden md:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px pointer-events-none">
          <div
            ref={railRef}
            className="w-full h-full bg-gradient-to-b from-transparent via-sand-gold/40 to-transparent"
            style={{ transform: "scaleY(0)", transformOrigin: "top center" }}
          />
        </div>

        {/* Mobile hairline — left-edge accent */}
        <div className="md:hidden absolute top-16 bottom-24 left-4 w-px pointer-events-none">
          <div
            className="w-full h-full bg-gradient-to-b from-transparent via-sand-gold/30 to-transparent"
            aria-hidden="true"
          />
        </div>

        {/* Content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 md:px-12 lg:px-16 grid grid-cols-12 gap-6 md:gap-10 lg:gap-12 items-center">
          {/* Headline column */}
          <div className="col-span-12 lg:col-span-9 flex flex-col justify-center">
            <div
              ref={eyebrowRef}
              className="flex items-center gap-3 mb-8 sm:mb-10"
            >
              <span className="h-[1px] w-8 sm:w-10 bg-teal-premium/60" />
              <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.28em] text-teal-premium">
                Manifesto · 心
              </span>
            </div>

            <div
              ref={headlineRef}
              className="font-display font-light text-charcoal tracking-[-0.02em] select-none"
              style={{
                fontSize: "clamp(2rem, 8.5vw, 8rem)",
                lineHeight: 1.15,
              }}
            >
              {splitLines.map((line, lineIdx) => {
                const isAccent = lineIdx === 1 || lineIdx === 3;
                return (
                  <div
                    key={lineIdx}
                    className={`block overflow-hidden ${
                      isAccent
                        ? "italic text-teal-premium pl-[0.6em] sm:pl-[1em] lg:pl-[1.2em]"
                        : ""
                    }`}
                    style={{
                      paddingTop: "0.2em",
                      paddingBottom: "0.25em",
                      marginTop: "-0.2em",
                      marginBottom: "-0.2em",
                    }}
                  >
                    {line.map((tok, tokIdx) =>
                      tok.type === "space" ? (
                        <span
                          key={`s-${tokIdx}`}
                          data-char
                          className="inline-block will-change-transform align-baseline"
                          style={{
                            transformOrigin: "50% 100%",
                            verticalAlign: "baseline",
                            whiteSpace: "pre",
                          }}
                        >
                          {" "}
                        </span>
                      ) : (
                        <span
                          key={`w-${tokIdx}`}
                          className="inline-block align-baseline"
                          style={{
                            whiteSpace: "nowrap",
                            verticalAlign: "baseline",
                          }}
                        >
                          {tok.chars.map((ch, chIdx) => (
                            <span
                              key={chIdx}
                              data-char
                              className="inline-block will-change-transform align-baseline"
                              style={{
                                transformOrigin: "50% 100%",
                                verticalAlign: "baseline",
                              }}
                            >
                              {ch}
                            </span>
                          ))}
                        </span>
                      )
                    )}
                  </div>
                );
              })}
            </div>

            <div
              ref={signatureRef}
              className="mt-10 sm:mt-12 lg:mt-14 flex items-center gap-3 sm:gap-4 max-w-md"
            >
              <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-[0.3em] text-sand-gold whitespace-nowrap">
                — Nobru Buffet
              </span>
              <span className="flex-1 h-[1px] bg-charcoal/10" />
              <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-[0.2em] text-charcoal/40 whitespace-nowrap">
                EST · MMXVIII
              </span>
            </div>
          </div>

          {/* Orbit ring — desktop only */}
          <div className="hidden lg:flex col-span-3 items-center justify-center">
            <div className="relative w-[220px] xl:w-[260px] aspect-square">
              <div className="absolute inset-0 rounded-full border border-sand-gold/20" />
              <div className="absolute inset-6 rounded-full border border-teal-premium/15" />

              <svg
                viewBox="0 0 260 260"
                className="absolute inset-0 w-full h-full will-change-transform"
                aria-hidden="true"
              >
                <defs>
                  <path
                    id="kineticOrbit"
                    d="M 130,130 m -108,0 a 108,108 0 1,1 216,0 a 108,108 0 1,1 -216,0"
                  />
                </defs>
                <g ref={orbitRef}>
                  <text
                    fill="#256E69"
                    fontFamily="'JetBrains Mono', monospace"
                    fontSize="11"
                    letterSpacing="4"
                    style={{ textTransform: "uppercase" }}
                  >
                    <textPath href="#kineticOrbit" startOffset="0">
                      {ORBIT_TEXT.repeat(2)}
                    </textPath>
                  </text>
                </g>
              </svg>

              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-sand-gold" />
              </div>

              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-display text-5xl text-charcoal/70 font-light translate-y-12">
                  心
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom indicator — fully responsive */}
        <div
          ref={bottomLineRef}
          className="absolute bottom-6 sm:bottom-8 md:bottom-10 left-6 sm:left-8 md:left-12 right-6 sm:right-8 md:right-12 flex justify-between items-center text-[8px] sm:text-[9px] font-mono uppercase tracking-[0.25em] sm:tracking-[0.3em] text-charcoal/35 pointer-events-none gap-4"
        >
          <span className="truncate">RJ · BR · 22°54′S</span>
          <span className="truncate text-right">NIHON NO TAMASHII</span>
        </div>
      </div>
    </section>
  );
}
