import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import profile from "../assets/profile.png"; // use cutout PNG if possible

export default function Hero() {
  const titles = [
    "Meta Ads Expert",
    "Google Ads Strategist",
    "Lead Generation Specialist",
    "Performance Marketing Pro",
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % titles.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center bg-slate-950 px-6 overflow-hidden">

      {/* Subtle Background Glow */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute w-[600px] h-[600px] bg-purple-600/20 blur-[140px] -top-40 -left-40 rounded-full"></div>
        <div className="absolute w-[500px] h-[500px] bg-blue-600/20 blur-[140px] -bottom-40 -right-40 rounded-full"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        {/* LEFT SIDE - TEXT */}
        <div className="text-center md:text-left">

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent"
          >
            SHAJER ZAIDI
          </motion.h1>

          <motion.h2
            key={current}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mt-6 text-2xl md:text-3xl font-semibold text-gray-300"
          >
            {titles[current]}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-6 text-gray-400 max-w-xl leading-relaxed"
          >
            Data-driven digital marketing specialist focused on maximizing ROI,
            optimizing CPC, improving CTR, and scaling high-converting campaigns.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-10 flex gap-6 justify-center md:justify-start flex-wrap"
          >
            <a
              href="#contact"
              className="px-8 py-3 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full font-semibold shadow-lg hover:shadow-purple-500/40 hover:scale-105 transition-all duration-300"
            >
              Hire Me
            </a>

            <a
              href="#experience"
              className="px-8 py-3 border border-purple-500/40 text-gray-300 rounded-full hover:bg-purple-500/10 hover:border-purple-400 transition-all duration-300"
            >
              View Experience
            </a>
          </motion.div>
        </div>

        {/* RIGHT SIDE - IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >
          <div className="relative">

            {/* Soft Glow Behind Image */}
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-blue-500/20 blur-[120px] rounded-full"></div>

            <motion.img
              whileHover={{ scale: 1.03 }}
              src={profile}
              alt="Shajer Zaidi"
              className="relative w-80 md:w-96 object-contain drop-shadow-2xl"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
