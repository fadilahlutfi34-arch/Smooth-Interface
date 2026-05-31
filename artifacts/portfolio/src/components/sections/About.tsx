import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

function CountUp({ end, suffix = "", duration = 2 }: { end: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  useEffect(() => {
    if (!isInView) return;
    let start: number | null = null;
    const animate = (t: number) => {
      if (!start) start = t;
      const p = Math.min((t - start) / (duration * 1000), 1);
      const ease = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
      setCount(Math.floor(ease * end));
      if (p < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [isInView, end, duration]);
  return <span ref={ref}>{count}{suffix}</span>;
}

const stats = [
  { label: "Years of Experience", value: 2,  suffix: "+" },
  { label: "Projects Completed",  value: 40, suffix: "+" },
  { label: "Happy Clients",       value: 15, suffix: "+" },
];

export default function About() {
  return (
    <section id="about" className="py-32 relative overflow-hidden">

      {/* Subtle background texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 80% 60% at 30% 50%, rgba(212,175,55,0.025) 0%, transparent 70%)" }}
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
            The Story
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold"
            style={{ fontFamily: "'Cinzel', serif", color: "#F5F5F5" }}
          >
            Behind The Kingdom
          </h2>
          <div className="mt-5 flex justify-center">
            <svg width="160" height="16" viewBox="0 0 160 16">
              <line x1="0" y1="8" x2="60" y2="8" stroke="#D4AF37" strokeWidth="0.8" opacity="0.4"/>
              <polygon points="80,2 86,8 80,14 74,8" fill="none" stroke="#D4AF37" strokeWidth="0.8" opacity="0.7"/>
              <line x1="100" y1="8" x2="160" y2="8" stroke="#D4AF37" strokeWidth="0.8" opacity="0.4"/>
            </svg>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-[1fr_320px] gap-16 items-start">

          {/* Left — Text */}
          <div className="flex flex-col gap-7">
            {[
              "My name is Falah. I specialize in graphic design and frontend development, creating immersive digital experiences that combine visual storytelling with modern technology.",
              "I focus on creating websites that are not only functional but also memorable — where every pixel has a purpose and every interaction tells a story.",
              "I enjoy pushing the boundaries of what's possible on the web, transforming complex ideas into elegant, performant interfaces that leave a lasting impression.",
            ].map((p, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.1 * i, ease: [0.22, 1, 0.36, 1] }}
                className="text-sm leading-relaxed"
                style={{ color: "#A8A8A8" }}
              >
                {p}
              </motion.p>
            ))}

            {/* Gold divider */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              whileInView={{ scaleX: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.3 }}
              className="origin-left"
              style={{ height: 1, background: "linear-gradient(90deg, rgba(212,175,55,0.6), transparent)" }}
            />

            <motion.a
              href="#"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              whileHover={{ scale: 1.03, borderColor: "rgba(212,175,55,0.7)", backgroundColor: "rgba(212,175,55,0.05)" }}
              whileTap={{ scale: 0.97 }}
              className="self-start flex items-center gap-2 px-5 py-2.5 text-xs tracking-[0.15em] uppercase transition-all"
              style={{
                fontFamily: "'Cinzel', serif",
                color: "#D4AF37",
                border: "1px solid rgba(212,175,55,0.3)",
              }}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7,10 12,15 17,10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              Download CV
            </motion.a>
          </div>

          {/* Right — Stat cards */}
          <div className="flex flex-col gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 30, scale: 0.95 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.12 * i, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ scale: 1.03, borderColor: "rgba(212,175,55,0.4)", backgroundColor: "rgba(212,175,55,0.03)" }}
                className="px-6 py-5 transition-all duration-300 relative overflow-hidden"
                style={{
                  background: "rgba(13,13,13,0.8)",
                  border: "1px solid rgba(212,175,55,0.15)",
                }}
              >
                {/* Corner ornament */}
                <div
                  className="absolute top-0 right-0 w-8 h-8"
                  style={{
                    borderTop: "1px solid rgba(212,175,55,0.3)",
                    borderRight: "1px solid rgba(212,175,55,0.3)",
                  }}
                />

                <div
                  className="text-3xl font-black mb-1"
                  style={{
                    fontFamily: "'Cinzel', serif",
                    background: "linear-gradient(135deg, #D4AF37, #F3D27A)",
                    backgroundClip: "text",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  <CountUp end={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-xs tracking-[0.15em] uppercase" style={{ fontFamily: "'Cinzel', serif", color: "#5a5a5a" }}>
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
