import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function FinalCTA() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtextRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 92%",
          toggleActions: "play none none none",
          fastScrollEnd: true,
          once: true,
        },
      });

      tl.fromTo(
        titleRef.current,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" }
      );

      tl.fromTo(
        subtextRef.current,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
        "-=0.35"
      );

      tl.fromTo(
        buttonsRef.current,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.55, ease: "power2.out" },
        "-=0.3"
      );
    },
    { scope: containerRef }
  );

  const handleWhatsAppRedirect = () => {
    // Elegant standard WhatsApp link
    const text = encodeURIComponent(
      "Olá Nobru Buffet! Gostaria de solicitar um orçamento personalizado para o meu evento."
    );
    window.open(`https://wa.me/5511999999999?text=${text}`, "_blank");
  };

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="contact"
      ref={containerRef}
      className="py-24 md:py-36 bg-teal-premium text-warm-offwhite text-center relative overflow-hidden"
    >
      {/* Decorative fine lines background - purely geometric & suttle, NO elements or icons */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-5">
        <div className="absolute top-0 left-1/4 w-[1px] h-full bg-sand-gold" />
        <div className="absolute top-0 left-2/4 w-[1px] h-full bg-sand-gold" />
        <div className="absolute top-0 left-3/4 w-[1px] h-full bg-sand-gold" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-12 flex flex-col items-center">
        <span className="eyebrow text-sand-gold mb-4">
          Contato & Reservas
        </span>

        {/* Title */}
        <h2
          ref={titleRef}
          className="headline-lg text-warm-offwhite mb-8"
        >
          Vamos montar o buffet <br />
          <span className="text-sand-gold font-light">
            <span className="italic">ideal</span> para o seu evento?
          </span>
        </h2>

        {/* Subtext */}
        <p
          ref={subtextRef}
          className="body-large text-warm-offwhite/85 max-w-xl mb-12"
        >
          Conte o formato, a data e o número de convidados. Retornamos com uma proposta de cardápio personalizada e alinhada ao nível da sua comemoração.
        </p>

        {/* Action Buttons - Text-only, absolutely no icons */}
        <div
          ref={buttonsRef}
          className="flex flex-col sm:flex-row items-center gap-6 w-full sm:w-auto"
        >
          <button
            onClick={handleWhatsAppRedirect}
            className="w-full sm:w-auto px-8 py-4.5 bg-sand-gold hover:bg-warm-offwhite text-charcoal button-label text-xs transition-all duration-300"
          >
            Solicitar orçamento no WhatsApp
          </button>
          <button
            onClick={() => handleScrollTo("specialties")}
            className="w-full sm:w-auto px-8 py-4.5 bg-transparent hover:bg-warm-offwhite/10 text-warm-offwhite border border-warm-offwhite/30 hover:border-warm-offwhite button-label text-xs transition-all duration-300"
          >
            Ver especialidades
          </button>
        </div>

        {/* Footer info text */}
        <div className="mt-24 pt-8 border-t border-sand-gold/10 w-full flex flex-col sm:flex-row justify-between items-center gap-4">
          <span className="text-[10px] text-warm-offwhite/40 tracking-[0.2em] uppercase font-mono">
            NOBRU BUFFET © 2026 // TODOS OS DIREITOS RESERVADOS
          </span>
          <span className="text-[10px] text-warm-offwhite/40 tracking-[0.2em] uppercase font-mono">
            RIO DE JANEIRO - RJ
          </span>
        </div>
      </div>
    </section>
  );
}
