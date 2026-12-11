import { motion } from "framer-motion";
import BentoCard from "./BentoCard";
import { SKILLS } from "../data/content";

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <span className="inline-block glass rounded-full px-4 py-1 text-sm text-ocean-300 mb-4">
            Stack Tecnológico
          </span>
          <h2 className="text-4xl md:text-6xl font-display font-bold">
            <span className="text-ocean-50">Mis </span>
            <span className="text-gradient">Skills</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {SKILLS.map((skill, i) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ 
                  y: -8, 
                  scale: 1.05,
                  boxShadow: "0 20px 40px -15px rgba(46, 196, 199, 0.4)"
                }}
                className="glass rounded-2xl p-6 flex flex-col items-center gap-3 text-center"
              >
                <Icon size={40} className="text-ocean-300" />
                <span className="text-sm font-semibold text-ocean-50">{skill.name}</span>
                <div className="w-full h-1.5 bg-ocean-900 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, delay: 0.3 }}
                    className="h-full bg-gradient-to-r from-ocean-500 to-ocean-300"
                  />
                </div>
                <span className="text-xs text-ocean-100/60">{skill.level}%</span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}