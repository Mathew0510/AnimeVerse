import { motion } from "framer-motion";

function FuturisticSection({ title, subtitle, children }) {
  return (
    <motion.section
      className="max-w-7xl mx-auto px-5 py-14"
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7 }}
    >
      <div className="flex items-end justify-between gap-4 mb-8">
        <div>
          <h2 className="text-3xl md:text-4xl font-extrabold neon-text">
            {title}
          </h2>
          <p className="text-gray-400 mt-2">{subtitle}</p>
        </div>
      </div>

      {children}
    </motion.section>
  );
}

export default FuturisticSection;