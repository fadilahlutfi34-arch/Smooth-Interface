import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[2px] z-[100] origin-left"
      style={{ scaleX, background: "linear-gradient(90deg, #8B6914, #D4AF37, #F3D27A, #D4AF37)" }}
    />
  );
}

function GoldParticle({ x, y, size, duration, delay }: { x: number; y: number; size: number; duration: number; delay: number }) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        width: size,
        height: size,
        background: `rgba(212, 175, 55, ${Math.random() * 0.5 + 0.3})`,
        boxShadow: `0 0 ${size * 2}px rgba(212,175,55,0.4)`,
      }}
      animate={{
        y: [0, -(40 + Math.random() * 40), 0],
        x: [0, (Math.random() - 0.5) * 20, 0],
        opacity: [0, 0.9, 0],
        scale: [0.3, 1, 0.3],
      }}
      transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

function Grain() {
  return (
    <div
      className="fixed inset-0 pointer-events-none z-[1] opacity-[0.035]"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        backgroundSize: "200px 200px",
        animation: "grain 0.5s steps(2) infinite",
      }}
    />
  );
}

function CursorGlow() {
  const [pos, setPos] = useState({ x: -400, y: -400 });
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const m = (e: MouseEvent) => { setPos({ x: e.clientX, y: e.clientY }); setVisible(true); };
    const l = () => setVisible(false);
    window.addEventListener("mousemove", m);
    document.addEventListener("mouseleave", l);
    return () => { window.removeEventListener("mousemove", m); document.removeEventListener("mouseleave", l); };
  }, []);
  return (
    <motion.div
      className="fixed pointer-events-none z-[2]"
      animate={{ x: pos.x - 250, y: pos.y - 250, opacity: visible ? 1 : 0 }}
      transition={{ type: "spring", stiffness: 60, damping: 20, mass: 0.5 }}
      style={{
        width: 500, height: 500, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(212,175,55,0.04) 0%, rgba(212,175,55,0.02) 40%, transparent 70%)",
      }}
    />
  );
}

const particles = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 2.5 + 1,
  duration: Math.random() * 6 + 6,
  delay: Math.random() * 5,
}));

export default function AnimatedBackground() {
  return (
    <>
      <ScrollProgress />
      <CursorGlow />
      <Grain />

      {/* Deep ambient glow — subtle warm gold at edges */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <motion.div
          className="absolute rounded-full"
          style={{
            width: 800, height: 800,
            top: "40%", left: "60%",
            transform: "translate(-50%,-50%)",
            background: "radial-gradient(circle, rgba(212,175,55,0.04) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
          animate={{ scale: [1, 1.15, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute rounded-full"
          style={{
            width: 600, height: 600,
            top: "10%", left: "5%",
            background: "radial-gradient(circle, rgba(100,70,10,0.06) 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
          animate={{ scale: [1.1, 1, 1.1], opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Gold floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0" style={{ height: "100vh" }}>
        {particles.map((p) => <GoldParticle key={p.id} {...p} />)}
      </div>
    </>
  );
}
