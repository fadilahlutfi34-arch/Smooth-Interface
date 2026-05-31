import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SiGithub } from "react-icons/si";
import { ExternalLink } from "lucide-react";

type Category = "All" | "Web Dev" | "Design";

const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    desc: "A high-performance React application.",
    category: "Web Dev" as Category,
    tags: ["Web Development"],
    gradient: "from-[#06B6D4]/20 to-[#7C3AED]/10",
    links: { github: "#", live: "#" },
  },
  {
    id: 2,
    title: "Brand Identity",
    desc: "Comprehensive visual language for a tech startup.",
    category: "Design" as Category,
    tags: ["Graphic Design"],
    gradient: "from-[#7C3AED]/20 to-[#EC4899]/10",
    links: { behance: "#" },
  },
  {
    id: 3,
    title: "Fintech Dashboard",
    desc: "Complex data visualization interface.",
    category: "Web Dev" as Category,
    tags: ["Web Development"],
    gradient: "from-[#06B6D4]/15 to-transparent",
    links: { github: "#", live: "#" },
  },
  {
    id: 4,
    title: "UI/UX Redesign",
    desc: "Complete redesign of a legacy mobile banking app.",
    category: "Design" as Category,
    tags: ["UI/UX Design"],
    gradient: "from-[#7C3AED]/15 to-[#06B6D4]/10",
    links: { behance: "#" },
  },
  {
    id: 5,
    title: "SaaS Landing Page",
    desc: "Conversion-optimized landing page with animations.",
    category: "Web Dev" as Category,
    tags: ["Web Development"],
    gradient: "from-[#EC4899]/15 to-[#7C3AED]/10",
    links: { github: "#", live: "#" },
  },
  {
    id: 6,
    title: "Social Media Kit",
    desc: "Cohesive template system for a lifestyle brand.",
    category: "Design" as Category,
    tags: ["Graphic Design"],
    gradient: "from-[#F59E0B]/10 to-[#EC4899]/10",
    links: { behance: "#" },
  },
];

const filterLabels: Category[] = ["All", "Web Dev", "Design"];

export default function Projects() {
  const [filter, setFilter] = useState<Category>("All");
  const filtered = projects.filter(p => filter === "All" || p.category === filter);

  return (
    <section id="projects" className="py-28 relative">
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-heading font-bold text-white text-center mb-10"
        >
          Selected Work
        </motion.h2>

        {/* Filter */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex items-center gap-1.5 bg-white/[0.03] border border-white/[0.07] rounded-full p-1">
            {filterLabels.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                data-testid={`button-filter-${cat.toLowerCase().replace(" ", "-")}`}
                className={`relative px-5 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                  filter === cat
                    ? "text-white bg-white/10 border border-white/15"
                    : "text-[#94A3B8] hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className="rounded-xl bg-white/[0.03] border border-white/[0.07] overflow-hidden group hover:border-white/15 transition-colors"
                data-testid={`card-project-${project.id}`}
              >
                {/* Thumbnail */}
                <div className={`relative h-44 bg-gradient-to-br ${project.gradient} overflow-hidden`}>
                  <div className="absolute inset-0 flex items-center justify-center opacity-20">
                    <div className="grid grid-cols-6 grid-rows-4 gap-1.5 w-[85%] h-[75%]">
                      {Array.from({ length: 24 }).map((_, i) => (
                        <div key={i} className="bg-white/30 rounded-sm" />
                      ))}
                    </div>
                  </div>

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-[#0A0A0F]/80 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center gap-3">
                    {project.links.live && (
                      <a
                        href={project.links.live}
                        className="w-9 h-9 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                        data-testid={`link-live-${project.id}`}
                      >
                        <ExternalLink size={15} />
                      </a>
                    )}
                    {project.links.github && (
                      <a
                        href={project.links.github}
                        className="w-9 h-9 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                        data-testid={`link-github-${project.id}`}
                      >
                        <SiGithub size={15} />
                      </a>
                    )}
                    {project.links.behance && (
                      <a
                        href={project.links.behance}
                        className="w-9 h-9 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                        data-testid={`link-behance-${project.id}`}
                      >
                        <span className="text-xs font-bold">Be</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <div className="flex items-center gap-1.5 mb-2">
                    {project.tags.map((tag, i) => (
                      <span key={i} className="text-[10px] font-mono text-[#06B6D4] uppercase tracking-wider">
                        {tag}
                      </span>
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
