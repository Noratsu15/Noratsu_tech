import { motion } from "framer-motion";
import BentoCard from "./BentoCard";
import { SERVICES } from "../data/content";

export default function Services() {
  return (
    <section id="servicios" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <span className="inline-block glass rounded-full px-4 py-1 text-sm text-ocean-300 mb-4">
            Lo que hago
          </span>
          <h2 className="text-4xl md:text-6xl font-display font-bold">
            <span className="text-ocean-50">Servicios de </span>
            <span className="text-gradient">Desarrollo</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, i) => {
            const Icon = service.icon;
            return (
              <BentoCard key={i} delay={i * 0.1}>
                <div className="space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-ocean-500 to-ocean-300 
                    flex items-center justify-center text-ocean-900 group-hover:animate-glow">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-xl font-display font-bold text-ocean-50">
                    {service.title}
                  </h3>
                  <p className="text-sm text-ocean-100/70 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-1">
                    {service.features.map((f) => (
                      <li key={f} className="text-xs text-ocean-300 flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-ocean-300"></span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </BentoCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}