import { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import MagneticButton from "./MagneticButton";
import HeroMarquee from "./HeroMarquee";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleLine1Ref = useRef<HTMLSpanElement>(null);
  const titleLine2Ref = useRef<HTMLSpanElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaContainerRef = useRef<HTMLDivElement>(null);
  const video1Ref = useRef<HTMLVideoElement>(null);
  const video2Ref = useRef<HTMLVideoElement>(null);
  const videoContainerRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  const [activeVideo, setActiveVideo] = useState<1 | 2>(1);
  const activeVideoRef = useRef<1 | 2>(1);
  const [videoReady, setVideoReady] = useState(false);

  // Synchronize ref to prevent re-instantiating effect timers
  useEffect(() => {
    activeVideoRef.current = activeVideo;
  }, [activeVideo]);

  useEffect(() => {
    const v1 = video1Ref.current;
    const v2 = video2Ref.current;
    if (!v1 || !v2) return;

    const START_TIME = 0.5;
    let isDestroyed = false;
    let isTransitioning = false;
    let animationFrameId: number;

    v1.loop = false;
    v2.loop = false;

    const handleInitialLoad = () => {
      if (v1.readyState >= 2 && !videoReady) {
        v1.currentTime = START_TIME;
        v2.currentTime = START_TIME;
        setVideoReady(true);
        v1.play().catch(() => {});
      }
    };

    v1.addEventListener("canplay", handleInitialLoad);
    v2.addEventListener("canplay", handleInitialLoad);

    if (v1.readyState >= 2) {
      handleInitialLoad();
    }

    const checkPlayback = () => {
      if (isDestroyed) return;

      const currentActive = activeVideoRef.current;
      const active = currentActive === 1 ? v1 : v2;
      const inactive = currentActive === 1 ? v2 : v1;

      if (active && inactive && active.duration && !isTransitioning) {
        // Safe duration threshold: switch 0.6s before original clip termination
        const endTime = active.duration - 0.6;
        
        if (active.currentTime >= endTime) {
          isTransitioning = true;
          
          // Prime the inactive buffer natively at start safe offset
          inactive.currentTime = START_TIME;
          
          const playPromise = inactive.play();
          if (playPromise !== undefined) {
            playPromise
              .then(() => {
                if (isDestroyed) return;
                // Swap active state with fluid GPU ease timing
                setActiveVideo(currentActive === 1 ? 2 : 1);
                
                // Allow CSS transition to overlay completely then stop past active video
                setTimeout(() => {
                  if (isDestroyed) return;
                  active.pause();
                  active.currentTime = START_TIME;
                  isTransitioning = false;
                }, 650);
              })
              .catch((err) => {
                console.warn("Autoplay swap block:", err);
                active.currentTime = START_TIME;
                isTransitioning = false;
              });
          } else {
            setActiveVideo(currentActive === 1 ? 2 : 1);
            setTimeout(() => {
              if (isDestroyed) return;
              active.pause();
              active.currentTime = START_TIME;
              isTransitioning = false;
            }, 650);
          }
        }
      }

      animationFrameId = requestAnimationFrame(checkPlayback);
    };

    animationFrameId = requestAnimationFrame(checkPlayback);

    return () => {
      isDestroyed = true;
      cancelAnimationFrame(animationFrameId);
      v1.removeEventListener("canplay", handleInitialLoad);
      v2.removeEventListener("canplay", handleInitialLoad);
    };
  }, [videoReady]);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      // Cinematic entry: Background video starts with scale and zoom elegant effect
      tl.fromTo(
        videoContainerRef.current,
        { scale: 1.15, filter: "blur(4px)" },
        { scale: 1.0, filter: "blur(0px)", duration: 2.6 },
        0
      );

      // Gradient overlay vignette transition
      tl.fromTo(
        backdropRef.current,
        { opacity: 0.95 },
        { opacity: 1.0, duration: 2.2 },
        0.1
      );

      // Title lines blur-in and vertical translate
      tl.fromTo(
        [titleLine1Ref.current, titleLine2Ref.current],
        {
          y: 60,
          opacity: 0,
          filter: "blur(12px)",
        },
        {
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 1.6,
          stagger: 0.2,
        },
        0.4
      );

      // Subheading entry
      tl.fromTo(
        subtitleRef.current,
        {
          y: 25,
          opacity: 0,
          filter: "blur(4px)",
        },
        {
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 1.4,
        },
        0.9
      );

      // Custom buttons container slide
      tl.fromTo(
        ctaContainerRef.current,
        {
          y: 20,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
        },
        1.1
      );

      // Pulse loop for the scroll indicator line
      tl.fromTo(
        scrollIndicatorRef.current,
        {
          scaleY: 0,
          transformOrigin: "top",
        },
        {
          scaleY: 1,
          duration: 1.4,
          repeat: -1,
          yoyo: true,
          ease: "power2.inOut",
        },
        1.5
      );
    },
    { scope: containerRef }
  );

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative w-full h-screen overflow-hidden flex items-center bg-charcoal"
    >
      {/* 1. Background Video - occupies 100% of the screen */}
      <div 
        ref={videoContainerRef}
        className="absolute inset-0 w-full h-full z-0 overflow-hidden bg-charcoal"
      >
        <video
          ref={video1Ref}
          muted
          playsInline
          preload="auto"
          className={`absolute inset-0 w-full h-full object-cover object-center scale-105 transition-opacity duration-[600ms] ease-in-out ${
            videoReady && activeVideo === 1 ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
          poster="https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=1920&q=80"
        >
          <source src="/Header.mp4" type="video/mp4" />
        </video>
        <video
          ref={video2Ref}
          muted
          playsInline
          preload="auto"
          className={`absolute inset-0 w-full h-full object-cover object-center scale-105 transition-opacity duration-[600ms] ease-in-out ${
            videoReady && activeVideo === 2 ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
          poster="https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=1920&q=80"
        >
          <source src="/Header.mp4" type="video/mp4" />
        </video>
      </div>

      {/* 2. Strong dark gradient on the left side to guarantee high contrast & clean text readability */}
      <div className="absolute inset-y-0 left-0 w-full md:w-[60%] lg:w-[50%] bg-gradient-to-r from-charcoal via-charcoal/95 to-transparent z-10 pointer-events-none" />

      {/* 3. Smooth general linear gradient to blend text and background photo beautifully from left to right */}
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/50 to-charcoal/10 z-10 pointer-events-none" />

      {/* 4. Subtle dark vignette around edges to enhance cinematographic depth */}
      <div
        ref={backdropRef}
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,rgba(18,20,21,0.85)_100%)] z-10 pointer-events-none"
      />

      {/* Main Content Pane - Aligned to the Left */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-12 lg:px-16 w-full text-left flex flex-col items-start">
        {/* Subtle typographic tag */}
        <span className="eyebrow text-sand-gold mb-6 text-left">
          GASTRONOMIA EXCLUSIVA PARA EVENTOS
        </span>

        {/* Master Headline - Left-Aligned & Elegant */}
        <h1 className="headline-xl text-warm-offwhite mb-8 flex flex-col items-start text-left">
          <span
            ref={titleLine1Ref}
            className="block select-none transform transition-transform duration-700 font-light"
          >
            Buffet completo
          </span>
          <span
            ref={titleLine2Ref}
            className="block text-sand-gold select-none transform transition-transform duration-700 font-light mt-2"
          >
            com alma <span className="italic">japonesa</span>.
          </span>
        </h1>

        {/* Subhead with premium weight & opacity */}
        <p
          ref={subtitleRef}
          className="body-large text-warm-offwhite/80 max-w-xl mb-12 text-left"
        >
          Especialistas em culinária oriental de alto padrão com soluções completas de buffet integral para casamentos, corporativos e recepções de prestígio.
        </p>

        {/* Premium Magnetic CTAs */}
        <div
          ref={ctaContainerRef}
          className="flex flex-col sm:flex-row items-center gap-6 w-full sm:w-auto"
        >
          <MagneticButton
            variant="primary"
            onClick={() => handleScrollTo("contact")}
            ariaLabel="Solicitar orçamento"
          >
            Solicitar orçamento
          </MagneticButton>

          <MagneticButton
            variant="ghost"
            onClick={() => handleScrollTo("specialties")}
            ariaLabel="Conhecer cardápios"
          >
            Conhecer cardápios
          </MagneticButton>
        </div>
      </div>

      {/* Silent elegant scroll guide — lifted above marquee strip */}
      <div className="absolute bottom-28 md:bottom-32 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-4 select-none pointer-events-none">
        <span className="text-[9px] text-warm-offwhite/30 tracking-[0.35em] uppercase font-mono">
          Rolar para Descobrir
        </span>
        <div className="w-[1px] h-14 bg-warm-offwhite/10 overflow-hidden relative">
          <div
            ref={scrollIndicatorRef}
            className="absolute top-0 left-0 w-full h-full bg-sand-gold"
          />
        </div>
      </div>

      {/* Kinetic editorial marquee */}
      <HeroMarquee />
    </section>
  );
}
