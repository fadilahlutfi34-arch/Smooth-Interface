import { motion } from "framer-motion";
import { SiGithub, SiInstagram } from "react-icons/si";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Ambient bg glow */}
      <div className="absolute top-0 right-0 w-[700px] h-[700px] bg-[#06B6D4]/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#7C3AED]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 w-full pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-6 items-center">

          {/* Left — Text */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-6"
          >
            <motion.div variants={itemVariants}>
              <span className="inline-flex items-center gap-2 text-xs font-mono text-[#94A3B8] border border-white/10 rounded-full px-3 py-1.5 bg-white/[0.03]">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Available for Hire ✦
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-6xl lg:text-7xl font-heading font-extrabold text-white leading-[1.05] tracking-tight"
            >
              Bridging the gap between{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7C3AED] to-[#06B6D4]">
                Logic & Artistry.
              </span>
            </motion.h1>

            <motion.p variants={itemVariants} className="text-sm text-[#94A3B8] font-sans leading-relaxed max-w-md">
              <span className="text-white font-medium">Graphic Designer</span> | crafting high-end digital experiences.
              I turn complex problems into elegant, performant, and visually striking interfaces.
            </motion.p>

            <motion.div variants={itemVariants} className="flex items-center gap-3 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#7C3AED] to-[#06B6D4] text-white px-6 py-2.5 text-sm font-semibold hover:opacity-90 transition-opacity"
                data-testid="link-view-work"
              >
                View Work
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full border border-white/15 text-white px-6 py-2.5 text-sm font-semibold hover:bg-white/5 transition-colors"
                data-testid="link-contact-me"
              >
                Contact Me
              </a>
            </motion.div>

            <motion.div variants={itemVariants} className="flex items-center gap-4 pt-2">
              <a href="#" className="text-[#475569] hover:text-white transition-colors" data-testid="link-github">
                <SiGithub size={20} />
              </a>
              <a href="#" className="text-[#475569] hover:text-white transition-colors" data-testid="link-instagram">
                <SiInstagram size={20} />
              </a>
            </motion.div>
          </motion.div>

          {/* Right — 3D Orb */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative w-72 h-72 md:w-[380px] md:h-[380px]">
              {/* Outer glow halo */}
              <div className="absolute inset-[-20%] rounded-full bg-gradient-to-br from-[#7C3AED]/20 via-transparent to-[#06B6D4]/20 blur-2xl animate-pulse-slow" />

              {/* Orb shell */}
              <div className="absolute inset-0 rounded-full overflow-hidden animate-float" style={{ animationDuration: "5s" }}>
                {/* Base sphere */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#1a1a2e] via-[#0d0d1a] to-[#0A0A0F]" />
                {/* Cyan highlight top-left */}
                <div className="absolute top-[8%] left-[12%] w-[55%] h-[45%] rounded-full bg-[#06B6D4]/25 blur-2xl" />
                {/* Purple glow bottom-right */}
                <div className="absolute bottom-[10%] right-[8%] w-[50%] h-[40%] rounded-full bg-[#7C3AED]/30 blur-2xl" />
                {/* Hot pink accent */}
                <div className="absolute top-[30%] right-[15%] w-[30%] h-[30%] rounded-full bg-[#EC4899]/20 blur-xl" />
                {/* Bright center core */}
                <div className="absolute top-[20%] left-[25%] w-[25%] h-[25%] rounded-full bg-white/10 blur-lg" />
                {/* Inner gloss ring */}
                <div className="absolute inset-[15%] rounded-full border border-white/5" />
                {/* Outer rim */}
                <div className="absolute inset-0 rounded-full border border-white/[0.06]" />
                {/* Scan line shimmer */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-b from-white/[0.04] via-transparent to-transparent" />
              </div>

              {/* Rotating gradient ring around the orb */}
              <div
                className="absolute inset-[-6px] rounded-full animate-spin-slow"
                style={{
                  background: "conic-gradient(from 0deg, transparent 0%, #7C3AED 30%, transparent 50%, #06B6D4 80%, transparent 100%)",
                  opacity: 0.4,
                  filter: "blur(2px)",
                }}
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
