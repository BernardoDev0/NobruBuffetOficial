import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function EditorialSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const accentLineRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const sectionTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 92%",
          toggleActions: "play none none none",
          fastScrollEnd: true,
          once: true,
        },
      });

      sectionTl.fromTo(
        headlineRef.current,
        { clipPath: "inset(100% 0% 0% 0%)", y: 30 },
        { clipPath: "inset(0% 0% 0% 0%)", y: 0, duration: 0.8, ease: "power3.out" }
      );

      sectionTl.fromTo(
        accentLineRef.current,
        { scaleX: 0, transformOrigin: "left" },
        { scaleX: 1, duration: 0.6, ease: "power2.inOut" },
        "-=0.5"
      );

      sectionTl.fromTo(
        textRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" },
        "-=0.4"
      );

      sectionTl.fromTo(
        imageContainerRef.current,
        { clipPath: "inset(0% 0% 100% 0%)", autoAlpha: 0 },
        { clipPath: "inset(0% 0% 0% 0%)", autoAlpha: 1, duration: 1.0, ease: "power3.out" },
        "-=0.7"
      );

      sectionTl.fromTo(
        imgRef.current,
        { yPercent: -8, scale: 1.04 },
        { yPercent: 0, scale: 1.0, duration: 1.0, ease: "power2.out" },
        "-=1.0"
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-24 md:py-36 bg-warm-offwhite overflow-hidden relative"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
        {/* Editorial Text - Left Side (cols 1 to 6) */}
        <div className="lg:col-span-6 flex flex-col justify-center">
          <span className="eyebrow text-teal-premium mb-4">
            Posicionamento
          </span>

          <h2
            ref={headlineRef}
            className="headline-lg text-charcoal mb-8"
            style={{ clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)" }}
          >
            Japonês como assinatura. <br />
            <span className="text-teal-premium font-light">
              Buffet completo como <span className="italic">entrega</span>.
            </span>
          </h2>

          <div
            ref={accentLineRef}
            className="w-24 h-[1px] bg-sand-gold mb-8 origin-left"
          />

          <p
            ref={textRef}
            className="body-large text-charcoal/70 max-w-xl"
          >
            Unimos a precisão da gastronomia japonesa com a estrutura de um buffet completo para eventos de todos os formatos. Cada corte, cada montagem e cada serviço é planejado sob medida para garantir elegância silenciosa e alta sofisticação.
          </p>
        </div>

        {/* Cinematic Imagery Grid - Right Side (cols 7 to 12) */}
        <div className="lg:col-span-6">
          <div
            ref={imageContainerRef}
            className="aspect-[4/5] w-full overflow-hidden bg-charcoal relative"
            style={{ clipPath: "inset(0% 0% 100% 0%)" }}
          >
            {/* Subtle overlay */}
            <div className="absolute inset-0 bg-teal-premium/10 z-10 mix-blend-multiply pointer-events-none" />
            <img
              ref={imgRef}
              src="https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&w=1200&q=80"
              alt="Corte preciso de peixe cru por um Chef Chef Japonês premium"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover select-none"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
