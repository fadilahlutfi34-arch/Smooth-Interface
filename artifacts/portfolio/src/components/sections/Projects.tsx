import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SiGithub } from "react-icons/si";
import { ExternalLink } from "lucide-react";

type Category = "All" | "Web Dev" | "Design";

const projects = [
  {
    id: 1, title: "E-Commerce Platform", desc: "A high-performance React application.",
    category: "Web Dev" as Category, tags: ["Web Development"],
    gradient: "from-[#06B6D4]/20 to-[#7C3AED]/10", links: { github: "#", live: "#" },
  },
  {
    id: 2, title: "Brand Identity", desc: "Comprehensive visual language for a tech startup.",
    category: "Design" as Category, tags: ["Graphic Design"],
    gradient: "from-[#7C3AED]/20 to-[#EC4899]/10", links: { behance: "#" },
  },
  {
    id: 3, title: "Fintech Dashboard", desc: "Complex data visualization interface.",
    category: "Web Dev" as Category, tags: ["Web Development"],
    gradient: "from-[#06B6D4]/15 to-transparent", links: { github: "#", live: "#" },
  },
  {
    id: 4, title: "UI/UX Redesign", desc: "Complete redesign of a legacy mobile banking app.",
    category: "Design" as Category, tags: ["UI/UX Design"],
    gradient: "from-[#7C3AED]/15 to-[#06B6D4]/10", links: { behance: "#" },
  },
  {
    id: 5, title: "SaaS Landing Page", desc: "Conversion-optimized landing page with animations.",
    category: "Web Dev" as Category, tags: ["Web Development"],
    gradient: "from-[#EC4899]/15 to-[#7C3AED]/10", links: { github: "#", live: "#" },
  },
  {
    id: 6, title: "Social Media Kit", desc: "Cohesive template system for a lifestyle brand.",
    category: "Design" as Category, tags: ["Graphic Design"],
    gradient: "from-[#F59E0B]/10 to-[#EC4899]/10", links: { behance: "#" },
  },
];

const filterLabels: Category[] = ["All", "Web Dev", "Design"];

export default function Projects() {
  const [filter, setFilter] = useState<Category>("All");
  const filtered = projects.filter(p => filter === "All" || p.category === filter);

  return (
    <section id="projects" className="py-28 relative overflow-hidden">
      {/* Background sweep */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 80% 40% at 50% 50%, rgba(124,58,237,0.04) 0%, transparent 70%)" }}
        animate={{ scale: [1, 1.04, 1] }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-4xl md:text-5xl font-heading font-bold text-white text-center mb-10"
        >
          Selected Work
        </motion.h2>

        {/* Filter */}
        <div className="flex justify-center mb-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-1.5 bg-white/[0.03] border border-white/[0.07] rounded-full p-1"
          >
            {filterLabels.map((cat) => (
              <motion.button
                key={cat}
                onClick={() => setFilter(cat)}
                data-testid={`button-filter-${cat.toLowerCase().replace(" ", "-")}`}
                whileTap={{ scale: 0.95 }}
                className={`relative px-5 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                  filter === cat ? "text-white" : "text-[#94A3B8] hover:text-white"
                }`}
              >
                {filter === cat && (
                  <motion.div
                    layoutId="filterBg"
                    className="absolute inset-0 rounded-full bg-white/10 border border-white/15"
                    transition={{ type: "spring", stiffness: 300, damping: 28 }}
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </motion.button>
            ))}
          </motion.div>
        </div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.88, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.88, y: 10 }}
                transition={{ duration: 0.35, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4, borderColor: "rgba(255,255,255,0.15)" }}
                className="rounded-xl bg-white/[0.03] border border-white/[0.07] overflow-hidden group transition-colors"
                data-testid={`card-project-${project.id}`}
              >
                {/* Thumbnail */}
                <div className={`relative h-44 bg-gradient-to-br ${project.gradient} overflow-hidden`}>
                  <div className="absolute inset-0 flex items-center justify-center opacity-20">
                    <div className="grid grid-cols-6 grid-rows-4 gap-1.5 w-[85%] h-[75%]">
                      {Array.from({ length: 24 }).map((_, i) => (
                        <motion.div
                          key={i}
                          className="bg-white/30 rounded-sm"
                          animate={{ opacity: [0.3, 0.7, 0.3] }}
                          transition={{ duration: 2 + Math.random() * 2, repeat: Infinity, delay: i * 0.05 }}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-[#0A0A0F]/85 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center gap-3">
                    {project.links.live && (
                      <motion.a
                        href={project.links.live}
                        whileHover={{ scale: 1.12, backgroundColor: "rgba(6,182,212,0.3)" }}
                        className="w-9 h-9 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-white"
                        data-testid={`link-live-${project.id}`}
                      >
                        <ExternalLink size={15} />
                      </motion.a>
                    )}
                    {project.links.github && (
                      <motion.a
                        href={project.links.github}
                        whileHover={{ scale: 1.12, backgroundColor: "rgba(255,255,255,0.2)" }}
                        className="w-9 h-9 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-white"
                        data-testid={`link-github-${project.id}`}
                      >
                        <SiGithub size={15} />
                      </motion.a>
                    )}
                    {project.links.behance && (
                      <motion.a
                        href={project.links.behance}
                        whileHover={{ scale: 1.12, backgroundColor: "rgba(27,109,255,0.3)" }}
                        className="w-9 h-9 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-white"
                        data-testid={`link-behance-${project.id}`}
                      >
                        <span className="text-xs font-bold">Be</span>
                      </motion.a>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <div className="flex items-center gap-1.5 mb-2">
                    {project.tags.map((tag, i) => (
                      <span key={i} className="text-[10px] font-mono text-[#06B6D4] uppercase tracking-wider">{tag}</span>
                    ))}
                  </div>
                  <h3 className="text-base font-heading font-bold text-white mb-1">{project.title}</h3>
                  <p className="text-xs text-[#475569] leading-relaxed">{project.desc}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
