import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
      const sections = navLinks.map(link => link.href.substring(1));
      let currentSection = "home";
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el && window.scrollY >= el.offsetTop - 150) {
          currentSection = section;
        }
      }
      setActiveSection(currentSection);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-[rgba(10,10,15,0.85)] backdrop-blur-[16px] border-b border-white/5 py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center justify-between">
            <a href="#home" className="text-sm font-mono font-bold text-white tracking-widest uppercase">
              Arka<span className="text-[#06B6D4]">.dev</span>
            </a>

            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`text-sm transition-colors relative pb-1 ${
                    activeSection === link.href.substring(1)
                      ? "text-white"
                      : "text-[#94A3B8] hover:text-white"
                  }`}
                >
                  {link.name}
                  {activeSection === link.href.substring(1) && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-[#7C3AED] to-[#06B6D4]"
                      initial={false}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-4">
              <a
                href="#contact"
                className="hidden md:flex items-center justify-center rounded-full bg-gradient-to-r from-[#7C3AED] to-[#06B6D4] text-white px-5 py-2 text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                Hire Me
              </a>
              <button
                className="md:hidden text-white"
                onClick={() => setIsMobileMenuOpen(true)}
                data-testid="button-mobile-menu"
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
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-[#0A0A0F]/98 backdrop-blur-xl md:hidden flex flex-col"
          >
            <div className="flex items-center justify-between p-6">
              <span className="text-sm font-mono font-bold text-white tracking-widest uppercase">
                Arka<span className="text-[#06B6D4]">.dev</span>
              </span>
              <button
                className="text-white p-1.5 rounded-full bg-white/10"
                onClick={() => setIsMobileMenuOpen(false)}
                data-testid="button-close-menu"
              >
                <X size={20} />
              </button>
            </div>
            <div className="flex flex-col items-center justify-center flex-1 gap-10">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`text-3xl font-heading font-bold ${
                    activeSection === link.href.substring(1)
                      ? "text-transparent bg-clip-text bg-gradient-to-r from-[#7C3AED] to-[#06B6D4]"
                      : "text-[#94A3B8]"
                  }`}
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-4 flex items-center justify-center rounded-full bg-gradient-to-r from-[#7C3AED] to-[#06B6D4] text-white px-8 py-3 text-base font-semibold"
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
