import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

interface GalleryItem {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "weddings",
    num: "01",
    title: "Casamentos de Prestígio",
    subtitle: "Harmonia completa do início ao fim",
    description: "Para casamentos sofisticados, integramos uma mesa de sushi majestosa com opções contemporâneas de carnes nobres, massas recheadas e finger foods delicados.",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "corporates",
    num: "02",
    title: "Grandes Corporativos",
    subtitle: "Eficiência gastronômica de alto padrão",
    description: "Coquetéis de negócios, congressos e jantares de gala estruturados com estações vivas operadas em ritmo impecável por sushimen e maîtres certificados.",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "intimate",
    num: "03",
    title: "Celebrações Privadas",
    subtitle: "Intimidade com curadoria minuciosa",
    description: "Aniversários marcantes, noivados e jantares privados em residências, onde cada prato e cada detalhe da mesa é desenhado em conjunto com o anfitrião.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "live-stations",
    num: "04",
    title: "Estações de Alta Cozinha",
    subtitle: "O espetáculo da técnica diante de seus olhos",
    description: "Experiências gastronômicas ativas com preparo e montagem ao vivo, criando um ponto de sofisticação e interação premium durante todo o evento.",
    image: "https://images.unsplash.com/photo-1582450871972-ab5ca641643d?auto=format&fit=crop&w=1200&q=80",
  },
];

export default function HorizontalGallery() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const isMobile = window.innerWidth < 1024;
      if (isMobile) return; // Clean, scroll-friendly layout for mobile, bypassing heavy desktop pinnings

      const scrollElement = scrollRef.current;
      if (!scrollElement) return;

      const items = scrollElement.querySelectorAll(".horizontal-item");
      const scrollWidth = scrollElement.scrollWidth;
      const clientWidth = scrollElement.clientWidth;
      const totalScrollX = scrollWidth - clientWidth;

      if (totalScrollX > 0) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            pin: true,
            scrub: 1.2,
            start: "top top",
            end: () => `+=${scrollWidth}`,
            invalidateOnRefresh: true,
          },
        });

        tl.to(scrollElement, {
          x: -totalScrollX,
          ease: "none",
        });

        // Parallel subtle image scale parallax on scrolling items
        items.forEach((item) => {
          const img = item.querySelector(".parallax-img");
          if (img) {
            tl.fromTo(
              img,
              { scale: 1.12, xPercent: -5 },
              { scale: 1.0, xPercent: 5, ease: "none" },
              0 // Run simultaneously over the timeline scrub
            );
          }
        });
      }
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="bg-charcoal text-warm-offwhite py-24 lg:py-0 overflow-hidden relative min-h-screen flex flex-col justify-center border-t border-sand-gold/15"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full pt-12 lg:pt-24 pb-8 lg:pb-12 shrink-0">
        <span className="eyebrow text-sand-gold mb-3">
          Portfólio de Atmosferas
        </span>
        <h2 className="headline-lg text-warm-offwhite font-light">
          Formatos Sob Medida <br />
          <span className="text-sand-gold">
            para Projetos <span className="italic">Memoráveis</span>
          </span>
        </h2>
        <div className="w-16 h-[1px] bg-sand-gold/40 mt-6" />
      </div>

      {/* Grid container that becomes horizontally scrollable on large screens via GSAP */}
      <div className="flex-grow flex items-center overflow-x-auto lg:overflow-x-hidden w-full scrollbar-none pb-12 lg:pb-0">
        <div
          ref={scrollRef}
          className="flex flex-col lg:flex-row gap-8 lg:gap-16 px-6 md:px-12 w-full lg:w-max min-w-full"
        >
          {GALLERY_ITEMS.map((item) => (
            <div
              key={item.id}
              className="horizontal-item flex flex-col lg:flex-row gap-8 lg:gap-12 w-full lg:w-[850px] shrink-0 border-t lg:border-t-0 lg:border-l border-sand-gold/15 pt-8 lg:pt-0 lg:pl-12 first:border-0 first:pl-0"
            >
              {/* Photo Box */}
              <div className="w-full lg:w-[450px] aspect-video lg:aspect-[4/3] overflow-hidden bg-charcoal relative">
                <div className="absolute inset-0 bg-charcoal/30 z-10 pointer-events-none" />
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="parallax-img w-full h-full object-cover select-none"
                />
              </div>

              {/* Text Block content */}
              <div className="flex flex-col justify-center max-w-lg">
                <span className="text-3xl font-display font-light text-sand-gold/40 mb-3 block">
                  {item.num}
                </span>
                <span className="eyebrow text-sand-gold mb-2">
                  {item.subtitle}
                </span>
                <h3 className="text-xl md:text-2xl font-display text-warm-offwhite mb-4 tracking-tight font-light">
                  {item.title}
                </h3>
                <p className="body-regular text-warm-offwhite/70">
                  {item.description}
                </p>
                <div className="mt-8 pt-4 border-t border-sand-gold/10 w-24">
                  <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-sand-gold/60">
                    — Nobru Buffet
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
