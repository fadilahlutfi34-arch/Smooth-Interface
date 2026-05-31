import { motion } from "framer-motion";
import { FaPaintBrush, FaCode, FaFilm, FaVideo, FaImage, FaPen, FaReact, FaGit } from "react-icons/fa";
import { SiFigma, SiCanva } from "react-icons/si";
import {
  Code2, Palette, Globe, Layers, Zap, GitBranch, Braces, Wind, Box, Monitor
} from "lucide-react";

const frontendSkills = [
  { name: "HTML5", icon: Globe, color: "#E34F26" },
  { name: "CSS3", icon: Layers, color: "#1572B6" },
  { name: "JavaScript", icon: Braces, color: "#F7DF1E" },
  { name: "TypeScript", icon: Code2, color: "#3178C6" },
  { name: "React", icon: FaReact, color: "#61DAFB" },
  { name: "Next.js", icon: Monitor, color: "#ffffff" },
  { name: "Tailwind CSS", icon: Wind, color: "#06B6D4" },
  { name: "Vite", icon: Zap, color: "#646CFF" },
  { name: "Git", icon: GitBranch, color: "#F05032" },
];

const designSkills = [
  { name: "Figma", icon: SiFigma, color: "#F24E1E" },
  { name: "Photoshop", icon: FaImage, color: "#31A8FF" },
  { name: "Illustrator", icon: FaPen, color: "#FF9A00" },
  { name: "After Effects", icon: FaFilm, color: "#9999FF" },
  { name: "Premiere Pro", icon: FaVideo, color: "#EA77FF" },
  { name: "Canva", icon: SiCanva, color: "#00C4CC" },
  { name: "CorelDraw", icon: FaPaintBrush, color: "#48B749" },
];

export default function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="skills" className="py-24 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-heading font-bold text-white mb-4">Skills & Tools</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            My creative arsenal. I use the best tools available to build fast, beautiful, and accessible experiences.
          </p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 gap-8"
        >
          {/* Frontend Card */}
          <motion.div variants={cardVariants} className="glass rounded-2xl p-8 border-t-2 border-t-primary relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-bl-full -z-10 transition-transform group-hover:scale-110" />
            
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
                <FaCode size={20} />
              </div>
              <h3 className="text-2xl font-heading font-bold text-white">Frontend Dev</h3>
            </div>
            
            <div className="flex flex-wrap gap-3">
              {frontendSkills.map((skill, i) => (
                <div 
                  key={i} 
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 hover:-translate-y-1 transition-all duration-300 cursor-default"
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = `0 4px 12px ${skill.color}40`;
                    e.currentTarget.style.borderColor = `${skill.color}80`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = 'none';
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                  }}
                >
                  <skill.icon style={{ color: skill.color }} size={16} />
                  <span className="text-sm font-medium text-slate-200">{skill.name}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Design Card */}
          <motion.div variants={cardVariants} className="glass rounded-2xl p-8 border-t-2 border-t-secondary relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 rounded-bl-full -z-10 transition-transform group-hover:scale-110" />
            
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-lg bg-secondary/20 flex items-center justify-center text-secondary">
                <Palette size={18} />
              </div>
              <h3 className="text-2xl font-heading font-bold text-white">Graphic Design</h3>
            </div>
            
            <div className="flex flex-wrap gap-3">
              {designSkills.map((skill, i) => (
                <div 
                  key={i} 
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 hover:-translate-y-1 transition-all duration-300 cursor-default"
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = `0 4px 12px ${skill.color}40`;
                    e.currentTarget.style.borderColor = `${skill.color}80`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = 'none';
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                  }}
                >
                  <skill.icon style={{ color: skill.color }} size={16} />
                  <span className="text-sm font-medium text-slate-200">{skill.name}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
