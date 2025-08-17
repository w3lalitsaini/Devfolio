import React from "react";
import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";

const testimonials = [
  {
    name: "John Doe",
    role: "CEO @ StartupX",
    text: "Lalit’s designs completely transformed our online presence. His attention to detail and understanding of our brand was remarkable.",
    rating: 5,
  },
  {
    name: "Sarah Lee",
    role: "Marketing Head @ Brandify",
    text: "The website turned out better than we imagined. Visually stunning and optimized for conversions!",
    rating: 4,
  },
  {
    name: "Umesh",
    role: "Founder @ UDS",
    text: "Delivered ahead of time and exceeded expectations. Modern, lightweight, and scalable design.",
    rating: 5,
  },
  {
    name: "Priya Sharma",
    role: "CTO @ TechNova",
    text: "Pixel-perfect UI and flawless performance. Smooth backend integrations made the whole experience enjoyable.",
    rating: 5,
  },
  {
    name: "David Miller",
    role: "Co-founder @ GrowthHackers",
    text: "Lalit was a game-changer. Innovative solutions, fast turnaround, and great communication.",
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <div className="bg-gradient-to-b from-background to-surface py-20 relative">
      <div className="text-center mb-10">
        <h4 className="text-green-400 text-sm uppercase tracking-wider">
          Testimonials
        </h4>
        <h2 className="text-white text-3xl font-bold mt-2">
          What Our Clients Say
        </h2>
      </div>

      <div className="overflow-hidden relative w-full max-w-full mx-auto px-4">
        <div className="pointer-events-none absolute top-0 left-0 h-full w-14 sm:w-48 bg-gradient-to-r from-background to-transparent sm:via-black/90 z-10" />

        <div className="pointer-events-none absolute top-0 right-0 h-full w-14 sm:w-48 bg-gradient-to-l from-background to-transparent sm:via-black/90 z-10" />
        {/* Scroll Animation */}
        <motion.div
          className="flex gap-6 whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
        >
          {[...testimonials, ...testimonials].map((t, i) => (
            <div
              key={i}
              className="w-[250px] sm:w-[400px] shrink-0 bg-surface rounded-xl p-2 sm:p-6 text-left transition-all duration-300"
            >
              <p className="text-gray-300 text-lg text-wrap leading-relaxed mb-4">
                {t.text}
              </p>
              <div className="flex items-center gap-3 mb-2">
                {Array.from({ length: t.rating }).map((_, idx) => (
                  <FaStar key={idx} className="text-primary  text-sm" />
                ))}
              </div>
              <div>
                <h4 className="text-white font-semibold text-base">{t.name}</h4>
                <p className="text-gray-400 text-xs">{t.role}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Testimonials;
