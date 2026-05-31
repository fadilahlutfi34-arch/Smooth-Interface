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
      
      // Scrollspy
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
          isScrolled ? "glass py-3" : "bg-transparent py-5"
        }`}
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between">
            <a href="#home" className="text-2xl font-heading font-bold text-white tracking-tighter">
              Arka<span className="text-secondary">.</span>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-medium transition-colors relative ${
                    activeSection === link.href.substring(1) 
                      ? "text-white" 
                      : "text-muted-foreground hover:text-white"
                  }`}
                >
                  {link.name}
                  {activeSection === link.href.substring(1) && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-gradient-accent"
                      initial={false}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </a>
              ))}
            </nav>

            {/* Hire Me CTA & Mobile Toggle */}
            <div className="flex items-center space-x-4">
              <a 
                href="#contact" 
                className="hidden md:flex items-center justify-center rounded-full bg-gradient-accent text-white px-5 py-2 text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                Hire Me ✦
              </a>
              
              <button 
                className="md:hidden text-white p-1"
                onClick={() => setIsMobileMenuOpen(true)}
              >
                <Menu size={24} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-background/95 backdrop-blur-xl md:hidden flex flex-col"
          >
            <div className="flex items-center justify-between p-5">
              <span className="text-2xl font-heading font-bold text-white tracking-tighter">
                Arka<span className="text-secondary">.</span>
              </span>
              <button 
                className="text-white p-1 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <X size={24} />
              </button>
            </div>
            
            <div className="flex flex-col items-center justify-center flex-1 space-y-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`text-2xl font-heading font-bold ${
                    activeSection === link.href.substring(1) 
                      ? "text-transparent bg-clip-text bg-gradient-accent" 
                      : "text-muted-foreground hover:text-white transition-colors"
                  }`}
                >
                  {link.name}
                </a>
              ))}
              
              <a 
                href="#contact" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-8 flex items-center justify-center rounded-full bg-gradient-accent text-white px-8 py-3 text-lg font-semibold w-[200px]"
              >
                Hire Me ✦
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
