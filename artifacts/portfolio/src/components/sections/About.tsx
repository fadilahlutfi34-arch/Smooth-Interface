import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Download } from "lucide-react";

// CountUp component
function CountUp({ end, suffix = "", duration = 2 }: { end: number, suffix?: string, duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;
    
    let startTime: number | null = null;
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / (duration * 1000), 1);
      
      // ease out expo
      const easeOut = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      
      setCount(Math.floor(easeOut * end));
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }, [isInView, end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="flex flex-col gap-6"
          >
            {/* Image Placeholder */}
            <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden glass relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10" />
              <div className="absolute inset-0 flex items-center justify-center opacity-30 group-hover:scale-105 transition-transform duration-700">
                <div className="grid grid-cols-4 grid-rows-4 gap-2 w-full h-full p-4">
                  {Array.from({ length: 16 }).map((_, i) => (
                    <div key={i} className="bg-white/5 rounded-md" />
                  ))}
                </div>
              </div>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { val: 20, suffix: "+", label: "Projects" },
                { val: 15, suffix: "+", label: "Clients" },
                { val: 2, suffix: "+", label: "Years" },
              ].map((stat, i) => (
                <div key={i} className="glass rounded-xl p-4 text-center flex flex-col justify-center gap-1">
                  <span className="text-3xl font-heading font-bold text-white">
                    <CountUp end={stat.val} suffix={stat.suffix} />
                  </span>
                  <span className="text-xs text-muted-foreground uppercase tracking-wider">{stat.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="flex flex-col space-y-6"
          >
            <h2 className="text-4xl font-heading font-bold text-white">About Me</h2>
            
            <div className="space-y-4 text-slate-300 font-sans leading-relaxed">
              <p>
                I'm a multidisciplinary designer and developer based in Indonesia. With a passion for both the aesthetic and technical aspects of web creation, I bridge the gap between design and engineering.
              </p>
              <p>
                My journey started with graphic design, obsessing over typography and layout. When I discovered frontend development, I realized I could bring my static designs to life with code.
              </p>
              <p>
                Today, I focus on building immersive, accessible, and performant digital experiences. I believe that good design is invisible, but great design makes you feel something.
              </p>
            </div>
            
            <div className="pt-4 flex flex-wrap gap-2">
              {["Problem Solver", "Detail Oriented", "Continuous Learner", "Design Systems"].map((badge, i) => (
                <span key={i} className="px-3 py-1 rounded-md bg-white/5 border border-white/10 text-sm text-secondary">
                  {badge}
                </span>
              ))}
            </div>
            
            <div className="pt-6">
              <a 
                href="#" 
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-dashed border-white/30 text-white font-medium hover:bg-white/5 transition-colors group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-accent opacity-0 group-hover:opacity-20 transition-opacity" />
                ⬇ Download CV
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
