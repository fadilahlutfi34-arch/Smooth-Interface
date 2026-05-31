import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { SiGithub, SiInstagram } from "react-icons/si";

const roles = ["Graphic Designer", "Frontend Developer", "UI/UX Designer"];

function useTyping() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [blink, setBlink] = useState(true);

  useEffect(() => {
    const role = roles[roleIdx];
    const speed = deleting ? 40 : 80;
    const timer = setTimeout(() => {
      if (!deleting && displayed === role) {
        setTimeout(() => setDeleting(true), 1800);
        return;
      }
      if (deleting && displayed === "") {
        setDeleting(false);
        setRoleIdx((i) => (i + 1) % roles.length);
        return;
      }
      setDisplayed(deleting
        ? role.slice(0, displayed.length - 1)
        : role.slice(0, displayed.length + 1)
      );
    }, speed);
    return () => clearTimeout(timer);
  }, [displayed, deleting, roleIdx]);

  useEffect(() => {
    const id = setInterval(() => setBlink(b => !b), 530);
    return () => clearInterval(id);
  }, []);

  return { displayed, blink };
}

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.13, delayChildren: 0.2 } },
};
const wordReveal = {
  hidden: { opacity: 0, y: 40, clipPath: "inset(0 0 100% 0)" },
  visible: { opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)", transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Hero() {
  const { displayed, blink } = useTyping();

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 w-full pt-24 pb-16 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-6 items-center">

          {/* Left — Text */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-6"
          >
            {/* Badge */}
            <motion.div variants={fadeUp}>
              <motion.span
                className="inline-flex items-center gap-2 text-xs font-mono text-[#94A3B8] border border-white/10 rounded-full px-3 py-1.5 bg-white/[0.03]"
                animate={{ boxShadow: ["0 0 0px rgba(6,182,212,0)", "0 0 12px rgba(6,182,212,0.2)", "0 0 0px rgba(6,182,212,0)"] }}
                transition={{ duration: 2.5, repeat: Infinity }}
              >
                <motion.span
                  className="w-1.5 h-1.5 rounded-full bg-emerald-400"
                  animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
                Available for Hire ✦
              </motion.span>
            </motion.div>

            {/* Headline — word-by-word reveal */}
            <div className="overflow-hidden">
              <motion.h1
                className="text-5xl md:text-6xl lg:text-7xl font-heading font-extrabold text-white leading-[1.05] tracking-tight"
                variants={container}
                initial="hidden"
                animate="visible"
              >
                {["Bridging", "the gap", "between"].map((word, i) => (
                  <motion.span key={i} variants={wordReveal} className="block">{word}</motion.span>
                ))}
                <motion.span
                  variants={wordReveal}
                  className="block text-transparent bg-clip-text"
                  style={{ backgroundImage: "linear-gradient(135deg, #7C3AED 0%, #06B6D4 100%)" }}
                  animate={{
                    backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                  }}
                  transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                >
                  Logic & Artistry.
                </motion.span>
              </motion.h1>
            </div>

            {/* Subtitle with typing role */}
            <motion.p variants={fadeUp} className="text-sm text-[#94A3B8] font-sans leading-relaxed max-w-md">
              <span className="text-white font-medium font-mono">
                {displayed}
                <span
                  className="inline-block w-[2px] h-[1em] align-middle ml-[1px] rounded-sm bg-[#06B6D4]"
                  style={{ opacity: blink ? 1 : 0, transition: "opacity 0.1s" }}
                />
              </span>
              {" "}| crafting high-end digital experiences.
              I turn complex problems into elegant, performant, and visually striking interfaces.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={fadeUp} className="flex items-center gap-3 pt-2">
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.04, boxShadow: "0 0 20px rgba(124,58,237,0.5)" }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#7C3AED] to-[#06B6D4] text-white px-6 py-2.5 text-sm font-semibold"
                data-testid="link-view-work"
              >
                View Work
              </motion.a>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.04, borderColor: "rgba(255,255,255,0.3)", backgroundColor: "rgba(255,255,255,0.06)" }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center rounded-full border border-white/15 text-white px-6 py-2.5 text-sm font-semibold transition-colors"
                data-testid="link-contact-me"
              >
                Contact Me
              </motion.a>
            </motion.div>

            {/* Social links */}
            <motion.div variants={fadeUp} className="flex items-center gap-4 pt-2">
              {[
                { icon: SiGithub, href: "#", testId: "link-github" },
                { icon: SiInstagram, href: "#", testId: "link-instagram" },
              ].map(({ icon: Icon, href, testId }, i) => (
                <motion.a
                  key={i}
                  href={href}
                  data-testid={testId}
                  whileHover={{ scale: 1.2, color: "#ffffff", y: -2 }}
                  className="text-[#475569] transition-colors"
                >
                  <Icon size={20} />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — 3D Orb */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center lg:justify-end relative z-10"
          >
            <div className="relative w-72 h-72 md:w-[380px] md:h-[380px]">
              {/* Outer animated halo rings */}
              {[1.25, 1.15, 1.07].map((scale, i) => (
                <motion.div
                  key={i}
                  className="absolute inset-0 rounded-full border border-white/[0.04]"
                  style={{ transform: `scale(${scale})` }}
                  animate={{ opacity: [0.3, 0.6, 0.3], scale: [scale, scale + 0.03, scale] }}
                  transition={{ duration: 3 + i, repeat: Infinity, delay: i * 0.7, ease: "easeInOut" }}
                />
              ))}

              {/* Outer pulse glow */}
              <motion.div
                className="absolute inset-[-15%] rounded-full"
                style={{ background: "radial-gradient(circle, rgba(6,182,212,0.12) 0%, rgba(124,58,237,0.08) 50%, transparent 70%)" }}
                animate={{ scale: [1, 1.08, 1], opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />

              {/* Orb body — floats */}
              <motion.div
                className="absolute inset-0 rounded-full overflow-hidden"
                animate={{ y: [0, -18, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              >
                {/* Base dark sphere */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#1a1a2e] via-[#0d0d1a] to-[#0A0A0F]" />

                {/* Rotating cyan sweep */}
                <motion.div
                  className="absolute inset-0 rounded-full"
                  style={{ background: "conic-gradient(from 0deg, transparent 0%, rgba(6,182,212,0.3) 25%, transparent 50%)" }}
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                />
                {/* Rotating purple sweep (counter) */}
                <motion.div
                  className="absolute inset-0 rounded-full"
                  style={{ background: "conic-gradient(from 180deg, transparent 0%, rgba(124,58,237,0.25) 25%, transparent 50%)" }}
                  animate={{ rotate: [0, -360] }}
                  transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                />

                {/* Highlight blobs */}
                <div className="absolute top-[8%] left-[12%] w-[55%] h-[45%] rounded-full bg-[#06B6D4]/25 blur-2xl" />
                <div className="absolute bottom-[10%] right-[8%] w-[50%] h-[40%] rounded-full bg-[#7C3AED]/30 blur-2xl" />
                <motion.div
                  className="absolute top-[25%] right-[18%] w-[30%] h-[30%] rounded-full bg-[#EC4899]/20 blur-xl"
                  animate={{ opacity: [0.5, 1, 0.5], scale: [1, 1.2, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                />

                {/* Gloss sheen */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-b from-white/[0.07] via-transparent to-transparent" />
                {/* Inner glass rim */}
                <div className="absolute inset-[12%] rounded-full border border-white/[0.06]" />
                {/* Surface rim */}
                <div className="absolute inset-0 rounded-full border border-white/[0.06]" />
              </motion.div>

              {/* Rotating outer gradient ring */}
              <motion.div
                className="absolute inset-[-5px] rounded-full"
                style={{
                  background: "conic-gradient(from 0deg, transparent 0%, #7C3AED 30%, transparent 50%, #06B6D4 80%, transparent 100%)",
                  filter: "blur(3px)",
                  opacity: 0.5,
                }}
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
