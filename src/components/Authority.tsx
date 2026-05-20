import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function Authority() {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const pillars = [
    {
      num: "01",
      title: "Eventos Sociais & Corporativos",
      desc: "Adequação completa e curadoria milimétrica, desde reuniões executivas e casamentos integrados até jantares de gala sob medida.",
      criterion: "MÁXIMO PADRÃO OPERACIONAL",
    },
    {
      num: "02",
      title: "Cardápios Sob Assinatura",
      desc: "Estudo individual e meticuloso de restrições, ingredientes raros e harmonização de saquês e vinhos finos sob assessoria direta.",
      criterion: "CONCEPÇÃO PERSONALIZADA",
    },
    {
      num: "03",
      title: "Mão de Obra de Prestígio",
      desc: "Sushimen certificados, garçons e maîtres seniores treinados sob rígido protocolo de etiqueta e padrão de hospitalidade de alta precisão.",
      criterion: "SERVICE DESIGN EXCLUSIVO",
    },
    {
      num: "04",
      title: "Alta Gastronomia Japonesa",
      desc: "Sashimis de corte esculpido, iguarias marinhas ultra-frescas com curadoria impecável e insumos importados de alta procedência.",
      criterion: "LOGÍSTICA PRESERVADA",
    },
    {
      num: "05",
      title: "Buffet Completo Concomitante",
      desc: "Estruturação gastronômica integral com massas artesanais premium, carnes nobres grelhadas com perfeição e coquetelaria autoral internacional.",
      criterion: "SINFONIA DE SABORES",
    },
  ];

  useGSAP(
    () => {
      // 1. Editorial Reveal for the left Column
      const leftElements = leftColRef.current?.children;
      if (leftElements) {
        gsap.fromTo(
          Array.from(leftElements),
          { opacity: 0, y: 22, filter: "blur(4px)" },
          {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 0.8,
            stagger: 0.08,
            ease: "power2.out",
            scrollTrigger: {
              trigger: leftColRef.current,
              start: "top 92%",
              toggleActions: "play none none none",
              fastScrollEnd: true,
              once: true,
            },
          }
        );
      }

      // 2. High-End staggered entrance for the Right-side cards
      const cards = listRef.current?.querySelectorAll(".differential-card");
      if (cards) {
        gsap.fromTo(
          Array.from(cards),
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.07,
            ease: "power2.out",
            scrollTrigger: {
              trigger: listRef.current,
              start: "top 92%",
              toggleActions: "play none none none",
              fastScrollEnd: true,
              once: true,
            },
          }
        );

        // 3. Subtle reactive highlights on scroll
        Array.from(cards).forEach((el) => {
          const card = el as HTMLElement;
          gsap.timeline({
            scrollTrigger: {
              trigger: card,
              start: "top 70%",
              end: "bottom 30%",
              toggleActions: "play reverse play reverse",
              onEnter: () => card.classList.add("card-highlighted"),
              onLeave: () => card.classList.remove("card-highlighted"),
              onEnterBack: () => card.classList.add("card-highlighted"),
              onLeaveBack: () => card.classList.remove("card-highlighted"),
            }
          });
        });
      }
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="py-24 md:py-36 bg-warm-offwhite border-t border-sand-gold/15 relative overflow-hidden"
    >
      {/* Decorative background grid pattern for top tier credibility */}
      <div className="absolute inset-x-0 top-0 h-40 bg-[linear-gradient(to_bottom,rgba(212,180,131,0.03)_1px,transparent_1px)] bg-[size:100%_12px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 relative">
        
        {/* Left Column - Sticky Editorial Anchor */}
        <div className="lg:col-span-5">
          <div ref={leftColRef} className="lg:sticky lg:top-32 flex flex-col pt-2 items-start text-left">
            <div className="inline-flex items-center gap-2 mb-5">
              <span className="h-[1px] w-6 bg-teal-premium/60" />
              <span className="eyebrow text-teal-premium font-mono tracking-[0.2em] text-[10px] uppercase">
                Diferenciais Nobru
              </span>
            </div>
            
            <h2 className="headline-lg text-charcoal mb-8 leading-[1.12]">
              Padrão Operacional <br />
              <span className="text-teal-premium font-light">
                e <span className="italic font-normal">Compromisso</span> Técnico
              </span>
            </h2>
            
            <p className="body-regular text-charcoal/65 max-w-sm mb-8 leading-relaxed">
              Fundamentamos nosso serviço na sobriedade de processos rigorosamente certificados, garantindo segurança alimentar irrepreensível e alta gastronomia de ponta a ponta.
            </p>

            {/* Subtle brand microcopy + design accent */}
            <div className="border-t border-sand-gold/20 pt-6 mt-4 w-full max-w-xs flex flex-col gap-2">
              <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-sand-gold">
                Nobru Excellence
              </span>
              <p className="text-[11px] text-charcoal/45 tracking-wide leading-relaxed">
                Excelência silenciosa e rigor estético em cada etapa do evento.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column - Premium Service Criteria Stack */}
        <div ref={listRef} className="lg:col-span-7 flex flex-col gap-5 select-none">
          {pillars.map((pillar, idx) => (
            <div
              key={idx}
              className="differential-card group relative bg-transparent hover:bg-white/40 border border-transparent hover:border-sand-gold/10 p-6 md:p-8 flex flex-col gap-5 transition-all duration-500 ease-out cursor-pointer hover:shadow-[0_12px_36px_rgba(18,20,21,0.02)] will-change-transform will-change-opacity overflow-hidden"
            >
              {/* Left champagne neon vertical bar revealed on hover/scroll highlighting */}
              <div className="absolute top-0 left-0 bottom-0 w-[2px] bg-transparent group-[.card-highlighted]:bg-teal-premium group-hover:bg-sand-gold transition-colors duration-500" />
              
              {/* Bottom fine line separator */}
              <div className="absolute bottom-0 left-6 right-6 h-[1px] bg-charcoal/5 group-hover:h-[2px] group-hover:bg-sand-gold/20 transition-all duration-300 pointer-events-none" />

              <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                
                {/* Visual Metadata Elements */}
                <div className="flex items-center gap-4">
                  <span className="text-3xl font-display text-sand-gold/20 group-[.card-highlighted]:text-sand-gold/80 group-hover:text-sand-gold font-light transition-colors duration-500 leading-none">
                    {pillar.num}
                  </span>
                  
                  <div className="flex flex-col gap-1">
                    <h3 className="text-lg md:text-xl font-display text-charcoal group-hover:text-charcoal transition-colors duration-300 font-light tracking-tight">
                      {pillar.title}
                    </h3>
                    <span className="text-[9px] font-mono font-medium tracking-[0.18em] text-charcoal/35 group-hover:text-teal-premium transition-colors duration-300">
                      {pillar.criterion}
                    </span>
                  </div>
                </div>



              </div>

              {/* Sub description text with dynamic focus contrast */}
              <p className="text-xs md:text-[13px] text-charcoal/65 leading-relaxed tracking-wide group-hover:text-charcoal transition-colors duration-500 max-w-2xl pl-0 sm:pl-10">
                {pillar.desc}
              </p>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
