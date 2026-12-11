import { motion } from "framer-motion";
import { CONTACT } from "../data/content";
import { FaWhatsapp, FaInstagram, FaMapMarkerAlt, FaEnvelope } from "react-icons/fa";

export default function Contact() {
  const waLink = `https://wa.me/${CONTACT.whatsapp.replace(/[^0-9]/g, "")}?text=Hola%20Aar%C3%B3n,%20vi%20tu%20sitio%20web%20y%20quiero%20cotizar%20un%20proyecto`;

  return (
    <section id="contacto" className="py-24 px-6 relative">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass-strong rounded-3xl p-8 md:p-12 relative overflow-hidden"
        >
          {/* Glow decorativo */}
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-ocean-300/20 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-ocean-500/20 rounded-full blur-3xl"></div>

          <div className="relative z-10 text-center space-y-6">
            <span className="inline-block glass rounded-full px-4 py-1 text-sm text-ocean-300">
              Hablemos
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-bold">
              <span className="text-ocean-50">¿Tienes un </span>
              <span className="text-gradient">proyecto?</span>
            </h2>
            <p className="text-ocean-100/70 max-w-xl mx-auto">
              Cuéntame tu idea y te ayudaré a convertirla en una realidad digital. 
              Respuesta en menos de 24 horas.
            </p>

            <div className="grid md:grid-cols-3 gap-4 pt-6">
              <motion.a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className="glass rounded-2xl p-6 flex flex-col items-center gap-3 
                  hover:border-ocean-300/60 transition-all"
              >
                <div className="w-14 h-14 rounded-2xl bg-green-500/20 flex items-center justify-center">
                  <FaWhatsapp size={28} className="text-green-400" />
                </div>
                <div className="text-sm font-semibold text-ocean-50">WhatsApp</div>
                <div className="text-xs text-ocean-100/60">{CONTACT.whatsappDisplay}</div>
              </motion.a>

              <motion.a
                href={CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className="glass rounded-2xl p-6 flex flex-col items-center gap-3 
                  hover:border-ocean-300/60 transition-all"
              >
                <div className="w-14 h-14 rounded-2xl bg-pink-500/20 flex items-center justify-center">
                  <FaInstagram size={28} className="text-pink-400" />
                </div>
                <div className="text-sm font-semibold text-ocean-50">Instagram</div>
                <div className="text-xs text-ocean-100/60">@{CONTACT.instagram}</div>
              </motion.a>

              <motion.a
                href={`mailto:${CONTACT.email}`}
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className="glass rounded-2xl p-6 flex flex-col items-center gap-3 
                  hover:border-ocean-300/60 transition-all"
              >
                <div className="w-14 h-14 rounded-2xl bg-ocean-300/20 flex items-center justify-center">
                  <FaEnvelope size={28} className="text-ocean-300" />
                </div>
                <div className="text-sm font-semibold text-ocean-50">Email</div>
                <div className="text-xs text-ocean-100/60">{CONTACT.email}</div>
              </motion.a>
            </div>

            <div className="flex items-center justify-center gap-2 text-ocean-100/60 text-sm pt-4">
              <FaMapMarkerAlt className="text-ocean-300" />
              {CONTACT.location}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}