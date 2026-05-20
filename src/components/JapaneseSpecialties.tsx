import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

interface Specialty {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  layoutClass: string;
  imageAspect: string;
}

const SPECIALTIES_DATA: Specialty[] = [
  {
    id: "sushi-sashimi",
    subtitle: "A Arte Tradicional do Corte",
    title: "Sashimi Curador & Niguiris Artesanais",
    description: "Cortes translúcidos e milimetricamente esculpidos de atum gordo, salmão curado e peixes brancos sazonais. Servidos na temperatura exata sobre louças de cerâmica artesanal escura.",
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=1200&q=80",
    layoutClass: "col-span-1 lg:col-span-7",
    imageAspect: "aspect-[16/10]",
  },
  {
    id: "hotrolls-uramakis",
    subtitle: "Equilíbrio em Texturas",
    title: "Uramakis Especiais & Hot Rolls de Assinatura",
    description: "A perfeita harmonia entre a crocância dourada externa de nossa finalização e a untuosidade rica do recheio. Coberturas pensadas para surpreender o paladar refinado.",
    image: "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=1200&q=80",
    layoutClass: "col-span-1 lg:col-span-5 lg:translate-y-16",
    imageAspect: "aspect-[4/5]",
  },
  {
    id: "barcas-combinados",
    subtitle: "Esculturas Gastronômicas",
    title: "Barcas Imperiais & Apresentações em Pedra",
    description: "Composições esculturais ricas montadas sob medida em barcas de madeiras nobres tratadas ou blocos brutas de ardósia e gelo seco, criando um impacto cenográfico incomparável.",
    image: "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?auto=format&fit=crop&w=1200&q=80",
    layoutClass: "col-span-1 lg:col-span-5 lg:-translate-y-8",
    imageAspect: "aspect-[4/5]",
  },
  {
    id: "estacao-ao-vivo",
    subtitle: "Espetáculo Dinâmico",
    title: "Estação de Omakase Ao Vivo",
    description: "Sushimen dedicados preparam iguarias personalizadas na frente do convidado: vieiras maçaricadas com azeite de trufas, niguiras selados e sashimis sob demanda na hora.",
    image: "https://images.unsplash.com/photo-1582450871972-ab5ca641643d?auto=format&fit=crop&w=1200&q=80",
    layoutClass: "col-span-1 lg:col-span-7",
    imageAspect: "aspect-[16/10]",
  },
];

export default function JapaneseSpecialties() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const gridContainerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Heading parallax / zoom in scroll reveal
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: 24, filter: "blur(4px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.9,
          ease: "power2.out",
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 92%",
            toggleActions: "play none none none",
            fastScrollEnd: true,
            once: true,
          },
        }
      );

      mm.add("(min-width: 1024px)", () => {
        const blocks = gridContainerRef.current?.children;
        if (blocks) {
          Array.from(blocks).forEach((blockNode, idx) => {
            const block = blockNode as HTMLElement;
            const imgWrapper = block.querySelector(".image-reveal-wrapper") as HTMLElement | null;
            const img = block.querySelector(".parallax-img") as HTMLElement | null;
            const textElements = block.querySelectorAll(".text-slide");
            const borderLine = block.querySelector(".gold-line-indicator") as HTMLElement | null;

            const isTopReveal = idx === 0 || idx === 3;
            const isRow1 = idx === 0 || idx === 1;
            const duration = isRow1 ? 0.95 : 1.1;
            const delay = isRow1 ? 0.0 : 0.08;
            const yStartPercent = isTopReveal ? -8 : 8;
            const initialClipPath = isTopReveal ? "inset(0% 0% 100% 0%)" : "inset(100% 0% 0% 0%)";

            if (imgWrapper) {
              gsap.set(imgWrapper, { clipPath: initialClipPath, autoAlpha: 0 });
              gsap.to(imgWrapper, {
                clipPath: "inset(0% 0% 0% 0%)",
                autoAlpha: 1,
                duration,
                delay,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: block,
                  start: "top 92%",
                  toggleActions: "play none none none",
                  fastScrollEnd: true,
                  once: true,
                  invalidateOnRefresh: true,
                },
              });
            }

            if (img) {
              gsap.set(img, { yPercent: yStartPercent, scale: 1.04 });
              gsap.to(img, {
                yPercent: 0,
                scale: 1.0,
                duration,
                delay,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: block,
                  start: "top 92%",
                  toggleActions: "play none none none",
                  fastScrollEnd: true,
                  once: true,
                  invalidateOnRefresh: true,
                },
              });
            }

            if (borderLine) {
              gsap.fromTo(
                borderLine,
                { scaleX: 0 },
                {
                  scaleX: 1,
                  duration: 0.9,
                  ease: "power2.inOut",
                  scrollTrigger: {
                    trigger: block,
                    start: "top 92%",
                    toggleActions: "play none none none",
                    fastScrollEnd: true,
                    once: true,
                  },
                }
              );
            }

            if (textElements.length > 0) {
              gsap.fromTo(
                textElements,
                { opacity: 0, y: 18 },
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.7,
                  stagger: 0.06,
                  ease: "power2.out",
                  scrollTrigger: {
                    trigger: block,
                    start: "top 92%",
                    toggleActions: "play none none none",
                    fastScrollEnd: true,
                    once: true,
                  },
                }
              );
            }
          });
        }
      });

      mm.add("(max-width: 1023px)", () => {
        const blocks = gridContainerRef.current?.children;
        if (blocks) {
          Array.from(blocks).forEach((blockNode) => {
            const block = blockNode as HTMLElement;
            const imgWrapper = block.querySelector(".image-reveal-wrapper") as HTMLElement | null;
            const textElements = block.querySelectorAll(".text-slide");

            if (imgWrapper) {
              gsap.set(imgWrapper, { clipPath: "inset(0% 0% 100% 0%)", autoAlpha: 0 });
              gsap.to(imgWrapper, {
                clipPath: "inset(0% 0% 0% 0%)",
                autoAlpha: 1,
                duration: 0.75,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: block,
                  start: "top 95%",
                  toggleActions: "play none none none",
                  fastScrollEnd: true,
                  once: true,
                },
              });
            }

            if (textElements.length > 0) {
              gsap.fromTo(
                textElements,
                { opacity: 0, y: 12 },
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.6,
                  stagger: 0.04,
                  ease: "power2.out",
                  scrollTrigger: {
                    trigger: block,
                    start: "top 95%",
                    toggleActions: "play none none none",
                    fastScrollEnd: true,
                    once: true,
                  },
                }
              );
            }
          });
        }
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      id="specialties"
      ref={containerRef}
      className="py-24 md:py-36 bg-warm-offwhite border-t border-sand-gold/15 relative overflow-hidden"
    >
      {/* Editorial Decorative Subtle Layout Markers (NO icons/emojis!) */}
      <div className="absolute top-12 left-12 hidden xl:block">
        <span className="text-[9px] text-charcoal/30 font-mono tracking-widest block uppercase">
          NOBRU GASTRONOMIA Japonesa Premium
        </span>
      </div>
      <div className="absolute top-12 right-12 hidden xl:block">
        <span className="text-[9px] text-charcoal/30 font-mono tracking-widest block uppercase">
          COLECÇÃO INTEGRADA 2026 // BRASIL
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Modern Editorial Header */}
        <div ref={headingRef} className="mb-24 lg:mb-32 max-w-2xl">
          <span className="eyebrow text-teal-premium mb-4">
            Desejo Gastronômico Oriental
          </span>
          <h2 className="headline-lg text-charcoal font-light">
            Assinatura tradicional e <br />
            <span className="text-teal-premium">
              <span className="italic">contemporânea</span> oriental.
            </span>
          </h2>
          <div className="w-24 h-[1px] bg-sand-gold mt-8" />
          <p className="body-regular text-charcoal/60 mt-6">
            Nossa especialidade master é a culinária do sol nascente. Empregamos insumos de importação premium e cortes cirúrgicos de pescados nobres para satisfazer os paladares mais exigentes.
          </p>
        </div>

        {/* Dynamic Asymmetric Grid */}
        <div
          ref={gridContainerRef}
          className="grid grid-cols-1 lg:grid-cols-12 gap-y-24 gap-x-12 lg:gap-x-16"
        >
          {SPECIALTIES_DATA.map((item, idx) => {
            const isTopReveal = idx === 0 || idx === 3;
            const initialClipPath = isTopReveal ? "inset(0% 0% 100% 0%)" : "inset(100% 0% 0% 0%)";
            return (
              <div
                key={item.id}
                className={`group flex flex-col justify-between ${item.layoutClass} relative h-full`}
              >
                <div className="flex flex-col">
                  {/* 1. Mask-revelable Large Picture Container */}
                  <div
                    className={`image-reveal-wrapper w-full ${item.imageAspect} overflow-hidden bg-charcoal relative`}
                    style={{ clipPath: initialClipPath }}
                  >
                    {/* Subtle dark culinary tone overlay */}
                    <div className="absolute inset-0 bg-charcoal/20 z-10 group-hover:bg-charcoal/5 transition-all duration-700 pointer-events-none" />
                    
                    <img
                      src={item.image}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="parallax-img w-full h-full object-cover select-none"
                    />
                    
                    {/* Fine Gold highlight board on hover inside frame */}
                    <div className="absolute inset-4 border border-sand-gold/20 scale-95 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-700 ease-out z-20 pointer-events-none" />
                  </div>

                {/* Subtitle marker */}
                <span className="text-slide eyebrow text-sand-gold mt-8 mb-3">
                  {item.subtitle}
                </span>

                {/* Title */}
                <h3 className="text-slide text-xl md:text-2xl font-display text-charcoal tracking-tight mb-4 group-hover:text-teal-premium transition-colors duration-400 font-light">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-slide body-regular text-charcoal/70 max-w-xl">
                  {item.description}
                </p>
              </div>

              {/* Interaction Details: dynamic fine line and elegant typographic link */}
              <div className="pt-6 mt-6 flex items-center justify-between border-t border-sand-gold/10 relative">
                {/* Growing Gold Underline */}
                <div
                  className="gold-line-indicator absolute top-0 left-0 w-full h-[1px] bg-sand-gold scale-x-0 origin-left transition-transform duration-700 group-hover:scale-x-100"
                />
                
                <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-teal-premium font-medium group-hover:text-sand-gold transition-colors duration-300">
                  Curadoria Exclusiva
                </span>
                <span className="text-[10px] text-charcoal/40 font-mono italic">
                  — Nobru Experience
                </span>
              </div>
            </div>
          );
        })}
      </div>

      </div>
    </section>
  );
}
