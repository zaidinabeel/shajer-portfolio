import { motion } from "framer-motion";
import MobileCarousel from "./MobileCarousel";

const experiences = [
  {
    role: "Social Media Executive",
    company: "Zaari IT Solutions",
    period: "Nov 2024 – Present",
    points: [
      "+28% Instagram engagement growth",
      "Reduced CPL via optimized Meta Ads targeting",
      "+22% CTR improvement through creative testing",
      "15–20% CPC efficiency improvement",
      "Weekly KPI dashboards & competitor reporting",
    ],
  },
  {
    role: "Google Ads Executive",
    company: "Click Retina",
    period: "Aug 2023 – Nov 2024",
    points: [
      "+30% Search CTR increase",
      "-18% CPC reduction across accounts",
      "+35% lead volume growth",
      "Managed remarketing conversion funnels",
      "Delivered performance analytics reports",
    ],
  },
];

export default function Experience() {
  const renderCard = (exp, index) => (
    <div className="bg-slate-800/60 backdrop-blur-md p-8 rounded-2xl border border-purple-500/20 shadow-lg w-full">
      <h3 className="text-xl font-bold text-purple-400">
        {exp.role}
      </h3>

      <p className="text-gray-300 font-semibold mt-1">
        {exp.company}
      </p>

      <p className="text-gray-400 text-sm mb-4">
        {exp.period}
      </p>

      <ul className="space-y-2 text-gray-300">
        {exp.points.map((point, i) => (
          <li key={i}>• {point}</li>
        ))}
      </ul>
    </div>
  );

  return (
    <section
      id="experience"
      className="py-24 bg-slate-950 px-6"
    >
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-3xl md:text-4xl font-bold text-center mb-20 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent"
      >
        Professional Experience
      </motion.h2>

      {/* DESKTOP TIMELINE */}
      <div className="hidden md:block relative max-w-6xl mx-auto">

        {/* Center Line */}
        <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-purple-500 to-blue-500 h-full rounded-full"></div>

        <div className="space-y-20">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className={`relative w-1/2 ${
                index % 2 === 0
                  ? "pr-12"
                  : "pl-12 ml-auto"
              }`}
            >
              {/* Dot */}
              <div className="absolute top-6 left-1/2 transform -translate-x-1/2 w-6 h-6 bg-purple-500 rounded-full border-4 border-slate-950 shadow-lg"></div>

              {renderCard(exp, index)}
            </motion.div>
          ))}
        </div>
      </div>

      {/* MOBILE CAROUSEL */}
      <div className="md:hidden w-full max-w-sm mx-auto overflow-hidden px-2">
        <MobileCarousel effectType="fade">
          {experiences.map((exp, index) =>
            renderCard(exp, index)
          )}
        </MobileCarousel>
      </div>
    </section>
  );
}
