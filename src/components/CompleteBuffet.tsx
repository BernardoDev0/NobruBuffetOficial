import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function CompleteBuffet() {
  const outerContainerRef = useRef<HTMLDivElement>(null);
  const leftContentRef = useRef<HTMLDivElement>(null);
  const rightContentRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const gridItemsRef = useRef<HTMLDivElement>(null);
  const parallaxImgRef = useRef<HTMLImageElement>(null);

  const menuCategories = [
    "Finger food",
    "Massas",
    "Carnes",
    "Saladas",
    "Sobremesas",
    "Coffee break",
    "Jantares privados",
    "Eventos corporativos",
    "Casamentos",
    "Aniversários",
    "Formaturas",
  ];

  useGSAP(
    () => {
      // Unified timeline for CompleteBuffet
      const buffetTl = gsap.timeline({
        scrollTrigger: {
          trigger: outerContainerRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });

      // Animate title
      buffetTl.fromTo(
        titleRef.current,
        { clipPath: "inset(100% 0% 0% 0%)", y: 35 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          y: 0,
          duration: 1.1,
          ease: "power3.out",
        }
      );

      // Animate list items
      const textItems = gridItemsRef.current?.children;
      if (textItems) {
        buffetTl.fromTo(
          Array.from(textItems),
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, stagger: 0.05, duration: 0.8, ease: "power2.out" },
          "-=0.7"
        );
      }

      // Left-to-right elegant image reveal with clipPath inset
      if (rightContentRef.current && parallaxImgRef.current) {
        buffetTl.fromTo(
          rightContentRef.current,
          {
            clipPath: "inset(0% 100% 0% 0%)",
            autoAlpha: 0,
          },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            autoAlpha: 1,
            duration: 1.8,
            ease: "power4.inOut",
          },
          "-=1.2"
        );

        buffetTl.fromTo(
          parallaxImgRef.current,
          {
            xPercent: -12,
            scale: 1.06,
          },
          {
            xPercent: 0,
            scale: 1.0,
            duration: 1.8,
            ease: "power3.out",
          },
          "-=1.8"
        );
      }
    },
    { scope: outerContainerRef }
  );

  return (
    <section
      id="events"
      ref={outerContainerRef}
      className="bg-teal-premium text-warm-offwhite min-h-screen flex items-center py-24 lg:py-0 overflow-hidden relative"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Editorial Text list - Left (cols 1 to 7) */}
        <div ref={leftContentRef} className="lg:col-span-7 z-10">
          <span className="eyebrow text-sand-gold mb-4">
            Também fazemos buffet completo
          </span>

          <h2
            ref={titleRef}
            className="headline-lg text-warm-offwhite mb-6 font-light"
            style={{ clipPath: "inset(100% 0% 0% 0%)" }}
          >
            Nosso foco é japonês. <br />
            <span className="text-sand-gold font-light">
              Mas oferecemos buffet <span className="italic">completo</span> para o seu evento.
            </span>
          </h2>

          <p className="body-large text-warm-offwhite/80 mb-10 max-w-xl">
            Embora nossa grande paixão e assinatura seja a culinária oriental de prestígio, oferecemos soluções gastronômicas integradas com um buffet completo e diversificado. Preparamos jantares temáticos, carnes nobres grelhadas, massas requintadas e finger foods modernos, garantindo uma recepção harmoniosa para 100% dos seus convidados.
          </p>

          {/* Premium Thin Line Grid - Clean typography only */}
          <div
            ref={gridItemsRef}
            className="grid grid-cols-2 md:grid-cols-3 border-t border-sand-gold/15"
          >
            {menuCategories.map((cat, i) => (
              <div
                key={i}
                className="py-5 border-b border-sand-gold/15 pr-4 flex flex-col justify-between"
              >
                <span className="text-xs text-sand-gold/50 font-mono mb-2">
                  0{i + 1}
                </span>
                <span className="body-regular font-light text-warm-offwhite">
                  {cat}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Parallax Dining Showcase Image - Right (cols 8 to 12) */}
        <div
          ref={rightContentRef}
          className="lg:col-span-12 xl:col-span-5 flex justify-center overflow-hidden bg-charcoal"
          style={{ clipPath: "inset(0% 100% 0% 0%)", opacity: 0, visibility: "hidden" }}
        >
          <div className="w-full aspect-video lg:aspect-[3/4] overflow-hidden relative">
            {/* Elegant vignette layout shadow */}
            <div className="absolute inset-0 bg-charcoal/20 z-10 pointer-events-none" />
            <img
              ref={parallaxImgRef}
              src="https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1200&q=80"
              alt="Mesa de Buffet Completo de Alto Padrão gastronômico com iguarias deliciosas"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover select-none"
            />
            {/* Ambient branding overlay watermark */}
            <div className="absolute bottom-8 right-8 z-20 hidden lg:block">
              <span className="font-display italic text-lg text-sand-gold pr-2">
                Curadoria
              </span>
              <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-warm-offwhite">
                Nobru
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
