import { motion } from "framer-motion";
import { FaReact, FaGitAlt, FaFigma } from "react-icons/fa";
import { SiCanva } from "react-icons/si";
import { Code2, Globe, Braces, Wind, Palette, Image, PenLine, Film, Video, Brush } from "lucide-react";

const frontendSkills = [
  { name: "HTML5",        icon: Globe,    color: "#E34F26" },
  { name: "CSS3",         icon: Braces,   color: "#1572B6" },
  { name: "JavaScript",   icon: Code2,    color: "#F7DF1E" },
  { name: "TypeScript",   icon: Code2,    color: "#3178C6" },
  { name: "React.js",     icon: FaReact,  color: "#61DAFB" },
  { name: "Tailwind CSS", icon: Wind,     color: "#06B6D4" },
  { name: "Git / GitHub", icon: FaGitAlt, color: "#F05032" },
];

const designSkills = [
  { name: "Figma",         icon: FaFigma,  color: "#F24E1E" },
  { name: "Photoshop",     icon: Image,    color: "#31A8FF" },
  { name: "Illustrator",   icon: PenLine,  color: "#FF9A00" },
  { name: "CorelDraw",     icon: Brush,    color: "#48B749" },
  { name: "Canva",         icon: SiCanva,  color: "#00C4CC" },
  { name: "After Effects", icon: Film,     color: "#9999FF" },
];

const badgeVariants = {
  hidden: { opacity: 0, y: 14, scale: 0.85 },
  visible: (i: number) => ({
    opacity: 1, y: 0, scale: 1,
    transition: { duration: 0.45, delay: 0.04 * i, ease: [0.22, 1, 0.36, 1] },
  }),
};

function SkillBadge({ name, icon: Icon, color, index }: { name: string; icon: React.ElementType; color: string; index: number }) {
  return (
    <motion.span
      custom={index}
      variants={badgeVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      whileHover={{ y: -3, scale: 1.06, boxShadow: `0 6px 16px ${color}30` }}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/[0.04] border border-white/[0.07] text-xs text-[#94A3B8] hover:text-white hover:border-white/20 transition-colors cursor-default"
    >
      <Icon size={13} style={{ color }} />
      {name}
    </motion.span>
  );
}

const cardVariants = {
  hidden: { opacity: 0, y: 32, scale: 0.97 },
  visible: (i: number) => ({
    opacity: 1, y: 0, scale: 1,
    transition: { duration: 0.65, delay: 0.1 * i, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Skills() {
  return (
    <section id="skills" className="py-28 relative overflow-hidden">
      {/* Floating accent lines */}
      <motion.div
        className="absolute left-0 top-1/3 w-[1px] h-32 bg-gradient-to-b from-transparent via-[#7C3AED]/40 to-transparent"
        animate={{ y: [-20, 20, -20], opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 6, repeat: Infinity }}
      />
      <motion.div
        className="absolute right-0 top-2/3 w-[1px] h-32 bg-gradient-to-b from-transparent via-[#06B6D4]/40 to-transparent"
        animate={{ y: [20, -20, 20], opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 5, repeat: Infinity }}
      />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-4xl md:text-5xl font-heading font-bold text-white text-center mb-16"
        >
          Technical Arsenal
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-5">
          {/* Frontend Card */}
          <motion.div
            custom={0}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            whileHover={{ borderColor: "rgba(6,182,212,0.2)" }}
            className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-7 transition-colors relative overflow-hidden"
          >
            <motion.div
              className="absolute top-0 right-0 w-32 h-32 rounded-bl-full bg-[#06B6D4]/5 pointer-events-none"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 5, repeat: Infinity }}
            />
            <div className="flex items-center gap-2 text-sm font-mono text-[#94A3B8] mb-6">
              <motion.span
                className="text-[#06B6D4]"
                animate={{ opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 2, repeat: Infinity }}
              >&lt;/&gt;</motion.span>
              <span>Frontend Development</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {frontendSkills.map((s, i) => <SkillBadge key={i} {...s} index={i} />)}
            </div>
          </motion.div>

          {/* Design Card */}
          <motion.div
            custom={1}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            whileHover={{ borderColor: "rgba(124,58,237,0.2)" }}
            className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-7 transition-colors relative overflow-hidden"
          >
            <motion.div
              className="absolute top-0 right-0 w-32 h-32 rounded-bl-full bg-[#7C3AED]/5 pointer-events-none"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 5, repeat: Infinity, delay: 0.5 }}
            />
            <div className="flex items-center gap-2 text-sm font-mono text-[#94A3B8] mb-6">
              <motion.span
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <Palette size={14} className="text-[#7C3AED]" />
              </motion.span>
              <span>Graphic Design</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {designSkills.map((s, i) => <SkillBadge key={i} {...s} index={i} />)}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
