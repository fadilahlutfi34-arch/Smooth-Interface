import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Brand Identity Design",
    desc: "Comprehensive visual identity for a luxury fashion brand — logo, typography, and full brand guidelines.",
    tag: "Graphic Design",
    accent: "rgba(212,175,55,0.15)",
  },
  {
    id: 2,
    title: "Royal Web Experience",
    desc: "Immersive landing page with parallax storytelling and cinematic scroll-driven animations.",
    tag: "Frontend Dev",
    accent: "rgba(180,130,30,0.12)",
  },
  {
    id: 3,
    title: "Social Media Kit",
    desc: "Premium template system for a lifestyle brand — cohesive, editorial, and immediately recognizable.",
    tag: "Graphic Design",
    accent: "rgba(212,175,55,0.1)",
  },
  {
    id: 4,
    title: "SaaS Dashboard",
    desc: "Data-rich interface with real-time charts, dark luxury theme, and pixel-perfect component architecture.",
    tag: "Frontend Dev",
    accent: "rgba(160,120,40,0.12)",
  },
  {
    id: 5,
    title: "Motion Design Reel",
    desc: "Cinematic motion graphics package for video content creators — title cards, transitions, overlays.",
    tag: "Motion Design",
    accent: "rgba(212,175,55,0.08)",
  },
  {
    id: 6,
    title: "UI/UX Redesign",
    desc: "Full redesign of a legacy fintech app — refined UX flows, dark luxury visual language.",
    tag: "UI/UX Design",
    accent: "rgba(190,140,50,0.1)",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-32 relative overflow-hidden">

      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 80% 50% at 50% 60%, rgba(212,175,55,0.025) 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-20"
        >
          <p className="text-xs tracking-[0.3em] uppercase mb-3" style={{ fontFamily: "'Cinzel', serif", color: "#D4AF37" }}>
            Portfolio
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold"
            style={{ fontFamily: "'Cinzel', serif", color: "#F5F5F5" }}
          >
            The Kingdom Collection
          </h2>
          <div className="mt-5 flex justify-center">
            <svg width="160" height="16" viewBox="0 0 160 16">
              <line x1="0" y1="8" x2="60" y2="8" stroke="#D4AF37" strokeWidth="0.8" opacity="0.4"/>
              <polygon points="80,2 86,8 80,14 74,8" fill="none" stroke="#D4AF37" strokeWidth="0.8" opacity="0.7"/>
              <line x1="100" y1="8" x2="160" y2="8" stroke="#D4AF37" strokeWidth="0.8" opacity="0.4"/>
            </svg>
          </div>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 32, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{
                y: -6,
                borderColor: "rgba(212,175,55,0.4)",
                boxShadow: "0 20px 60px rgba(0,0,0,0.6), 0 0 30px rgba(212,175,55,0.08)",
              }}
              className="group relative flex flex-col overflow-hidden transition-all duration-400 cursor-default"
              style={{
                background: "linear-gradient(145deg, #0d0d0d, #111111, #0a0a0a)",
                border: "1px solid rgba(212,175,55,0.12)",
              }}
            >
              {/* Corner ornaments */}
              <div className="absolute top-0 left-0 w-5 h-5 z-10" style={{ borderTop: "1px solid rgba(212,175,55,0.5)", borderLeft: "1px solid rgba(212,175,55,0.5)" }} />
              <div className="absolute top-0 right-0 w-5 h-5 z-10" style={{ borderTop: "1px solid rgba(212,175,55,0.5)", borderRight: "1px solid rgba(212,175,55,0.5)" }} />
              <div className="absolute bottom-0 left-0 w-5 h-5 z-10" style={{ borderBottom: "1px solid rgba(212,175,55,0.5)", borderLeft: "1px solid rgba(212,175,55,0.5)" }} />
              <div className="absolute bottom-0 right-0 w-5 h-5 z-10" style={{ borderBottom: "1px solid rgba(212,175,55,0.5)", borderRight: "1px solid rgba(212,175,55,0.5)" }} />

              {/* Thumbnail area */}
              <div
                className="relative h-44 overflow-hidden"
                style={{ background: project.accent }}
              >
                {/* Decorative grid */}
                <div className="absolute inset-0 flex items-center justify-center opacity-30">
                  <div className="grid grid-cols-8 grid-rows-6 gap-1 w-full h-full p-4">
                    {Array.from({ length: 48 }).map((_, j) => (
                      <motion.div
                        key={j}
                        className="rounded-sm"
                        style={{ background: "rgba(212,175,55,0.2)" }}
                        animate={{ opacity: [0.2, 0.6, 0.2] }}
                        transition={{ duration: 3, repeat: Infinity, delay: j * 0.04 }}
                      />
                    ))}
                  </div>
                </div>

                {/* Royal ornament center */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    className="opacity-20 group-hover:opacity-40 transition-opacity duration-500"
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                  >
                    <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
                      <circle cx="40" cy="40" r="35" stroke="#D4AF37" strokeWidth="0.5"/>
                      <circle cx="40" cy="40" r="28" stroke="#D4AF37" strokeWidth="0.5"/>
                      <circle cx="40" cy="40" r="5" fill="#D4AF37" opacity="0.5"/>
                      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                        <line
                          key={deg}
                          x1={40 + 10 * Math.cos((deg * Math.PI) / 180)}
                          y1={40 + 10 * Math.sin((deg * Math.PI) / 180)}
                          x2={40 + 28 * Math.cos((deg * Math.PI) / 180)}
                          y2={40 + 28 * Math.sin((deg * Math.PI) / 180)}
                          stroke="#D4AF37" strokeWidth="0.5"
                        />
                      ))}
                    </svg>
                  </motion.div>
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <motion.a
                    href="#"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 px-4 py-2 text-xs tracking-[0.12em] uppercase transition-all"
                    style={{
                      fontFamily: "'Cinzel', serif",
                      color: "#000",
                      background: "linear-gradient(135deg, #D4AF37, #F3D27A)",
                    }}
                  >
                    <ExternalLink size={12} />
                    View Project
                  </motion.a>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col gap-2">
                <span
                  className="text-[9px] tracking-[0.25em] uppercase"
                  style={{ fontFamily: "'Cinzel', serif", color: "#D4AF37" }}
                >
                  {project.tag}
                </span>
                <h3
                  className="text-sm font-semibold"
                  style={{ fontFamily: "'Cinzel', serif", color: "#F5F5F5" }}
                >
                  {project.title}
                </h3>
                <p className="text-xs leading-relaxed" style={{ color: "#5a5a5a" }}>
                  {project.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
