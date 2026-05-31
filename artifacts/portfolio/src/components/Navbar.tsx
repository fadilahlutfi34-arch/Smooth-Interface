import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Home",    href: "#home" },
  { name: "About",   href: "#about" },
  { name: "Skills",  href: "#skills" },
  { name: "Project", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

const WHATSAPP = "https://wa.me/62895626712490?text=Hello%20Falah%2C%20I%20found%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project.";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
      const sections = navLinks.map(l => l.href.substring(1));
      let cur = "home";
      for (const s of sections) {
        const el = document.getElementById(s);
        if (el && window.scrollY >= el.offsetTop - 160) cur = s;
      }
      setActiveSection(cur);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "py-3 border-b"
            : "py-5"
        }`}
        style={{
          background: isScrolled ? "rgba(5,5,5,0.92)" : "transparent",
          backdropFilter: isScrolled ? "blur(20px)" : "none",
          borderColor: "rgba(212,175,55,0.12)",
        }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between">

            {/* Logo */}
            <a href="#home" className="flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#D4AF37">
                <path d="M12 2L14.5 9H22L16 13.5L18.5 20.5L12 16L5.5 20.5L8 13.5L2 9H9.5L12 2Z"/>
              </svg>
              <span
                className="text-sm font-bold tracking-[0.25em] uppercase"
                style={{ fontFamily: "'Cinzel', serif", color: "#D4AF37" }}
              >
                FALAH
              </span>
            </a>

            {/* Nav links */}
            <nav className="hidden md:flex items-center gap-10">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-xs tracking-[0.15em] uppercase transition-colors duration-300 relative"
                  style={{
                    fontFamily: "'Cinzel', serif",
                    color: activeSection === link.href.substring(1) ? "#D4AF37" : "#A8A8A8",
                  }}
                >
                  {link.name}
                  {activeSection === link.href.substring(1) && (
                    <motion.div
                      layoutId="navIndicator"
                      className="absolute -bottom-1 left-0 right-0 h-px"
                      style={{ background: "linear-gradient(90deg, transparent, #D4AF37, transparent)" }}
                      transition={{ type: "spring", stiffness: 350, damping: 35 }}
                    />
                  )}
                </a>
              ))}
            </nav>

            {/* Hire Me */}
            <div className="flex items-center gap-4">
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noreferrer"
                className="hidden md:flex items-center gap-2 px-5 py-2 text-xs tracking-[0.12em] uppercase transition-all duration-300 hover:bg-[#D4AF37] hover:text-black"
                style={{
                  fontFamily: "'Cinzel', serif",
                  color: "#D4AF37",
                  border: "1px solid rgba(212,175,55,0.5)",
                }}
              >
                <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2L14.5 9H22L16 13.5L18.5 20.5L12 16L5.5 20.5L8 13.5L2 9H9.5L12 2Z"/>
                </svg>
                Hire Me
              </a>
              <button
                className="md:hidden"
                onClick={() => setIsMobileMenuOpen(true)}
                style={{ color: "#D4AF37" }}
              >
                <Menu size={22} />
              </button>
            </div>

          </div>
        </div>
      </header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 200 }}
            className="fixed inset-0 z-[60] md:hidden flex flex-col"
            style={{ background: "#050505" }}
          >
            <div className="flex items-center justify-between p-6 border-b" style={{ borderColor: "rgba(212,175,55,0.15)" }}>
              <span className="text-sm font-bold tracking-[0.25em] uppercase" style={{ fontFamily: "'Cinzel', serif", color: "#D4AF37" }}>
                FALAH
              </span>
              <button onClick={() => setIsMobileMenuOpen(false)} style={{ color: "#D4AF37" }}>
                <X size={20} />
              </button>
            </div>
            <div className="flex flex-col items-center justify-center flex-1 gap-10">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-2xl tracking-[0.2em] uppercase transition-colors"
                  style={{
                    fontFamily: "'Cinzel', serif",
                    color: activeSection === link.href.substring(1) ? "#D4AF37" : "#A8A8A8",
                  }}
                >
                  {link.name}
                </a>
              ))}
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noreferrer"
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-4 px-8 py-3 text-sm tracking-[0.12em] uppercase"
                style={{
                  fontFamily: "'Cinzel', serif",
                  color: "#000",
                  background: "linear-gradient(135deg, #D4AF37, #F3D27A)",
                }}
              >
                Hire Me
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
