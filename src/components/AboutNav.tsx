"use client";

import { useState, useEffect, useRef } from "react";

const SECTIONS = [
  { id: "bio", label: "Bio" },
  { id: "exhibitions", label: "Exhibitions" },
  { id: "grants", label: "Grants" },
  { id: "collections", label: "Collections" },
  { id: "affiliations", label: "Affiliations" },
  { id: "projects", label: "Projects" },
  { id: "publications", label: "Publications" },
  { id: "research", label: "Research" },
];

const HEADER_HEIGHT = 80; // site header, matches `top-20` below
const GAP = 36;

export default function AboutNav() {
  const [activeSection, setActiveSection] = useState("bio");
  const [isNavVisible, setIsNavVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const navRef = useRef<HTMLElement>(null);

  // Where a section starts below the header and this bar (taller on mobile)
  const getOffset = () => HEADER_HEIGHT + (navRef.current?.offsetHeight ?? 0) + GAP;

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Nawigacja sekcji
      const line = getOffset() + 30;

      for (const { id } of SECTIONS) {
        const element = document.getElementById(id);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= line && rect.bottom >= line) {
            setActiveSection(id);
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
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - getOffset();

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <nav
      ref={navRef}
      className={`sticky top-20 z-40 bg-white/80 backdrop-blur-md border-b border-gray-200 mb-16 -mx-6 px-6 lg:-mx-8 lg:px-8 transition-transform duration-300 ${
        isNavVisible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      {/* Mobile & Tablet - Segmented control */}
      <div className="lg:hidden py-4">
        <div className="bg-gray-100 rounded-lg p-1 grid grid-cols-3 gap-1">
          {SECTIONS.map((section) => (
            <button
              key={section.id}
              onClick={() => scrollToSection(section.id)}
              className={`py-2 px-1 rounded-md text-[11px] sm:text-xs tracking-wider uppercase transition-all ${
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

      {/* Desktop - Original buttons */}
      <div className="hidden lg:flex justify-center gap-6 xl:gap-8 py-4">
        {SECTIONS.map((section) => (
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
