import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function PremiumVisual() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  
  // Parallax layers Refs
  const bgSlateRef = useRef<HTMLDivElement>(null);
  const sushiPlateRef = useRef<HTMLDivElement>(null);
  const chopsticksRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const isMobile = window.innerWidth < 1024;

      if (!isMobile) {
        // Multi-layered pseudo-3D desk layout camera scroll reaction:
        const tl3d = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.2,
          },
        });

        // 1. Far background suttle zoom
        tl3d.fromTo(
          bgSlateRef.current,
          { scale: 1.05, rotation: -2 },
          { scale: 1.15, rotation: 2, ease: "none" },
          0
        );

        // 2. Mid ground plate floats faster & rotates slightly
        tl3d.fromTo(
          sushiPlateRef.current,
          { yPercent: -8, y: -20, rotation: 5, scale: 0.95 },
          { yPercent: 12, y: 30, rotation: -8, scale: 1.05, ease: "none" },
          0
        );

        // 3. Foreground chopsticks floats even faster with depth blur
        tl3d.fromTo(
          chopsticksRef.current,
          { yPercent: -15, y: -45, rotation: -12, filter: "blur(2px)" },
          { yPercent: 20, y: 60, rotation: 10, filter: "blur(0px)", ease: "none" },
          0
        );
      } else {
        // Simple scale up on mobile
        gsap.fromTo(
          [sushiPlateRef.current, chopsticksRef.current],
          { scale: 0.9, opacity: 0.8 },
          {
            scale: 1,
            opacity: 1,
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 75%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      // Smooth trigger for text overlay entry
      gsap.fromTo(
        textRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          scrollTrigger: {
            trigger: textRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="py-24 md:py-36 bg-charcoal text-warm-offwhite overflow-hidden relative flex flex-col justify-center items-center"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* Texts - Left (cols 1 to 5) */}
        <div ref={textRef} className="lg:col-span-5 z-20">
          <span className="eyebrow text-sand-gold mb-4">
            Curadoria Visual
          </span>
          <h2 className="headline-lg text-warm-offwhite mb-6">
            Direção de Arte <br />
            <span className="text-sand-gold font-light">
              e Estética <span className="italic">Minimalista</span>
            </span>
          </h2>
          <div className="w-16 h-[1px] bg-sand-gold mb-8" />
          <p className="body-large text-warm-offwhite/70 mb-6">
            Assumimos o minimalismo japonês em toda a sua amplitude. Desde louças texturizadas em porcelana rústica, quartzos e ardósia escura, até talheres finos e composições simétricas que transformam a mesa de buffet em uma verdadeira instalação artística.
          </p>
          <p className="eyebrow text-sand-gold/85">
            SABORES TEXTURIZADOS // DESIGN AUTORAL
          </p>
        </div>

        {/* Pseudo-3D Depth Camera Composition - Right (cols 6 to 12) */}
        <div className="lg:col-span-7 flex justify-center w-full z-10">
          <div className="relative aspect-[4/3] w-full max-w-2xl overflow-hidden bg-[#1E2222] border border-sand-gold/15 shadow-2xl">
            
            {/* Layer 1: Slate Textured Backplate */}
            <div
              ref={bgSlateRef}
              className="absolute inset-0 w-full h-full transform select-none scale-105"
            >
              <img
                src="https://images.unsplash.com/photo-1548083813-f8b02e21330e?auto=format&fit=crop&w=1200&q=80"
                alt="Slate texture"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover opacity-30 select-none"
              />
            </div>

            {/* Layer 3: Main visual plate in middle-ground */}
            <div
              ref={sushiPlateRef}
              className="absolute inset-0 flex items-center justify-center p-12 z-10 pointer-events-none select-none"
            >
              <div className="w-[65%] max-w-[340px] aspect-square rounded-full shadow-2xl overflow-hidden border border-sand-gold/10 select-none">
                <img
                  src="https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=800&q=80"
                  alt="Delicious Japanese food served on a circular ceramic tray"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover select-none"
                />
              </div>
            </div>

            {/* Layer 4: Foreground floating garnishes or chopsticks (Using realistic artistic image) */}
            <div
              ref={chopsticksRef}
              className="absolute inset-0 flex items-end justify-between p-16 z-20 pointer-events-none select-none"
            >
              {/* Artistic element 1 (Top left foreground drop) */}
              <div className="absolute top-12 left-20 w-24 h-24 transform -rotate-12 bg-black/40 rounded-full flex items-center justify-center border border-sand-gold/15 shadow-lg select-none">
                <span className="text-[10px] text-sand-gold font-mono tracking-widest uppercase scale-75">
                  Preparo
                </span>
              </div>

              {/* Artistic element 2 (Chopstick simulation/indicator floating decoration) */}
              <div className="absolute bottom-16 right-16 w-32 h-[2px] bg-sand-gold/40 transform rotate-[35deg] origin-right select-none" />
              <div className="absolute bottom-20 right-12 w-36 h-[1px] bg-sand-gold/60 transform rotate-[35deg] origin-right select-none" />
              
            </div>

            {/* Dark vignette frame */}
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-charcoal/40 pointer-events-none z-30" />
            
          </div>
        </div>

      </div>
    </section>
  );
}
