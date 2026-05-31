import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { SiGithub, SiInstagram, SiTiktok, SiYoutube } from "react-icons/si";

const WHATSAPP = "https://wa.me/62895626712490?text=Hello%20Falah%2C%20I%20found%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project.";

const BACK_PARTICLES = [
  { w:2, h:2, left:"15%", top:"20%", dur:2.8, delay:0   },
  { w:3, h:3, left:"75%", top:"15%", dur:3.2, delay:0.9 },
  { w:2, h:2, left:"25%", top:"70%", dur:2.5, delay:1.8 },
  { w:1, h:1, left:"80%", top:"60%", dur:3.5, delay:0.4 },
  { w:2, h:2, left:"50%", top:"85%", dur:2.9, delay:2.4 },
  { w:1, h:1, left:"10%", top:"45%", dur:3.1, delay:1.2 },
  { w:2, h:2, left:"65%", top:"30%", dur:2.6, delay:3   },
  { w:1, h:1, left:"40%", top:"12%", dur:3.8, delay:0.6 },
];

const CARD_PARTICLES = [
  { w:3, h:3, left:"20%", top:"80%", dur:3,   delay:0   },
  { w:2, h:2, left:"75%", top:"30%", dur:3.5, delay:1   },
  { w:4, h:4, left:"50%", top:"60%", dur:2.8, delay:2   },
  { w:2, h:2, left:"30%", top:"20%", dur:4,   delay:0.5 },
  { w:3, h:3, left:"85%", top:"70%", dur:3.2, delay:3   },
  { w:2, h:2, left:"10%", top:"50%", dur:2.5, delay:1.5 },
];

const socials = [
  { icon: SiInstagram, href: "https://www.instagram.com/byflxsign",       label: "Instagram" },
  { icon: SiTiktok,    href: "https://www.tiktok.com/@falah.designer",     label: "TikTok" },
  { icon: SiYoutube,   href: "https://youtube.com/@rflvisual",             label: "YouTube" },
  { icon: SiGithub,    href: "#",                                          label: "GitHub" },
];

/* Chain SVG decorator */
function ChainSVG({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 60 400"
      className={className}
      style={{ fill: "none", stroke: "#1a2040", strokeWidth: 3 }}
    >
      {Array.from({ length: 10 }, (_, i) => (
        <g key={i} transform={`translate(0, ${i * 40})`}>
          <ellipse cx="30" cy="10" rx="14" ry="8" />
          <ellipse cx="30" cy="30" rx="8" ry="14" />
        </g>
      ))}
    </svg>
  );
}

/* Shadow hand SVG */
function HandSVG({ className, flip }: { className?: string; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 120 220"
      className={className}
      style={{
        fill: "rgba(15,18,40,0.7)",
        transform: flip ? "scaleX(-1)" : undefined,
        filter: "drop-shadow(0 0 15px rgba(10,12,30,0.8))",
      }}
    >
      <path d="M60 220 C60 220 10 180 8 140 C6 100 15 70 18 50 C20 35 25 20 30 15 C33 10 38 12 40 18 C42 24 41 40 41 40 C41 40 43 15 47 10 C50 6 55 8 56 15 C58 22 57 42 57 42 C57 42 59 18 63 14 C66 10 71 13 72 20 C74 27 72 45 72 45 C72 45 75 25 79 22 C82 19 87 22 87 30 C87 45 83 65 82 80 C80 100 90 120 88 140 C85 165 60 220 60 220Z" />
    </svg>
  );
}

/* Royal playing card */
function RoyalCard() {
  return (
    <div className="card-scene w-[260px] h-[390px] md:w-[300px] md:h-[450px]">
      <div className="card-inner">

        {/* FRONT */}
        <div
          className="card-face rounded-2xl overflow-hidden animate-gold-pulse"
          style={{
            background: "linear-gradient(160deg, #0a0806 0%, #100e0a 40%, #080604 100%)",
            border: "1.5px solid rgba(212,175,55,0.5)",
            boxShadow: "0 0 30px rgba(212,175,55,0.12), inset 0 0 30px rgba(0,0,0,0.5)",
          }}
        >
          {/* Outer gold frame */}
          <div
            className="absolute inset-[6px] rounded-xl pointer-events-none"
            style={{ border: "1px solid rgba(212,175,55,0.2)" }}
          />

          {/* Corner TL */}
          <div className="absolute top-3 left-3.5 flex flex-col items-center leading-none">
            <span className="text-lg font-bold" style={{ fontFamily: "'Cinzel', serif", color: "#D4AF37", lineHeight:1 }}>K</span>
            <span className="text-xs" style={{ color: "#D4AF37" }}>♠</span>
          </div>
          {/* Corner BR (rotated) */}
          <div className="absolute bottom-3 right-3.5 flex flex-col items-center leading-none rotate-180">
            <span className="text-lg font-bold" style={{ fontFamily: "'Cinzel', serif", color: "#D4AF37", lineHeight:1 }}>K</span>
            <span className="text-xs" style={{ color: "#D4AF37" }}>♠</span>
          </div>

          {/* Character image fills card */}
          <img
            src="/falah-card.jpg"
            alt="Falah"
            className="absolute inset-0 w-full h-full object-cover object-top"
            style={{ opacity: 0.9, mixBlendMode: "luminosity" }}
          />

          {/* Gold overlay vignette */}
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(to bottom, rgba(212,175,55,0.08) 0%, transparent 30%, transparent 60%, rgba(5,5,5,0.6) 100%)",
            }}
          />

          {/* Bottom ornament */}
          <div className="absolute bottom-6 left-0 right-0 flex justify-center">
            <svg width="60" height="12" viewBox="0 0 60 12">
              <path d="M0 6 Q15 0 30 6 Q45 12 60 6" fill="none" stroke="#D4AF37" strokeWidth="0.8" opacity="0.6"/>
              <circle cx="30" cy="6" r="2" fill="#D4AF37" opacity="0.8"/>
              <circle cx="10" cy="5" r="1.2" fill="#D4AF37" opacity="0.5"/>
              <circle cx="50" cy="7" r="1.2" fill="#D4AF37" opacity="0.5"/>
            </svg>
          </div>
        </div>

        {/* BACK */}
        <div
          className="card-face card-back rounded-2xl flex flex-col items-center justify-center gap-6"
          style={{
            background: "linear-gradient(160deg, #0a0806 0%, #100e0a 50%, #080604 100%)",
            border: "1.5px solid rgba(212,175,55,0.5)",
          }}
        >
          <div className="absolute inset-[6px] rounded-xl" style={{ border: "1px solid rgba(212,175,55,0.15)" }} />
          <div className="absolute inset-[14px] rounded-lg" style={{ border: "1px solid rgba(212,175,55,0.08)" }} />

          {/* Crown SVG */}
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            <svg width="56" height="40" viewBox="0 0 56 40" fill="#D4AF37">
              <path d="M4 36 L4 28 L14 12 L22 22 L28 4 L34 22 L42 12 L52 28 L52 36 Z" opacity="0.9"/>
              <rect x="4" y="34" width="48" height="4" rx="2"/>
              <circle cx="4" cy="28" r="3"/>
              <circle cx="28" cy="4" r="3"/>
              <circle cx="52" cy="28" r="3"/>
            </svg>
          </motion.div>

          {/* F Logo */}
          <div
            className="text-7xl font-black leading-none"
            style={{
              fontFamily: "'Cinzel Decorative', serif",
              background: "linear-gradient(135deg, #8B6914 0%, #D4AF37 40%, #F3D27A 60%, #D4AF37 80%, #8B6914 100%)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            F
          </div>

          {/* Gold ornament */}
          <svg width="100" height="24" viewBox="0 0 100 24">
            <path d="M0 12 L35 12" stroke="#D4AF37" strokeWidth="0.8" opacity="0.5"/>
            <path d="M65 12 L100 12" stroke="#D4AF37" strokeWidth="0.8" opacity="0.5"/>
            <circle cx="50" cy="12" r="4" fill="none" stroke="#D4AF37" strokeWidth="0.8" opacity="0.7"/>
            <circle cx="38" cy="12" r="2" fill="#D4AF37" opacity="0.4"/>
            <circle cx="62" cy="12" r="2" fill="#D4AF37" opacity="0.4"/>
          </svg>

          {/* Particle glow dots — fixed positions, no Math.random() in render */}
          {BACK_PARTICLES.map((p, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full"
              style={{ width: p.w, height: p.h, left: p.left, top: p.top, background: "#D4AF37" }}
              animate={{ opacity: [0, 0.8, 0], scale: [0.5, 1.2, 0.5] }}
              transition={{ duration: p.dur, repeat: Infinity, delay: p.delay }}
            />
          ))}
        </div>

      </div>
    </div>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.7, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const chain1Ref = useRef<HTMLDivElement>(null);
  const hand1Ref  = useRef<HTMLDivElement>(null);
  const hand2Ref  = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      const cx = (e.clientX / window.innerWidth  - 0.5) * 16;
      const cy = (e.clientY / window.innerHeight - 0.5) * 12;
      if (chain1Ref.current) chain1Ref.current.style.transform = `translate(${cx * 0.5}px, ${cy * 0.4}px)`;
      if (hand1Ref.current)  hand1Ref.current.style.transform  = `translate(${cx * 0.7}px, ${cy * 0.6}px)`;
      if (hand2Ref.current)  hand2Ref.current.style.transform  = `translate(${cx * -0.6}px, ${cy * 0.5}px)`;
    };
    window.addEventListener("mousemove", move, { passive: true });
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">

      {/* Subtle vignette from center-right */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 60% 70% at 70% 50%, rgba(212,175,55,0.05) 0%, transparent 70%)",
        }}
      />

      <div ref={containerRef} className="max-w-7xl mx-auto px-6 w-full pt-28 pb-16 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* LEFT — Text */}
          <div className="flex flex-col gap-7">

            <motion.p
              custom={0} variants={fadeUp} initial="hidden" animate="visible"
              className="text-xs tracking-[0.25em] uppercase"
              style={{ fontFamily: "'Cinzel', serif", color: "#A8A8A8" }}
            >
              Hello, I'm
            </motion.p>

            {/* FALAH — huge gold */}
            <motion.div
              custom={1} variants={fadeUp} initial="hidden" animate="visible"
              className="relative"
            >
              <h1
                className="text-[clamp(72px,14vw,140px)] font-black leading-none tracking-wide select-none"
                style={{
                  fontFamily: "'Cinzel', serif",
                  background: "linear-gradient(135deg, #6B4F0A 0%, #D4AF37 25%, #F3D27A 50%, #D4AF37 75%, #6B4F0A 100%)",
                  backgroundSize: "200% auto",
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  animation: "gold-shimmer 4s linear infinite",
                  textShadow: "none",
                }}
              >
                FALAH
              </h1>
            </motion.div>

            {/* Subtitle */}
            <motion.div custom={2} variants={fadeUp} initial="hidden" animate="visible">
              <p
                className="text-xs tracking-[0.2em] uppercase mb-2"
                style={{ fontFamily: "'Cinzel', serif", color: "#A8A8A8" }}
              >
                Frontend Developer &amp; Graphic Designer
              </p>
              <div className="h-px w-24" style={{ background: "linear-gradient(90deg, #D4AF37, transparent)" }} />
            </motion.div>

            {/* Description */}
            <motion.p
              custom={3} variants={fadeUp} initial="hidden" animate="visible"
              className="text-sm leading-relaxed max-w-sm"
              style={{ color: "#A8A8A8" }}
            >
              Crafting immersive digital experiences through modern web design,
              creative interfaces, and clean development.
            </motion.p>

            {/* Quote */}
            <motion.p
              custom={4} variants={fadeUp} initial="hidden" animate="visible"
              className="text-xs tracking-[0.12em] uppercase flex items-center gap-2"
              style={{ fontFamily: "'Cinzel', serif", color: "#D4AF37" }}
            >
              <svg width="12" height="10" viewBox="0 0 24 20" fill="#D4AF37">
                <path d="M12 2L14.5 9H22L16 13.5L18.5 20.5L12 16L5.5 20.5L8 13.5L2 9H9.5L12 2Z"/>
              </svg>
              Not Chasing The Crown. Building It.
              <svg width="12" height="10" viewBox="0 0 24 20" fill="#D4AF37">
                <path d="M12 2L14.5 9H22L16 13.5L18.5 20.5L12 16L5.5 20.5L8 13.5L2 9H9.5L12 2Z"/>
              </svg>
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              custom={5} variants={fadeUp} initial="hidden" animate="visible"
              className="flex items-center gap-4"
            >
              <motion.a
                href={WHATSAPP}
                target="_blank"
                rel="noreferrer"
                whileHover={{ scale: 1.04, boxShadow: "0 0 30px rgba(212,175,55,0.4)" }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 px-6 py-3 text-xs tracking-[0.15em] uppercase font-semibold transition-all"
                style={{
                  fontFamily: "'Cinzel', serif",
                  background: "linear-gradient(135deg, #8B6914, #D4AF37, #F3D27A, #D4AF37)",
                  color: "#000",
                }}
              >
                Hire Me
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12,5 19,12 12,19"/>
                </svg>
              </motion.a>

              <motion.a
                href="#projects"
                whileHover={{ scale: 1.04, borderColor: "rgba(212,175,55,0.6)" }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 px-6 py-3 text-xs tracking-[0.15em] uppercase transition-all"
                style={{
                  fontFamily: "'Cinzel', serif",
                  color: "#D4AF37",
                  border: "1px solid rgba(212,175,55,0.35)",
                }}
              >
                View Projects
              </motion.a>
            </motion.div>

            {/* Social Icons */}
            <motion.div
              custom={6} variants={fadeUp} initial="hidden" animate="visible"
              className="flex items-center gap-5"
            >
              {socials.map(({ icon: Icon, href, label }, i) => (
                <motion.a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  whileHover={{ scale: 1.25, color: "#D4AF37", y: -3 }}
                  className="transition-colors"
                  style={{ color: "#4a4a4a" }}
                >
                  <Icon size={20} />
                </motion.a>
              ))}
            </motion.div>

          </div>

          {/* RIGHT — Card + Decorations */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center lg:justify-end relative"
            style={{ minHeight: 500 }}
          >

            {/* Chain - top left — parallax via ref */}
            <div
              ref={chain1Ref}
              className="absolute pointer-events-none animate-chain"
              style={{ left: "-5%", top: "2%", width: 50, height: 300, opacity: 0.6, willChange: "transform" }}
            >
              <ChainSVG />
            </div>

            {/* Chain - top right */}
            <div
              className="absolute pointer-events-none animate-chain-rev"
              style={{ right: "2%", top: "0%", width: 50, height: 280, opacity: 0.5 }}
            >
              <ChainSVG />
            </div>

            {/* Chain - bottom */}
            <div
              className="absolute pointer-events-none animate-chain"
              style={{ left: "15%", bottom: "-5%", width: 50, height: 200, opacity: 0.4 }}
            >
              <ChainSVG />
            </div>

            {/* Shadow hand - left — parallax via ref */}
            <div
              ref={hand1Ref}
              className="absolute pointer-events-none animate-hand"
              style={{ left: "-8%", top: "25%", width: 90, willChange: "transform" }}
            >
              <HandSVG />
            </div>

            {/* Shadow hand - right — parallax via ref */}
            <div
              ref={hand2Ref}
              className="absolute pointer-events-none animate-hand-rev"
              style={{ right: "-4%", top: "20%", width: 80, willChange: "transform" }}
            >
              <HandSVG flip />
            </div>

            {/* Shadow hand - bottom left */}
            <div
              className="absolute pointer-events-none animate-hand"
              style={{ left: "5%", bottom: "0%", width: 70, opacity: 0.5 }}
            >
              <HandSVG />
            </div>

            {/* Gold ambient glow behind card */}
            <div
              className="absolute"
              style={{
                width: 320, height: 480,
                top: "50%", left: "50%",
                transform: "translate(-50%, -50%)",
                background: "radial-gradient(ellipse, rgba(212,175,55,0.1) 0%, transparent 70%)",
                filter: "blur(30px)",
                pointerEvents: "none",
              }}
            />

            {/* Floating card */}
            <div className="animate-float relative z-10">
              <RoyalCard />
            </div>

            {/* Gold particles around card — fixed positions */}
            {CARD_PARTICLES.map((p, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full pointer-events-none"
                style={{
                  width: p.w, height: p.h,
                  left: p.left, top: p.top,
                  background: "#D4AF37",
                  boxShadow: "0 0 6px rgba(212,175,55,0.8)",
                }}
                animate={{ y: [0, -25, 0], opacity: [0, 1, 0], scale: [0.5, 1.3, 0.5] }}
                transition={{ duration: p.dur, repeat: Infinity, delay: p.delay, ease: "easeInOut" }}
              />
            ))}

          </motion.div>

        </div>
      </div>
    </section>
  );
}
