import { motion } from "framer-motion";
import BentoCard from "./BentoCard";
import { PROJECTS } from "../data/content";
import { FaExternalLinkAlt, FaCode } from "react-icons/fa";

export default function Projects() {
  return (
    <section id="proyectos" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <span className="inline-block glass rounded-full px-4 py-1 text-sm text-ocean-300 mb-4">
            Portafolio
          </span>
          <h2 className="text-4xl md:text-6xl font-display font-bold">
            <span className="text-ocean-50">Proyectos </span>
            <span className="text-gradient">Destacados</span>
          </h2>
          <p className="text-ocean-100/70 mt-4 max-w-2xl mx-auto">
            Una muestra de mi trabajo como desarrollador. Cada proyecto resuelve un problema real.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {PROJECTS.map((project, i) => (
            <BentoCard
              key={i}
              delay={i * 0.15}
              className={project.featured ? "md:col-span-2" : ""}
            >
              <div className="flex flex-col md:flex-row gap-6 items-start">
                {/* Visual */}
                <div className={`w-full md:w-1/3 h-48 rounded-xl bg-gradient-to-br ${project.gradient} 
                  relative overflow-hidden group`}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <FaCode size={60} className="text-ocean-900/40" />
                  </div>
                  {/* Pattern overlay */}
                  <div className="absolute inset-0 opacity-20" 
                    style={{
                      backgroundImage: "radial-gradient(circle at 2px 2px, rgba(255,255,255,0.4) 1px, transparent 0)",
                      backgroundSize: "20px 20px"
                    }}
                  />
                  {project.badge && (
                    <span className="absolute top-3 right-3 bg-ocean-900/80 text-ocean-100 text-xs 
                      px-3 py-1 rounded-full backdrop-blur">
                      {project.badge}
                    </span>
                  )}
                </div>

                {/* Info */}
                <div className="flex-1 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-ocean-300 font-mono uppercase tracking-wider">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="text-2xl font-display font-bold text-ocean-50">
                    {project.title}
                  </h3>
                  <p className="text-ocean-100/70 text-sm leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span key={t} className="text-xs glass rounded-full px-3 py-1 text-ocean-100">
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Link */}
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-ocean-300 hover:text-ocean-100 
                      transition-colors text-sm font-semibold pt-2"
                  >
                    Visitar proyecto <FaExternalLinkAlt size={12} />
                  </a>
                </div>
              </div>
            </BentoCard>
          ))}
        </div>
      </div>
    </section>
  );
}