import { motion } from "framer-motion";
import { SiWhatsapp, SiTiktok, SiInstagram, SiYoutube, SiGithub } from "react-icons/si";

const WHATSAPP = "https://wa.me/62895626712490?text=Hello%20Falah%2C%20I%20found%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project.";

const socials = [
  { icon: SiInstagram, href: "https://www.instagram.com/byflxsign",   label: "Instagram", color: "#E1306C" },
  { icon: SiTiktok,    href: "https://www.tiktok.com/@falah.designer", label: "TikTok",    color: "#ffffff" },
  { icon: SiYoutube,   href: "https://youtube.com/@rflvisual",         label: "YouTube",   color: "#FF0000" },
  { icon: SiGithub,    href: "#",                                      label: "GitHub",    color: "#ffffff" },
];

export default function Contact() {
  return (
    <>
      <section id="contact" className="py-32 relative overflow-hidden">

        {/* Radial gold glow */}
        <motion.div
          className="absolute bottom-0 left-1/2 pointer-events-none"
          style={{
            width: 700, height: 500,
            transform: "translateX(-50%)",
            background: "radial-gradient(ellipse, rgba(212,175,55,0.08) 0%, rgba(212,175,55,0.02) 40%, transparent 70%)",
            filter: "blur(40px)",
          }}
          animate={{ scale: [1, 1.1, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6"
          >
            <p className="text-xs tracking-[0.3em] uppercase mb-3" style={{ fontFamily: "'Cinzel', serif", color: "#D4AF37" }}>
              Collaboration
            </p>
            <h2
              className="text-4xl md:text-5xl font-bold leading-tight"
              style={{ fontFamily: "'Cinzel', serif", color: "#F5F5F5" }}
            >
              Let's Build Something
              <br />
              <span style={{
                background: "linear-gradient(135deg, #8B6914, #D4AF37, #F3D27A, #D4AF37)",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}>
                Legendary
              </span>
            </h2>
            <div className="mt-5 flex justify-center">
              <svg width="160" height="16" viewBox="0 0 160 16">
                <line x1="0" y1="8" x2="60" y2="8" stroke="#D4AF37" strokeWidth="0.8" opacity="0.4"/>
                <polygon points="80,2 86,8 80,14 74,8" fill="none" stroke="#D4AF37" strokeWidth="0.8" opacity="0.7"/>
                <line x1="100" y1="8" x2="160" y2="8" stroke="#D4AF37" strokeWidth="0.8" opacity="0.4"/>
              </svg>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-sm mb-14 max-w-xs mx-auto leading-relaxed"
            style={{ color: "#A8A8A8" }}
          >
            Have a project in mind? Let's turn your ideas into reality.
          </motion.p>

          {/* Social icons */}
          <div className="flex items-center justify-center gap-6 mb-16">
            {socials.map((s, i) => (
              <motion.a
                key={i}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                initial={{ opacity: 0, y: 20, scale: 0.8 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * i, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ scale: 1.15, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className="relative w-14 h-14 flex items-center justify-center transition-all duration-300"
                style={{
                  background: "rgba(13,13,13,0.8)",
                  border: "1px solid rgba(212,175,55,0.2)",
                  color: "#5a5a5a",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = `${s.color}60`;
                  e.currentTarget.style.boxShadow = `0 0 20px ${s.color}30`;
                  e.currentTarget.style.color = s.color;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(212,175,55,0.2)";
                  e.currentTarget.style.boxShadow = "none";
                  e.currentTarget.style.color = "#5a5a5a";
                }}
              >
                {/* Ping ring */}
                <motion.div
                  className="absolute inset-0"
                  style={{ border: `1px solid rgba(212,175,55,0.3)` }}
                  animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }}
                />
                <s.icon size={20} />
              </motion.a>
            ))}
          </div>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            {/* Hire Me - gold */}
            <div className="relative">
              {[1, 2].map((ring) => (
                <motion.div
                  key={ring}
                  className="absolute inset-0"
                  style={{ background: "rgba(212,175,55,0.15)" }}
                  animate={{ scale: [1, 1.4 + ring * 0.15], opacity: [0.5, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: ring * 0.5, ease: "easeOut" }}
                />
              ))}
              <motion.a
                href={WHATSAPP}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(212,175,55,0.4)" }}
                whileTap={{ scale: 0.97 }}
                className="relative inline-flex items-center gap-3 px-10 py-4 text-xs tracking-[0.15em] uppercase font-semibold transition-all"
                style={{
                  fontFamily: "'Cinzel', serif",
                  background: "linear-gradient(135deg, #8B6914, #D4AF37, #F3D27A, #D4AF37)",
                  color: "#000",
                }}
              >
                <SiWhatsapp size={16} />
                Hire Me
                <motion.svg
                  width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12,5 19,12 12,19"/>
                </motion.svg>
              </motion.a>
            </div>

            {/* Send Message - outline */}
            <motion.a
              href={WHATSAPP}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.45 }}
              whileHover={{ scale: 1.04, borderColor: "rgba(212,175,55,0.6)", backgroundColor: "rgba(212,175,55,0.05)" }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-10 py-4 text-xs tracking-[0.15em] uppercase transition-all"
              style={{
                fontFamily: "'Cinzel', serif",
                color: "#D4AF37",
                border: "1px solid rgba(212,175,55,0.35)",
              }}
            >
              Send Message
            </motion.a>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8" style={{ borderColor: "rgba(212,175,55,0.1)" }}>
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs" style={{ color: "#3a3a3a" }}>
          <span
            className="tracking-[0.25em] uppercase"
            style={{ fontFamily: "'Cinzel', serif", color: "#D4AF37", opacity: 0.6 }}
          >
            FALAH
          </span>
          <span>© 2025 · Not Chasing The Crown. Building It.</span>
          <div className="flex gap-6">
            <a href="#" className="transition-colors hover:text-[#D4AF37]">Privacy</a>
            <a href="#" className="transition-colors hover:text-[#D4AF37]">Terms</a>
          </div>
        </div>
      </footer>
    </>
  );
}
