import { useState, useEffect } from "react";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        id="header-nav"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-warm-offwhite/90 backdrop-blur-md py-4 border-b border-sand-gold/10"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Logo - Premium Image Logo */}
          <button
            onClick={() => scrollToSection("hero")}
            className="group flex items-center transition-all"
            aria-label="Voltar para o início"
          >
            <img
              src="/nobru-logo.png"
              alt="Nobru Buffet"
              referrerPolicy="no-referrer"
              className="h-12 md:h-16 w-auto object-contain transition-all duration-500 group-hover:scale-105"
              style={{ filter: isScrolled ? "brightness(0.13) contrast(1.2)" : "none" }}
            />
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-10">
            {[
              { label: "Início", target: "hero" },
              { label: "Especialidades", target: "specialties" },
              { label: "Eventos", target: "events" },
              { label: "Experiência", target: "experience" },
              { label: "Orçamento", target: "contact" },
            ].map((menu) => (
              <button
                key={menu.label}
                onClick={() => scrollToSection(menu.target)}
                className={`nav-link relative py-2 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-sand-gold hover:after:w-full after:transition-all after:duration-300 pointer-events-auto transition-colors ${
                  isScrolled ? "text-charcoal/80 hover:text-teal-premium" : "text-warm-offwhite/90 hover:text-sand-gold"
                }`}
              >
                {menu.label}
              </button>
            ))}
          </nav>

          {/* CTA Header Button */}
          <div className="hidden md:block">
            <button
              onClick={() => scrollToSection("contact")}
              className="button-label px-6 py-2.5 bg-teal-premium text-warm-offwhite transition-all duration-300 hover:bg-sand-gold hover:text-charcoal border border-transparent"
            >
              Solicitar Proposta
            </button>
          </div>

          {/* Mobile Menu Trigger - Text Only */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden button-label transition-colors py-2 ${
              isScrolled ? "text-charcoal hover:text-teal-premium" : "text-warm-offwhite hover:text-sand-gold"
            }`}
          >
            {isMobileMenuOpen ? "Fechar" : "Menu"}
          </button>
        </div>
      </header>

      {/* Fullscreen Mobile Navigation Screen */}
      <div
        className={`fixed inset-0 bg-charcoal z-40 flex flex-col justify-between p-12 transition-all duration-700 ease-out md:hidden ${
          isMobileMenuOpen
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-full pointer-events-none"
        }`}
      >
        <div className="flex justify-between items-center border-b border-sand-gold/10 pb-6">
          <img
            src="/nobru-logo.png"
            alt="Nobru Buffet Logo"
            referrerPolicy="no-referrer"
            className="h-10 w-auto object-contain"
          />
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="button-label text-xs text-warm-offwhite/80 hover:text-sand-gold"
          >
            Fechar
          </button>
        </div>

        <nav className="flex flex-col gap-8 my-auto">
          {[
            { label: "Início", target: "hero" },
            { label: "Especialidades", target: "specialties" },
            { label: "Eventos", target: "events" },
            { label: "Experiência", target: "experience" },
            { label: "Orçamento", target: "contact" },
          ].map((menu, i) => (
            <button
              key={menu.label}
              onClick={() => scrollToSection(menu.target)}
              className="text-left font-display text-3xl text-warm-offwhite/90 hover:text-sand-gold transition-all tracking-wide translate-x-0 hover:translate-x-3 duration-300 font-light"
              style={{ transitionDelay: `${i * 75}ms` }}
            >
              {menu.label}
            </button>
          ))}
        </nav>

        <div className="flex flex-col gap-6 border-t border-sand-gold/10 pt-8">
          <button
            onClick={() => scrollToSection("contact")}
            className="w-full py-4 bg-teal-premium text-warm-offwhite button-label text-center transition-all hover:bg-sand-gold hover:text-charcoal"
          >
            Solicitar Orçamento
          </button>
          <p className="text-[10px] text-warm-offwhite/40 tracking-wider text-center font-mono">
            Nobru Buffet © 2026 — Alta Gastronomia para Eventos
          </p>
        </div>
      </div>
    </>
  );
}
