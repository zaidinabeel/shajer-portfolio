import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { FaChartLine, FaMousePointer, FaDollarSign, FaUsers } from "react-icons/fa";
import MobileCarousel from "./MobileCarousel";

function Counter({ target, suffix = "" }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
        }
      },
      { threshold: 0.6 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;

    let start = 0;
    const duration = 1200;
    const increment = target / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        start = target;
        clearInterval(timer);
      }
      setCount(Math.floor(start));
    }, 16);

    return () => clearInterval(timer);
  }, [started, target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function Metrics() {
  const metrics = [
    {
      value: 28,
      suffix: "%",
      label: "Engagement Growth",
      icon: <FaUsers />,
    },
    {
      value: 30,
      suffix: "%",
      label: "CTR Improvement",
      icon: <FaMousePointer />,
    },
    {
      value: 18,
      suffix: "%",
      label: "CPC Reduction",
      icon: <FaDollarSign />,
    },
    {
      value: 35,
      suffix: "%",
      label: "Lead Increase",
      icon: <FaChartLine />,
    },
  ];

  const renderCard = (item, i) => (
    <div className="bg-slate-800/60 backdrop-blur-md p-10 rounded-2xl border border-purple-500/20 shadow-xl text-center">
      <div className="text-3xl text-purple-400 mb-4 flex justify-center">
        {item.icon}
      </div>

      <h3 className="text-4xl font-bold text-white">
        <Counter target={item.value} suffix={item.suffix} />
      </h3>

      <p className="mt-3 text-gray-300">{item.label}</p>
    </div>
  );

  return (
    <section className="py-24 bg-slate-900 px-6">

      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-3xl md:text-4xl font-bold text-center mb-16 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent"
      >
        Performance Highlights
      </motion.h2>

      {/* DESKTOP GRID */}
      <div className="hidden md:grid grid-cols-4 gap-8 max-w-6xl mx-auto">
        {metrics.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.15 }}
            viewport={{ once: true }}
          >
            {renderCard(item, i)}
          </motion.div>
        ))}
      </div>

      {/* MOBILE CAROUSEL */}
      <div className="md:hidden max-w-md mx-auto">
        <MobileCarousel effectType="fade">
          {metrics.map((item, i) => renderCard(item, i))}
        </MobileCarousel>
      </div>

    </section>
  );
}
