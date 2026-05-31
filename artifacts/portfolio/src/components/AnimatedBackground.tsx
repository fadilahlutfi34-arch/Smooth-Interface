import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

// Floating particle
function Particle({ x, y, size, duration, delay }: { x: number; y: number; size: number; duration: number; delay: number }) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        width: size,
        height: size,
        background: Math.random() > 0.5
          ? "rgba(124, 58, 237, 0.4)"
          : "rgba(6, 182, 212, 0.4)",
        filter: "blur(1px)",
      }}
      animate={{
        y: [0, -40, 0],
        x: [0, Math.random() > 0.5 ? 15 : -15, 0],
        opacity: [0, 0.7, 0],
        scale: [0.5, 1, 0.5],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}

// Animated noise grain overlay
function Grain() {
  return (
    <div
      className="fixed inset-0 pointer-events-none z-[1] opacity-[0.025]"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        backgroundSize: "200px 200px",
        animation: "grain 0.5s steps(2) infinite",
      }}
    />
  );
}

// Cursor glow
function CursorGlow() {
  const [pos, setPos] = useState({ x: -200, y: -200 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!visible) setVisible(true);
    };
    const handleLeave = () => setVisible(false);
    window.addEventListener("mousemove", handleMove);
    document.addEventListener("mouseleave", handleLeave);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [visible]);

  return (
    <motion.div
      className="fixed pointer-events-none z-[2]"
      animate={{ x: pos.x - 200, y: pos.y - 200, opacity: visible ? 1 : 0 }}
      transition={{ type: "spring", stiffness: 80, damping: 20, mass: 0.5 }}
      style={{
        width: 400,
        height: 400,
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(124,58,237,0.06) 0%, rgba(6,182,212,0.04) 40%, transparent 70%)",
      }}
    />
  );
}

// Scroll progress bar
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[2px] z-[100] origin-left"
      style={{
        scaleX,
        background: "linear-gradient(90deg, #7C3AED, #06B6D4)",
      }}
    />
  );
}

// Ambient glow orbs that slowly drift
function AmbientOrb({ color, size, x, y, duration }: { color: string; size: number; x: string; y: string; duration: number }) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{ width: size, height: size, left: x, top: y, background: color, filter: `blur(${size * 0.6}px)`, opacity: 0.12 }}
      animate={{ x: [0, 30, -20, 0], y: [0, -20, 30, 0], scale: [1, 1.1, 0.95, 1] }}
      transition={{ duration, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

const particles = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 3 + 1.5,
  duration: Math.random() * 5 + 5,
  delay: Math.random() * 4,
}));

export default function AnimatedBackground() {
  return (
    <>
      <ScrollProgress />
      <CursorGlow />
      <Grain />

      {/* Fixed ambient orbs */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <AmbientOrb color="#7C3AED" size={600} x="70%" y="-10%" duration={18} />
        <AmbientOrb color="#06B6D4" size={500} x="-10%" y="60%" duration={22} />
        <AmbientOrb color="#EC4899" size={300} x="40%" y="80%" duration={15} />
      </div>

      {/* Floating particles (hero area only) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0" style={{ height: "100vh" }}>
        {particles.map((p) => (
          <Particle key={p.id} {...p} />
        ))}
      </div>
    </>
  );
}
