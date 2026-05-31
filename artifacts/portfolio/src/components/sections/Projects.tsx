import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SiGithub, SiBehance } from "react-icons/si";
import { ExternalLink } from "lucide-react";

type Category = "All" | "Frontend" | "Design";

const projects = [
  {
    id: 1,
    title: "E-Commerce Store",
    desc: "A full-featured modern e-commerce storefront with cart and checkout.",
    category: "Frontend",
    tags: ["React", "Tailwind CSS", "Zustand"],
    links: { github: "#", live: "#" }
  },
  {
    id: 2,
    title: "Brand Identity",
    desc: "Complete brand guidelines, logo design, and typography selection for a tech startup.",
    category: "Design",
    tags: ["Figma", "Illustrator"],
    links: { behance: "#" }
  },
  {
    id: 3,
    title: "Dashboard App",
    desc: "Analytics dashboard with complex charts and data visualization.",
    category: "Frontend",
    tags: ["React", "Chart.js", "Tailwind"],
    links: { github: "#", live: "#" }
  },
  {
    id: 4,
    title: "UI/UX Redesign",
    desc: "Complete redesign of a legacy mobile banking application.",
    category: "Design",
    tags: ["Figma", "Prototyping"],
    links: { behance: "#" }
  },
  {
    id: 5,
    title: "Personal Blog",
    desc: "MDX-powered blog with static site generation for optimal performance.",
    category: "Frontend",
    tags: ["Next.js", "MDX", "Framer Motion"],
    links: { github: "#", live: "#" }
  },
  {
    id: 6,
    title: "Social Media Kit",
    desc: "A cohesive set of social media templates for a lifestyle brand.",
    category: "Design",
    tags: ["Photoshop", "Canva"],
    links: { behance: "#" }
  }
];

export default function Projects() {
  const [filter, setFilter] = useState<Category>("All");
  
  const filteredProjects = projects.filter(p => filter === "All" || p.category === filter);

  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-heading font-bold text-white mb-6">My Projects</h2>
          
          {/* Filter Tabs */}
          <div className="inline-flex bg-white/5 rounded-full p-1 border border-white/10 relative">
            {(["All", "Frontend", "Design"] as Category[]).map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`relative px-6 py-2 rounded-full text-sm font-medium transition-colors ${
                  filter === cat ? "text-white" : "text-muted-foreground hover:text-white"
                }`}
              >
                {filter === cat && (
                  <motion.div
                    layoutId="activeFilter"
                    className="absolute inset-0 bg-white/10 rounded-full border border-white/20"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="glass rounded-xl overflow-hidden group flex flex-col h-full"
              >
                {/* Thumbnail */}
                <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-card to-background border-b border-white/10">
                  {/* Fake abstract project image */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className={`w-3/4 h-3/4 rounded-lg blur-xl opacity-30 ${project.category === 'Frontend' ? 'bg-secondary' : 'bg-primary'}`} />
                  </div>
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className={`text-xs font-semibold px-2 py-1 rounded-md ${
                      project.category === 'Frontend' ? 'bg-secondary/20 text-secondary' : 'bg-primary/20 text-primary'
                    }`}>
                      {project.category}
                    </span>
                  </div>

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-background/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center gap-4">
                    {project.links.live && (
                      <a href={project.links.live} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary hover:text-white transition-colors">
                        <ExternalLink size={20} />
                      </a>
                    )}
                    {project.links.github && (
                      <a href={project.links.github} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-colors">
                        <SiGithub size={20} />
                      </a>
                    )}
                    {project.links.behance && (
                      <a href={project.links.behance} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#1769ff] hover:text-white transition-colors">
                        <SiBehance size={20} />
                      </a>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-heading font-bold text-white mb-2">{project.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4 flex-1">{project.desc}</p>
                  
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tags.map((tag, i) => (
                      <span key={i} className="text-xs px-2 py-1 rounded bg-white/5 text-slate-300">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
