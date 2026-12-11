import { motion } from "framer-motion";

export default function BentoCard({ children, className = "", delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ 
        y: -8,
        boxShadow: "0 20px 60px -15px rgba(46, 196, 199, 0.4)"
      }}
      className={`card-bento relative overflow-hidden group ${className}`}
    >
      {/* Hover glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-ocean-300/0 via-ocean-300/10 to-ocean-300/0 
        opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}