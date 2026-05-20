import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";

// Component imports
import Header from "./components/Header";
import Hero from "./components/Hero";
import EditorialSection from "./components/EditorialSection";
import KineticManifesto from "./components/KineticManifesto";
import JapaneseSpecialties from "./components/JapaneseSpecialties";
import CompleteBuffet from "./components/CompleteBuffet";
import HorizontalGallery from "./components/HorizontalGallery";
import StickyProcess from "./components/StickyProcess";
import PremiumVisual from "./components/PremiumVisual";
import EventArchitecture from "./components/EventArchitecture";
import Authority from "./components/Authority";
import FinalCTA from "./components/FinalCTA";

gsap.registerPlugin(ScrollTrigger);

// Global ScrollTrigger defaults — animations always finish even if user scrolls fast
ScrollTrigger.defaults({
  toggleActions: "play none none none",
  fastScrollEnd: true,
});
ScrollTrigger.config({ ignoreMobileResize: true });

export default function App() {
  useEffect(() => {
    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // standard easeOutExpo
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1.1,
    });

    // Connect Lenis to ScrollTrigger update
    lenis.on("scroll", ScrollTrigger.update);

    // Sync Raf to GSAP ticker
    const updateLenis = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    // Initial ScrollTrigger refresh once setup is finalized
    ScrollTrigger.refresh();

    return () => {
      // Destroy Lenis and remove connection to ticker
      lenis.destroy();
      gsap.ticker.remove(updateLenis);
    };
  }, []);

  useGSAP(() => {
    // 1. Global Scroll Progress Bar
    gsap.to("#global-scroll-bar", {
      scaleX: 1,
      ease: "none",
      transformOrigin: "left center",
      scrollTrigger: {
        trigger: "body",
        start: "top top",
        end: "bottom bottom",
        scrub: 0.3,
      },
    });

    // 2. Global refresh handler once resources are settled
    const handleLoad = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener("load", handleLoad);

    return () => {
      window.removeEventListener("load", handleLoad);
    };
  });

  return (
    <div className="relative overflow-x-hidden min-h-screen bg-warm-offwhite text-charcoal font-sans selection:bg-sand-gold selection:text-charcoal selection:bg-opacity-80">

      {/* Global film-grain ambience — fixed, pointer-events-none */}
      <div className="global-grain" aria-hidden="true" />

      {/* 7. Global scroll progress line indicator on very top */}
      <div
        id="global-scroll-bar"
        className="fixed top-0 left-0 w-full h-[3px] bg-sand-gold z-50 pointer-events-none origin-left"
        style={{ transform: "scaleX(0)" }}
      />

      {/* Premium Header */}
      <Header />

      {/* 1. Hero Full-Screen Cinematográfico */}
      <Hero />

      {/* 2. Editorial Section */}
      <EditorialSection />

      {/* 2.5 Kinetic Manifesto — cinematic scroll-pinned moment */}
      <KineticManifesto />

      {/* 3. Japanese Specialties Menu Grid */}
      <JapaneseSpecialties />

      {/* 4. Complete Buffet Block */}
      <CompleteBuffet />

      {/* New: Horizontal Scroll Showcase (Events Portfólio) */}
      <HorizontalGallery />

      {/* 5. Sticky Process Indicators with active step changes */}
      <StickyProcess />

      {/* 6. Pseudo-3D Depth Interactive Block */}
      <PremiumVisual />

      {/* 7. Ambient Event Architecture Frame */}
      <EventArchitecture />

      {/* 8. Authority Diff pillars */}
      <Authority />

      {/* 9. Contact and action final CTA */}
      <FinalCTA />

    </div>
  );
}
