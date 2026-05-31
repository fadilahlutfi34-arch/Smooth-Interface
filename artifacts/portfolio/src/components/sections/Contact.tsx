import { motion } from "framer-motion";
import { SiWhatsapp, SiTiktok, SiInstagram } from "react-icons/si";

const socials = [
  { icon: SiWhatsapp, href: "https://wa.me/6281234567890?text=Hi%20Arka%2C%20I'm%20interested%20in%20working%20with%20you!", label: "WhatsApp", color: "#25D366" },
  { icon: SiTiktok,    href: "#", label: "TikTok",    color: "#ffffff" },
  { icon: SiInstagram, href: "#", label: "Instagram", color: "#E1306C" },
];

export default function Contact() {
  const waUrl = "https://wa.me/6281234567890?text=Hi%20Arka%2C%20I'm%20interested%20in%20working%20with%20you!";

  return (
    <>
      <section id="contact" className="py-28 relative overflow-hidden">
        {/* Animated radial sweep */}
        <motion.div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(ellipse, rgba(124,58,237,0.12) 0%, rgba(6,182,212,0.06) 50%, transparent 70%)" }}
          animate={{ scale: [1, 1.1, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-center"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
              Let's Connect
            </h2>
            <p className="text-[#94A3B8] text-sm mb-14 max-w-sm mx-auto">
              Open for freelance projects, collaboration, or just a friendly chat.
            </p>

            {/* Social icons */}
            <div className="flex items-center justify-center gap-6 mb-14">
              {socials.map((s, i) => (
                <motion.a
                  key={i}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  initial={{ opacity: 0, y: 20, scale: 0.8 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * i, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ scale: 1.12, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-14 h-14 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center justify-center relative group"
                  onMouseEnter={(e) => { e.currentTarget.style.boxShadow = `0 0 20px ${s.color}50`; e.currentTarget.style.borderColor = `${s.color}40`; }}
                  onMouseLeave={(e) => { e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; }}
                  data-testid={`link-social-${s.label.toLowerCase()}`}
                >
                  {/* Ping ring */}
                  <motion.div
                    className="absolute inset-0 rounded-full border"
                    style={{ borderColor: `${s.color}30` }}
                    animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }}
                  />
                  <s.icon size={22} style={{ color: s.color }} />
                </motion.a>
              ))}
            </div>

            {/* Hire Me CTA with pulsing rings */}
            <div className="relative inline-block">
              {/* Pulsing rings behind button */}
              {[1, 2].map((ring) => (
                <motion.div
                  key={ring}
                  className="absolute inset-0 rounded-full"
                  style={{ background: "linear-gradient(90deg, rgba(124,58,237,0.3), rgba(6,182,212,0.3))" }}
                  animate={{ scale: [1, 1.3 + ring * 0.15], opacity: [0.4, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: ring * 0.4, ease: "easeOut" }}
                />
              ))}

              <motion.a
                href={waUrl}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(124,58,237,0.5)" }}
                whileTap={{ scale: 0.97 }}
                className="relative inline-flex items-center gap-2.5 px-10 py-4 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#06B6D4] text-white font-semibold text-base"
                data-testid="link-hire-me-whatsapp"
              >
                Hire Me via WhatsApp
                <motion.svg
                  width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <line x1="5" y1="12" x2="19" y2="12"/>
                  <polyline points="12,5 19,12 12,19"/>
                </motion.svg>
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="border-t border-white/[0.06] py-6"
      >
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-[#475569]">
          <motion.span
            className="font-mono font-bold tracking-widest uppercase"
            animate={{ color: ["rgba(255,255,255,0.25)", "rgba(255,255,255,0.5)", "rgba(255,255,255,0.25)"] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            Arka.dev
          </motion.span>
          <span>© 2025 Digital Craftsmanship. Built with Logic & Artistry.</span>
          <div className="flex gap-5">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </motion.footer>
    </>
  );
}
