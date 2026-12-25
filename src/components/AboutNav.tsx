"use client";

import { useState, useEffect } from "react";

export default function AboutNav() {
  const [activeSection, setActiveSection] = useState("bio");
  const [isNavVisible, setIsNavVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Nawigacja sekcji
      const sections = [
        "bio",
        "exhibitions",
        "grants",
        "projects",
        "publications",
        "research",
      ];

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveSection(section);
            break;
          }
        }
      }

      // Ukrywanie/pokazywanie nawigacji
      if (currentScrollY < 100) {
        // Zawsze pokazuj na samej górze
        setIsNavVisible(true);
      } else if (currentScrollY < lastScrollY) {
        // Scroll w górę - pokaż
        setIsNavVisible(true);
      } else if (currentScrollY > lastScrollY) {
        // Scroll w dół - ukryj
        setIsNavVisible(false);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 170; // site header + this bar
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <nav
      className={`sticky top-20 z-40 bg-white/80 backdrop-blur-md border-b border-gray-200 mb-16 -mx-6 px-6 lg:-mx-8 lg:px-8 transition-transform duration-300 ${
        isNavVisible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      {/* Mobile & Tablet - Segmented control */}
      <div className="lg:hidden py-4">
        <div className="bg-gray-100 rounded-lg p-1 space-y-1">
          <div className="grid grid-cols-3 gap-1">
            {[
              { id: "bio", label: "Bio" },
              { id: "exhibitions", label: "Exhibitions" },
              { id: "grants", label: "Grants" },
            ].map((section) => (
              <button
                key={section.id}
                onClick={() => scrollToSection(section.id)}
                className={`py-2 px-2 rounded-md text-xs tracking-wider uppercase transition-all ${
                  activeSection === section.id
                    ? "bg-white shadow-sm font-medium"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                {section.label}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-1">
            {[
              { id: "projects", label: "Projects" },
              { id: "publications", label: "Publications" },
              { id: "research", label: "Research" },
            ].map((section) => (
              <button
                key={section.id}
                onClick={() => scrollToSection(section.id)}
                className={`py-2 px-2 rounded-md text-xs tracking-wider uppercase transition-all ${
                  activeSection === section.id
                    ? "bg-white shadow-sm font-medium"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                {section.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Desktop - Original buttons */}
      <div className="hidden lg:flex justify-center gap-8 py-4">
        {[
          { id: "bio", label: "Bio" },
          { id: "exhibitions", label: "Exhibitions" },
          { id: "grants", label: "Grants" },
          { id: "projects", label: "Projects" },
          { id: "publications", label: "Publications" },
          { id: "research", label: "Research" },
        ].map((section) => (
          <button
            key={section.id}
            onClick={() => scrollToSection(section.id)}
            className={`text-sm tracking-wider uppercase whitespace-nowrap transition-opacity ${
              activeSection === section.id
                ? "opacity-100 font-medium border-b-2 border-black"
                : "opacity-60 hover:opacity-100"
            }`}
          >
            {section.label}
          </button>
        ))}
      </div>
    </nav>
  );
}
