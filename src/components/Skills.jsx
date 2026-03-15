import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import MobileCarousel from "./MobileCarousel";

import "swiper/css";
import "swiper/css/pagination";

const skillCategories = [
  {
    title: "Paid Advertising",
    skills: ["Meta Ads", "Google Ads", "Remarketing", "A/B Testing"],
  },
  {
    title: "Social Media Management",
    skills: ["Content Strategy", "Engagement Growth", "Community Mgmt"],
  },
  {
    title: "Analytics & Optimization",
    skills: ["Google Analytics", "CTR Optimization", "CPC Optimization"],
  },
  {
    title: "Creative Tools",
    skills: ["Canva", "CapCut", "Filmora", "Copywriting"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-slate-900 px-6">
      
      <h2 className="text-3xl font-bold text-center mb-16 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
        Core Expertise
      </h2>

      {/* DESKTOP GRID */}
      <div className="hidden md:grid grid-cols-2 gap-10 max-w-6xl mx-auto">
        {skillCategories.map((category, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            className="bg-slate-800/50 backdrop-blur-md p-8 rounded-2xl border border-purple-500/20 shadow-xl"
          >
            <h3 className="text-xl font-bold text-purple-400 mb-6">
              {category.title}
            </h3>

            <ul className="space-y-2 text-gray-300">
              {category.skills.map((skill, i) => (
                <li key={i}>• {skill}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

{/* MOBILE CAROUSEL */}
<div className="md:hidden max-w-md mx-auto">
  <MobileCarousel effectType="coverflow">
    {skillCategories.map((category, index) => (
      <div className="bg-slate-800/60 backdrop-blur-md p-8 rounded-2xl border border-purple-500/20 shadow-2xl">
        <h3 className="text-xl font-bold text-purple-400 mb-6 text-center">
          {category.title}
        </h3>

        <ul className="space-y-2 text-gray-300 text-center">
          {category.skills.map((skill, i) => (
            <li key={i}>• {skill}</li>
          ))}
        </ul>
      </div>
    ))}
  </MobileCarousel>
</div>


    </section>
  );
}
