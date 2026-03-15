import { motion } from "framer-motion";
import { FaEnvelope, FaPhone, FaLinkedin } from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative py-28 bg-slate-900 px-6 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute w-[400px] h-[400px] bg-purple-600/20 blur-[120px] rounded-full top-[-100px] right-[-100px]" />

      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-3xl md:text-4xl font-bold text-center mb-6 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent"
      >
        Let’s Work Together
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        viewport={{ once: true }}
        className="text-center text-gray-400 max-w-2xl mx-auto mb-16"
      >
        Ready to scale your campaigns, increase conversions, and boost ROI?
        Let’s build performance-driven marketing strategies together.
      </motion.p>

      {/* Contact Cards */}
      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {[
          {
            icon: <FaEnvelope />,
            title: "Email",
            value: "shajerzaidi6@gmail.com",
            link: "mailto:shajerzaidi6@gmail.com",
          },
          {
            icon: <FaPhone />,
            title: "Phone",
            value: "+91 7860704583",
            link: "tel:+917860704583",
          },
          {
            icon: <FaLinkedin />,
            title: "LinkedIn",
            value: "linkedin.com/in/shajer-zaidi",
            link: "https://linkedin.com/in/shajer-zaidi",
          },
        ].map((item, i) => (
          <motion.a
            key={i}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
            className="bg-slate-800/50 backdrop-blur-md p-8 rounded-2xl border border-purple-500/20 shadow-xl hover:shadow-purple-500/30 transition-all duration-300 text-center"
          >
            <div className="text-3xl text-purple-400 mb-4 flex justify-center">
              {item.icon}
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">
              {item.title}
            </h3>
            <p className="text-gray-400 text-sm break-words">
              {item.value}
            </p>
          </motion.a>
        ))}
      </div>

      {/* Bottom CTA Button */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        viewport={{ once: true }}
        className="text-center mt-16"
      >
        <a
          href="mailto:shajerzaidi6@gmail.com"
          className="px-10 py-4 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full font-semibold shadow-xl hover:scale-110 transition"
        >
          Start a Project
        </a>
      </motion.div>
    </section>
  );
}
