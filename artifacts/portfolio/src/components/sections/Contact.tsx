import { motion } from "framer-motion";
import { SiWhatsapp, SiTiktok, SiInstagram } from "react-icons/si";

export default function Contact() {
  const whatsappMsg = "Hi Arka, I'm interested in working with you!";
  const whatsappUrl = `https://wa.me/6281234567890?text=${encodeURIComponent(whatsappMsg)}`;

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/20 rounded-full blur-[150px] pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
              Let's Work Together ✦
            </h2>
            <p className="text-lg text-muted-foreground mb-12">
              Open for freelance projects, collaboration, or just a friendly chat about design and code.
            </p>
          </motion.div>

          <div className="grid grid-cols-3 gap-4 md:gap-6 mb-12 max-w-lg mx-auto">
            <motion.a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="glass p-6 rounded-2xl flex flex-col items-center gap-3 hover:-translate-y-2 transition-transform duration-300 hover:shadow-[0_0_20px_rgba(37,211,102,0.3)] hover:border-[#25D366]"
            >
              <SiWhatsapp size={32} className="text-[#25D366]" />
              <span className="text-sm font-medium text-slate-300 hidden md:block">WhatsApp</span>
            </motion.a>
            
            <motion.a
              href="#"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="glass p-6 rounded-2xl flex flex-col items-center gap-3 hover:-translate-y-2 transition-transform duration-300 hover:shadow-[0_0_20px_rgba(255,0,80,0.3)] hover:border-[#ff0050]"
            >
              <SiTiktok size={32} className="text-white" />
              <span className="text-sm font-medium text-slate-300 hidden md:block">TikTok</span>
            </motion.a>

            <motion.a
              href="#"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="glass p-6 rounded-2xl flex flex-col items-center gap-3 hover:-translate-y-2 transition-transform duration-300 hover:shadow-[0_0_20px_rgba(225,48,108,0.3)] hover:border-[#E1306C]"
            >
              <SiInstagram size={32} className="text-[#E1306C]" />
              <span className="text-sm font-medium text-slate-300 hidden md:block">Instagram</span>
            </motion.a>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <a 
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center px-10 py-5 rounded-full bg-gradient-accent text-white font-bold text-xl hover:opacity-90 transition-opacity animate-pulse-glow"
            >
              ✦ Hire Me via WhatsApp
            </a>
          </motion.div>

        </div>
      </div>

      <footer className="mt-24 border-t border-white/10 pt-8 pb-8 text-center text-sm text-muted-foreground">
        <p>© 2025 Arka. Dibuat dengan ♥ & ☕</p>
      </footer>
    </section>
  );
}
