import { motion } from "framer-motion";
import { FaReact, FaGitAlt, FaFigma } from "react-icons/fa";
import { SiCanva } from "react-icons/si";
import { Code2, Globe, Braces, Wind, Image, PenLine, Film, Brush } from "lucide-react";

const skills = [
  { name: "HTML",          icon: Globe,    color: "#E34F26" },
  { name: "CSS",           icon: Braces,   color: "#1572B6" },
  { name: "JavaScript",    icon: Code2,    color: "#F7DF1E" },
  { name: "React",         icon: FaReact,  color: "#61DAFB" },
  { name: "Tailwind CSS",  icon: Wind,     color: "#D4AF37" },
  { name: "Git",           icon: FaGitAlt, color: "#F05032" },
  { name: "UI Design",     icon: FaFigma,  color: "#F24E1E" },
  { name: "Photoshop",     icon: Image,    color: "#31A8FF" },
  { name: "Illustrator",   icon: PenLine,  color: "#FF9A00" },
  { name: "Figma",         icon: FaFigma,  color: "#F24E1E" },
  { name: "Motion Design", icon: Film,     color: "#9999FF" },
  { name: "Canva",         icon: SiCanva,  color: "#00C4CC" },
];

export default function Skills() {
  return (
    <section id="skills" className="py-32 relative overflow-hidden">

      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 70% 50% at 70% 50%, rgba(212,175,55,0.03) 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-20"
        >
          <p className="text-xs tracking-[0.3em] uppercase mb-3" style={{ fontFamily: "'Cinzel', serif", color: "#D4AF37" }}>
            Weaponry
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold"
            style={{ fontFamily: "'Cinzel', serif", color: "#F5F5F5" }}
          >
            My Arsenal
          </h2>
          <div className="mt-5 flex justify-center">
            <svg width="160" height="16" viewBox="0 0 160 16">
              <line x1="0" y1="8" x2="60" y2="8" stroke="#D4AF37" strokeWidth="0.8" opacity="0.4"/>
              <polygon points="80,2 86,8 80,14 74,8" fill="none" stroke="#D4AF37" strokeWidth="0.8" opacity="0.7"/>
              <line x1="100" y1="8" x2="160" y2="8" stroke="#D4AF37" strokeWidth="0.8" opacity="0.4"/>
            </svg>
          </div>
        </motion.div>

        {/* Royal skill cards grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {skills.map((skill, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{
                y: -8,
                scale: 1.04,
                borderColor: "rgba(212,175,55,0.5)",
                boxShadow: `0 12px 40px rgba(212,175,55,0.15), 0 4px 12px rgba(0,0,0,0.5)`,
              }}
              className="relative flex flex-col items-center gap-3 py-7 px-4 cursor-default transition-all duration-300"
              style={{
                background: "linear-gradient(145deg, #0d0d0d, #111111, #0a0a0a)",
                border: "1px solid rgba(212,175,55,0.15)",
              }}
            >
              {/* Corner ornaments */}
              <div className="absolute top-0 left-0 w-4 h-4" style={{ borderTop: "1px solid rgba(212,175,55,0.4)", borderLeft: "1px solid rgba(212,175,55,0.4)" }} />
              <div className="absolute top-0 right-0 w-4 h-4" style={{ borderTop: "1px solid rgba(212,175,55,0.4)", borderRight: "1px solid rgba(212,175,55,0.4)" }} />
              <div className="absolute bottom-0 left-0 w-4 h-4" style={{ borderBottom: "1px solid rgba(212,175,55,0.4)", borderLeft: "1px solid rgba(212,175,55,0.4)" }} />
              <div className="absolute bottom-0 right-0 w-4 h-4" style={{ borderBottom: "1px solid rgba(212,175,55,0.4)", borderRight: "1px solid rgba(212,175,55,0.4)" }} />

              {/* Icon */}
              <motion.div
                whileHover={{ rotate: [0, -5, 5, 0] }}
                transition={{ duration: 0.4 }}
                className="w-10 h-10 flex items-center justify-center"
                style={{ color: skill.color, filter: `drop-shadow(0 0 6px ${skill.color}60)` }}
              >
                <skill.icon size={24} />
              </motion.div>

              {/* Gold divider */}
              <div className="w-8 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(212,175,55,0.4), transparent)" }} />

              {/* Name */}
              <span
                className="text-[10px] tracking-[0.15em] uppercase text-center"
                style={{ fontFamily: "'Cinzel', serif", color: "#A8A8A8" }}
              >
                {skill.name}
              </span>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
