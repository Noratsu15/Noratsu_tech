import { motion } from "framer-motion";
import { HERO, STATS } from "../data/content";
import { FaArrowDown } from "react-icons/fa";
import { useEffect, useState } from "react";

export default function Hero() {
  const [displayed, setDisplayed] = useState("");
  const fullText = HERO.role;

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplayed(fullText.slice(0, i));
      i++;
      if (i > fullText.length) {
        clearInterval(interval);
      }
    }, 80);
    return () => clearInterval(interval);
  }, [fullText]);

  return (
    <section id="inicio" className="min-h-screen flex items-center justify-center px-6 py-20 relative overflow-hidden">
      {/* Blobs decorativos */}
      <motion.div
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-20 left-20 w-96 h-96 rounded-full bg-ocean-500/20 blur-3xl"
      />
      <motion.div
        animate={{ 
          scale: [1.2, 1, 1.2],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute bottom-20 right-20 w-[500px] h-[500px] rounded-full bg-ocean-300/15 blur-3xl"
      />

      <div className="max-w-6xl w-full grid md:grid-cols-5 gap-8 items-center relative z-10">
        {/* Texto principal */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="md:col-span-3 space-y-6"
        >
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 text-sm text-ocean-100"
          >
            <span className="w-2 h-2 rounded-full bg-ocean-300 animate-pulse"></span>
            {HERO.subtitle}
          </motion.div>

          <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight">
            <span className="text-ocean-50">Hola, soy </span>
            <span className="text-gradient">{HERO.name}</span>
          </h1>

          <div className="text-2xl md:text-3xl font-mono text-ocean-300 h-10">
            {displayed}
            <span className="animate-pulse">▊</span>
          </div>

          <p className="text-lg text-ocean-100/80 max-w-xl leading-relaxed">
            {HERO.tagline}
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <motion.a
              href="#proyectos"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary inline-flex items-center gap-2"
            >
              {HERO.cta1}
            </motion.a>
            <motion.a
              href="#contacto"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-outline"
            >
              {HERO.cta2}
            </motion.a>
          </div>
        </motion.div>

        {/* Tarjeta visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="md:col-span-2 relative"
        >
          <div className="glass-strong rounded-3xl p-8 animate-float relative">
            {/* Terminal decorativo */}
            <div className="bg-ocean-900 rounded-xl p-4 font-mono text-sm mb-6">
              <div className="flex gap-2 mb-3">
                <span className="w-3 h-3 rounded-full bg-red-500"></span>
                <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
                <span className="w-3 h-3 rounded-full bg-green-500"></span>
              </div>
              <div className="text-ocean-300">
                <span className="text-ocean-500">$</span> npm run build
              </div>
              <div className="text-ocean-100/60">
                ✓ Compiled successfully
              </div>
              <div className="text-ocean-100/60">
                → Deploying to Vercel...
              </div>
              <div className="text-ocean-300">
                🚀 Ready! https://noratsu.vercel.app
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-3">
              {STATS.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  className="glass rounded-xl p-3 text-center"
                >
                  <div className="text-2xl font-bold text-ocean-300">{stat.value}</div>
                  <div className="text-xs text-ocean-100/70">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Glow detrás de la tarjeta */}
          <div className="absolute inset-0 bg-ocean-300/30 blur-3xl rounded-3xl -z-10"></div>
        </motion.div>
      </div>

      {/* Indicador scroll */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-ocean-300"
      >
        <FaArrowDown size={20} />
      </motion.div>
    </section>
  );
}