import { motion } from "framer-motion";

export default function Resume() {
  return (
    <section className="py-24 bg-slate-900 text-center px-6">
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent"
      >
        Download Resume
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        viewport={{ once: true }}
        className="text-gray-400 mb-8 max-w-xl mx-auto"
      >
        View detailed experience, performance metrics, and campaign expertise.
      </motion.p>

      <motion.a
        href="/resume.pdf"
        download
        whileHover={{ scale: 1.1 }}
        className="px-10 py-4 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full font-semibold shadow-xl transition"
      >
        Download CV
      </motion.a>
    </section>
  );
}
