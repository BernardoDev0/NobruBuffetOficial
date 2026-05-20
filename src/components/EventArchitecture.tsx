import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function EventArchitecture() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoWrapperRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const glassPanelRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const isMobile = window.innerWidth < 1024;

      // Parallax zoom effect for the background image
      gsap.fromTo(
        imageRef.current,
        { scale: 1.15, yPercent: -10 },
        {
          scale: 1.0,
          yPercent: 10,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );

      if (!isMobile) {
        // Short pin with scrub to focus on the epic scenery
        gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "+=50%",
            pin: true,
            scrub: true,
          },
        });

        // Entrance animation of the floating glass control panel
        gsap.fromTo(
          glassPanelRef.current,
          { opacity: 0, y: 50, scale: 0.95, backdropFilter: "blur(0px)" },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            backdropFilter: "blur(16px)",
            duration: 1.2,
            scrollTrigger: {
              trigger: glassPanelRef.current,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );
      } else {
        // Simple scroll entrance
        gsap.fromTo(
          glassPanelRef.current,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 1.0,
            scrollTrigger: {
              trigger: glassPanelRef.current,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-charcoal"
    >
      {/* Background Media Container */}
      <div
        ref={videoWrapperRef}
        className="absolute inset-0 w-full h-full object-cover z-0 overflow-hidden"
      >
        <img
          ref={imageRef}
          className="w-full h-full object-cover scale-110"
          referrerPolicy="no-referrer"
          src="https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=1920&q=80"
          alt="Luxury banquet setup"
        />
        {/* Gritty upscale lighting shadow */}
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/60 via-charcoal/40 to-charcoal/80 z-10" />
      </div>

      {/* Floating Glass Overlaid Editorial Control Panel - NO icons */}
      <div className="relative z-20 max-w-4xl mx-auto px-6 md:px-12 w-full flex justify-center py-16">
        <div
          ref={glassPanelRef}
          className="bg-charcoal/65 hover:bg-charcoal/75 border border-sand-gold/20 p-8 md:p-16 max-w-2xl text-center shadow-2xl transition-all duration-500"
          style={{ backdropFilter: "blur(12px)" }}
        >
          <span className="eyebrow text-sand-gold mb-4 md:mb-6">
            Cenografia & Atmosfera
          </span>

          <h3 className="text-2xl sm:text-3xl font-display text-warm-offwhite mb-6 md:mb-8 font-light leading-snug">
            Cada detalhe acompanha o <br />
            <span className="text-sand-gold font-light">
              nível do seu <span className="italic">evento</span>.
            </span>
          </h3>

          <div className="w-12 h-[1px] bg-sand-gold/40 mx-auto mb-6 md:mb-8" />

          <p className="body-large text-warm-offwhite/80">
            Da montagem da mesa à experiência dos convidados, cuidamos da apresentação, do ritmo de serviço e da composição visual do buffet. Garantimos uma atmosfera imersiva de alto padrão.
          </p>

          <div className="mt-8 md:mt-12 flex justify-center">
            <span className="eyebrow text-sand-gold py-2 px-4 border border-sand-gold/15">
              Nobru Excellence // Estética Esculpida
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
