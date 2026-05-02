import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = ["Home", "About", "Skills", "Portfolio", "Contact"];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 px-8 h-16 flex items-center justify-between transition-all duration-300 ${
        scrolled
          ? "bg-black/90 border-b border-red-700/30 shadow-lg shadow-red-900/10"
          : "bg-transparent"
      }`}
    >
      {/* Logo */}
      <div className="font-black text-white text-lg tracking-widest uppercase font-mono">
        PD<span className="text-red-600">.</span>
      </div>

      {/* Desktop Links */}
      <ul className="hidden md:flex gap-8 list-none m-0 p-0">
        {links.map((link) => (
          <li key={link}>
            <a
              href={`#${link.toLowerCase()}`}
              className="text-gray-400 hover:text-white text-xs tracking-widest uppercase font-semibold transition-colors duration-300 relative group"
            >
              {link}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-red-600 group-hover:w-full transition-all duration-300" />
            </a>
          </li>
        ))}
      </ul>

      {/* Hamburger */}
      <button
        className="md:hidden flex flex-col gap-1.5 cursor-pointer bg-transparent border-none p-1"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span className={`block w-6 h-0.5 bg-red-500 transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
        <span className={`block w-6 h-0.5 bg-red-500 transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
        <span className={`block w-6 h-0.5 bg-red-500 transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
      </button>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="absolute top-16 left-0 right-0 bg-black/95 border-b border-red-700/30 flex flex-col items-center gap-6 py-8 md:hidden">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              className="text-gray-300 hover:text-red-500 text-sm tracking-widest uppercase font-semibold transition-colors duration-300"
            >
              {link}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
