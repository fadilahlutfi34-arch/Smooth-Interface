import { motion } from "framer-motion";
import { SiWhatsapp, SiTiktok, SiInstagram } from "react-icons/si";

const socials = [
  { icon: SiWhatsapp, href: "https://wa.me/6281234567890?text=Hi%20Arka%2C%20I'm%20interested%20in%20working%20with%20you!", label: "WhatsApp", color: "#25D366" },
  { icon: SiTiktok,   href: "#", label: "TikTok",    color: "#ffffff" },
  { icon: SiInstagram,href: "#", label: "Instagram",  color: "#E1306C" },
];

export default function Contact() {
  const waUrl = "https://wa.me/6281234567890?text=Hi%20Arka%2C%20I'm%20interested%20in%20working%20with%20you!";

  return (
    <>
      <section id="contact" className="py-28 relative overflow-hidden">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#7C3AED]/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
              Let's Connect
            </h2>
            <p className="text-[#94A3B8] text-sm mb-14 max-w-sm mx-auto">
              Open for freelance projects, collaboration, or just a friendly chat.
            </p>

            {/* Social icons */}
            <div className="flex items-center justify-center gap-6 mb-12">
              {socials.map((s, i) => (
                <motion.a
                  key={i}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.08 * i }}
                  className="w-14 h-14 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center justify-center hover:-translate-y-1.5 hover:border-white/20 transition-all duration-300"
                  style={{ "--glow-color": s.color } as React.CSSProperties}
                  onMouseEnter={(e) => { e.currentTarget.style.boxShadow = `0 0 18px ${s.color}40`; }}
                  onMouseLeave={(e) => { e.currentTarget.style.boxShadow = "none"; }}
                  data-testid={`link-social-${s.label.toLowerCase()}`}
                >
                  <s.icon size={22} style={{ color: s.color }} />
                </motion.a>
              ))}
            </div>

            {/* CTA Button */}
            <motion.a
              href={waUrl}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="inline-flex items-center gap-2.5 px-10 py-4 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#06B6D4] text-white font-semibold text-base hover:opacity-90 transition-opacity animate-pulse-glow"
              data-testid="link-hire-me-whatsapp"
            >
              Hire Me via WhatsApp
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12,5 19,12 12,19"/>
              </svg>
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.06] py-6">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-[#475569]">
          <span className="font-mono font-bold text-white/40 tracking-widest uppercase">Arka.dev</span>
          <span>© 2025 Digital Craftsmanship. Built with Logic & Artistry.</span>
          <div className="flex gap-5">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </>
  );
}
