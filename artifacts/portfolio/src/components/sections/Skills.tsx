import { motion } from "framer-motion";
import { FaReact, FaGitAlt, FaFigma, FaCode } from "react-icons/fa";
import { SiCanva } from "react-icons/si";
import { Code2, Globe, Braces, Wind, Zap, Palette, Monitor, Image, PenLine, Film, Video, Brush } from "lucide-react";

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
  { name: "Figma",        icon: FaFigma,  color: "#F24E1E" },
  { name: "Photoshop",    icon: Image,    color: "#31A8FF" },
  { name: "Illustrator",  icon: PenLine,  color: "#FF9A00" },
  { name: "CorelDraw",    icon: Brush,    color: "#48B749" },
  { name: "Canva",        icon: SiCanva,  color: "#00C4CC" },
  { name: "After Effects",icon: Film,     color: "#9999FF" },
];

function SkillBadge({ name, icon: Icon, color }: { name: string; icon: React.ElementType; color: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/[0.04] border border-white/[0.07] text-xs text-[#94A3B8] hover:text-white hover:border-white/15 transition-colors cursor-default">
      <Icon size={13} style={{ color }} />
      {name}
    </span>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="py-28 relative">
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-heading font-bold text-white text-center mb-16"
        >
          Technical Arsenal
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-5">
          {/* Frontend Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-7"
          >
            <div className="flex items-center gap-2 text-sm font-mono text-[#94A3B8] mb-6">
              <span className="text-[#06B6D4]">&lt;/&gt;</span>
              <span>Frontend Development</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {frontendSkills.map((s, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.05 * i }}
                >
                  <SkillBadge {...s} />
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Design Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-7"
          >
            <div className="flex items-center gap-2 text-sm font-mono text-[#94A3B8] mb-6">
              <Palette size={14} className="text-[#7C3AED]" />
              <span>Graphic Design</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {designSkills.map((s, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.05 * i }}
                >
                  <SkillBadge {...s} />
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
