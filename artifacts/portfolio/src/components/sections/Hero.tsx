import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { SiGithub, SiInstagram, SiTiktok } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";

const roles = ["Creative Frontend Developer", "Graphic Designer", "UI/UX Enthusiast"];

export default function Hero() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [blink, setBlink] = useState(true);

  // Typing effect
  useEffect(() => {
    const role = roles[currentRoleIndex];
    const typingSpeed = isDeleting ? 50 : 100;
    
    const timeout = setTimeout(() => {
      if (!isDeleting && currentText === role) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && currentText === "") {
        setIsDeleting(false);
        setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
      } else {
        setCurrentText(
          isDeleting
            ? role.substring(0, currentText.length - 1)
            : role.substring(0, currentText.length + 1)
        );
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, currentRoleIndex]);

  // Cursor blink
  useEffect(() => {
    const interval = setInterval(() => setBlink((b) => !b), 500);
    return () => clearInterval(interval);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 pb-10 overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/4 -left-32 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-[500px] h-[500px] bg-secondary/20 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-start text-left space-y-6"
          >
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-sm font-medium text-slate-300">Available for Hire ✦</span>
            </motion.div>
            
            <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-heading font-extrabold text-white leading-tight">
              Hi, I'm <span className="text-gradient">Arka</span> 👋
            </motion.h1>
            
            <motion.div variants={itemVariants} className="h-8 md:h-10">
              <h2 className="text-xl md:text-3xl font-heading font-medium text-slate-300">
                {currentText}<span className={`text-secondary ${blink ? "opacity-100" : "opacity-0"}`}>|</span>
              </h2>
            </motion.div>
            
            <motion.p variants={itemVariants} className="text-base md:text-lg text-muted-foreground max-w-lg leading-relaxed">
              I blend code and design to build digital experiences that are fast, accessible, and visually stunning. Turning complex problems into elegant solutions.
            </motion.p>
            
            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4 pt-2">
              <a href="#contact" className="inline-flex items-center justify-center rounded-full bg-gradient-accent text-white px-8 py-3 font-semibold hover:opacity-90 transition-opacity">
                ● Hire Me
              </a>
              <a href="#projects" className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 text-white px-8 py-3 font-semibold hover:bg-white/10 transition-colors">
                View My Work →
              </a>
            </motion.div>
            
            <motion.div variants={itemVariants} className="flex items-center gap-5 pt-6">
              {[
                { icon: SiGithub, href: "#" },
                { icon: FaLinkedin, href: "#" },
                { icon: SiInstagram, href: "#" },
                { icon: SiTiktok, href: "#" },
              ].map((social, i) => (
                <a key={i} href={social.href} className="text-muted-foreground hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] transition-all">
                  <social.icon size={22} />
                </a>
              ))}
            </motion.div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex justify-center lg:justify-end relative"
          >
            <div className="relative w-72 h-72 md:w-96 md:h-96">
              {/* Rotating gradient ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary via-transparent to-secondary animate-spin-slow opacity-50 p-1">
                <div className="w-full h-full bg-background rounded-full" />
              </div>
              
              {/* Floating avatar placeholder */}
              <div className="absolute inset-4 rounded-full bg-card border border-white/10 overflow-hidden animate-float">
                <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                  <span className="text-6xl font-heading font-bold text-white/50">A.</span>
                </div>
              </div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
