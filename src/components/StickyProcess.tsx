import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

interface Step {
  stepNum: string;
  title: string;
  description: string;
  image: string;
}

const PROCESS_STEPS: Step[] = [
  {
    stepNum: "01",
    title: "Entendemos o evento",
    description: "Alinhamos a quantidade de convidados, estilo do espaço, horário ideal, infraestrutura do local e a proposta conceitual da gastronomia japonesa ou ocidental.",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80",
  },
  {
    stepNum: "02",
    title: "Desenhamos o cardápio",
    description: "Montamos uma experiência sob medida, equilibrando estações japonesas premium vivas com ilhas frias, pratos quentes, massas artesanais ou sobremesas exclusivas.",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
  },
  {
    stepNum: "03",
    title: "Produzimos com equipe especializada",
    description: "Toda a produção técnica de logística, preparo cauteloso sob normas de vigilância rigorosas, montagens impecáveis e apresentação cenográfica dos talheres e salões.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
  },
  {
    stepNum: "04",
    title: "Servimos com precisão",
    description: "Cuidamos de toda a operação de buffet, reposição e serviço volante de forma discreta, silenciosa e elegante, para que você apenas aproveite o seu grande anfitrião.",
    image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=800&q=80",
  },
];

export default function StickyProcess() {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const handleStepClick = (index: number) => {
    const trigger = ScrollTrigger.getById("stickyProcessTrigger");
    if (trigger) {
      const start = trigger.start;
      const end = trigger.end;
      // Map step index cleanly to the timeline scroll position
      const progress = index / (PROCESS_STEPS.length - 1);
      const scrollPos = start + (end - start) * progress;
      window.scrollTo({
        top: scrollPos + 5,
        behavior: "smooth"
      });
    }
  };

  useGSAP(
    () => {
      const isMobile = window.innerWidth < 1024;

      if (!isMobile) {
        // Setup pinning ScrollTrigger with an optimized, shorter scroll duration
        const pinTimeline = gsap.timeline({
          scrollTrigger: {
            id: "stickyProcessTrigger",
            trigger: containerRef.current,
            start: "top top",
            end: "+=160%", // Shorter scroll height to make transitions fast and fluid
            pin: true,
            scrub: 0.8, // Low scrub coefficient for direct, buttery organic responsiveness
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              // Animate main progress bar scaling dynamically
              gsap.to(progressBarRef.current, { scaleX: self.progress, duration: 0.1, overwrite: "auto" });
            },
          },
        });

        // Set perfect starting state explicitly
        gsap.set(".step-row-0", { borderColor: "#256E69" });
        gsap.set(".step-num-0", { color: "#D4B483" });
        gsap.set(".step-head-0", { color: "#121415", opacity: 1 });
        gsap.set(".step-body-0", { height: "auto", opacity: 1, filter: "blur(0px)", marginTop: "12px" });
        gsap.set(".step-image-0", { opacity: 1, scale: 1 });

        for (let i = 1; i < PROCESS_STEPS.length; i++) {
          gsap.set(`.step-row-${i}`, { borderColor: "rgba(18,20,21,0.08)" });
          gsap.set(`.step-num-${i}`, { color: "#121415", opacity: 0.35 });
          gsap.set(`.step-head-${i}`, { color: "#121415", opacity: 0.35 });
          gsap.set(`.step-body-${i}`, { height: 0, opacity: 0, filter: "blur(4px)", marginTop: "0px" });
          gsap.set(`.step-image-${i}`, { opacity: 0, scale: 1.05 });
        }

        const duration = 1.2;

        // Transition Step 0 -> Step 1
        pinTimeline.addLabel("step-1-start")
          // Step 0 goes inactive
          .to(".step-row-0", { borderColor: "rgba(18,20,21,0.08)", duration }, 0)
          .to(".step-num-0", { color: "#121415", opacity: 0.35, duration }, 0)
          .to(".step-head-0", { color: "#121415", opacity: 0.35, duration }, 0)
          .to(".step-body-0", { height: 0, opacity: 0, filter: "blur(4px)", marginTop: "0px", duration }, 0)
          .to(".step-image-0", { opacity: 0, scale: 0.95, duration }, 0)
          // Step 1 goes active
          .to(".step-row-1", { borderColor: "#256E69", duration }, 0)
          .to(".step-num-1", { color: "#D4B483", opacity: 1, duration }, 0)
          .to(".step-head-1", { color: "#121415", opacity: 1, duration }, 0)
          .to(".step-body-1", { height: "auto", opacity: 1, filter: "blur(0px)", marginTop: "12px", duration }, 0)
          .to(".step-image-1", { opacity: 1, scale: 1, duration }, 0);

        // Transition Step 1 -> Step 2
        pinTimeline.addLabel("step-2-start")
          // Step 1 goes inactive
          .to(".step-row-1", { borderColor: "rgba(18,20,21,0.08)", duration }, 1.2)
          .to(".step-num-1", { color: "#121415", opacity: 0.35, duration }, 1.2)
          .to(".step-head-1", { color: "#121415", opacity: 0.35, duration }, 1.2)
          .to(".step-body-1", { height: 0, opacity: 0, filter: "blur(4px)", marginTop: "0px", duration }, 1.2)
          .to(".step-image-1", { opacity: 0, scale: 0.95, duration }, 1.2)
          // Step 2 goes active
          .to(".step-row-2", { borderColor: "#256E69", duration }, 1.2)
          .to(".step-num-2", { color: "#D4B483", opacity: 1, duration }, 1.2)
          .to(".step-head-2", { color: "#121415", opacity: 1, duration }, 1.2)
          .to(".step-body-2", { height: "auto", opacity: 1, filter: "blur(0px)", marginTop: "12px", duration }, 1.2)
          .to(".step-image-2", { opacity: 1, scale: 1, duration }, 1.2);

        // Transition Step 2 -> Step 3
        pinTimeline.addLabel("step-3-start")
          // Step 2 goes inactive
          .to(".step-row-2", { borderColor: "rgba(18,20,21,0.08)", duration }, 2.4)
          .to(".step-num-2", { color: "#121415", opacity: 0.35, duration }, 2.4)
          .to(".step-head-2", { color: "#121415", opacity: 0.35, duration }, 2.4)
          .to(".step-body-2", { height: 0, opacity: 0, filter: "blur(4px)", marginTop: "0px", duration }, 2.4)
          .to(".step-image-2", { opacity: 0, scale: 0.95, duration }, 2.4)
          // Step 3 goes active
          .to(".step-row-3", { borderColor: "#256E69", duration }, 2.4)
          .to(".step-num-3", { color: "#D4B483", opacity: 1, duration }, 2.4)
          .to(".step-head-3", { color: "#121415", opacity: 1, duration }, 2.4)
          .to(".step-body-3", { height: "auto", opacity: 1, filter: "blur(0px)", marginTop: "12px", duration }, 2.4)
          .to(".step-image-3", { opacity: 1, scale: 1, duration }, 2.4);

      } else {
        // Simple entrance trigger transitions on mobile viewports
        gsap.fromTo(
          ".mobile-item-reveal",
          { opacity: 0.1, y: 30 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.2,
            duration: 1.2,
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 75%",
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
      id="experience"
      ref={containerRef}
      className="bg-warm-offwhite min-h-screen relative flex flex-col justify-center py-24 border-t border-sand-gold/10"
    >
      {/* 1. Global sticky header fine line progress tracker on top of section */}
      <div className="absolute top-0 left-0 w-full h-[3px] bg-charcoal/5 z-20">
        <div
          ref={progressBarRef}
          className="h-full bg-gradient-to-r from-teal-premium to-sand-gold scale-x-0 origin-left"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full flex flex-col justify-between flex-grow">
        
        {/* Section Heading Header */}
        <div className="mb-14 lg:mb-20">
          <span className="eyebrow text-teal-premium mb-4">
            Jornada do Cliente
          </span>
          <h2 className="headline-lg text-charcoal font-light">
            Como funciona a <br />
            <span className="text-teal-premium">
              concepção de uma experiência <span className="italic">Nobru</span>
            </span>
          </h2>
        </div>

        {/* 2. Desktop Sticky Split Screen View */}
        <div className="hidden lg:grid grid-cols-12 gap-16 items-center flex-grow py-6 relative">
          
          {/* Left Text Block stack (Accordion style menu) */}
          <div className="col-span-6 flex flex-col justify-center gap-6 pr-8 select-none">
            {PROCESS_STEPS.map((step, idx) => (
              <div
                key={step.stepNum}
                onClick={() => handleStepClick(idx)}
                className={`step-row-${idx} group cursor-pointer border-l-2 pl-6 py-2 transition-all duration-300 relative`}
              >
                {/* Visual marker dots inside the row */}
                <span className={`step-num-${idx} block font-mono text-[10px] uppercase tracking-[0.2em] mb-1 font-semibold transition-colors duration-300`}>
                  Etapa {step.stepNum}
                </span>
                <h3 className={`step-head-${idx} font-display text-xl md:text-2xl transition-all duration-300 font-light`}>
                  {step.title}
                </h3>
                <div className={`step-body-${idx} overflow-hidden`}>
                  <p className="body-regular text-charcoal/70">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right Crossfading image block relative */}
          <div className="col-span-6 h-full flex items-center justify-center">
            <div className="w-full h-full relative overflow-hidden bg-charcoal aspect-[4/3] rounded-sm shadow-xl">
              {PROCESS_STEPS.map((step, idx) => (
                <div
                  key={step.stepNum}
                  className={`step-image-${idx} absolute inset-0`}
                  style={{ opacity: idx === 0 ? 1 : 0 }}
                >
                  <img
                    src={step.image}
                    alt={step.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover select-none"
                  />
                  <div className="absolute inset-0 bg-charcoal/10 mix-blend-multiply" />
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* 3. Mobile fallback standard scrolling cards list */}
        <div className="lg:hidden flex flex-col gap-12">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.stepNum}
              className="mobile-item-reveal flex flex-col bg-white/20 p-6 border-l-2 border-sand-gold"
            >
              <div className="aspect-video w-full overflow-hidden mb-6 bg-charcoal">
                <img
                  src={step.image}
                  alt={step.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="eyebrow text-sand-gold mb-2">
                Etapa {step.stepNum}
              </span>
              <h3 className="text-lg font-display text-charcoal mb-3 font-light">
                {step.title}
              </h3>
              <p className="body-regular text-charcoal/70">
                {step.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
