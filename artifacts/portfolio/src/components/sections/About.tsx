import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Clock, Layers, Users } from "lucide-react";

function CountUp({ end, suffix = "", duration = 2 }: { end: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;
    let startTime: number | null = null;
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / (duration * 1000), 1);
      const easeOut = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(Math.floor(easeOut * end));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [isInView, end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

const stats = [
  { icon: Clock, label: "Experience", value: 2, suffix: "+ Years" },
  { icon: Layers, label: "Projects", value: 40, suffix: "+" },
  { icon: Users, label: "Clients", value: 15, suffix: "+" },
];

export default function About() {
  return (
    <section id="about" className="py-28 relative">
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-heading font-bold text-white text-center mb-16"
        >
          About Me
        </motion.h2>

        <div className="grid lg:grid-cols-[1fr_280px] gap-12 lg:gap-16 items-start">

          {/* Left — Text */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col gap-5"
          >
            <p className="text-[#94A3B8] leading-relaxed text-[15px]">
              I am a multidisciplinary creative driven by the pursuit of technical perfection and
              visual elegance. With roots in both graphic design and modern web development,
              I approach every project holistically — ensuring that what looks beautiful also performs flawlessly.
            </p>
            <p className="text-[#94A3B8] leading-relaxed text-[15px]">
              My expertise lies in building responsive, accessible, and high-performance user
              interfaces using the latest web technologies, while maintaining a keen eye for
              typography, layout, and brand consistency.
            </p>
            <p className="text-[#94A3B8] leading-relaxed text-[15px]">
              When I'm not coding or designing, I'm studying design systems, exploring type specimens,
              or rebuilding side projects just for the joy of craft.
            </p>

            <div className="pt-4">
              <a
                href="#"
                className="inline-flex items-center gap-2 text-sm border border-dashed border-white/20 text-white px-5 py-2.5 rounded-lg hover:bg-white/5 transition-colors"
                data-testid="link-download-cv"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7,10 12,15 17,10"/><line x1="12" y1="15" x2="12" y2="3"/>
                </svg>
                Download CV
              </a>
            </div>
          </motion.div>

          {/* Right — Stat cards */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="flex flex-col gap-3"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 * i }}
                className="flex items-center justify-between px-5 py-4 rounded-xl bg-white/[0.03] border border-white/[0.07] group hover:border-white/15 transition-colors"
              >
                <div>
                  <div className="text-xs text-[#475569] uppercase tracking-widest mb-0.5">{stat.label}</div>
                  <div className="text-2xl font-heading font-bold text-white">
                    <CountUp end={stat.value} suffix={stat.suffix} />
                  </div>
                </div>
                <div className="w-9 h-9 rounded-lg bg-white/[0.04] border border-white/[0.07] flex items-center justify-center text-[#06B6D4] group-hover:bg-[#06B6D4]/10 transition-colors">
                  <stat.icon size={16} />
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
