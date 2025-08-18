import React from "react";
import { motion } from "framer-motion";

const logos = [
  "/dash.jpg",
  "/dash.jpg",
  "/dash.jpg",
  "/dash.jpg",
  "/dash.jpg",
  "/dash.jpg",
  "/dash.jpg",
  "/dash.jpg",
  "/dash.jpg",
  "/dash.jpg",
  "/dash.jpg",
];

const TrustedLogos = () => {
  return (
    <section className="bg-gradient-to-b from-background to-surface py-16 relative">
      <div className="text-center mb-10">
        <div className="pointer-events-none absolute top-0 left-0 h-full w-24 sm:w-48 bg-gradient-to-r from-background to-transparent via-black/90 z-10" />
        <div className="pointer-events-none absolute top-0 right-0 h-full w-24 sm:w-48 bg-gradient-to-l from-background to-transparent via-black/90 z-10" />

        <h4 className="text-green-400 text-sm uppercase tracking-wider">
          Trusted By
        </h4>
        <h2 className="text-white text-3xl font-bold mt-2">
          Companies & Creators
        </h2>
      </div>

      <div className="overflow-hidden relative w-full max-w-full mx-auto px-4">
        {/* Gradient Fades Left & Right */}

        {/* Scrolling Logo Row */}
        <motion.div
          className="flex gap-20 whitespace-nowrap items-center"
          animate={{ x: ["0%", "-200%"] }}
          transition={{ repeat: Infinity, duration: 13, ease: "linear" }}
        >
          {[...logos, ...logos, ...logos].map((src, i) => (
            <img
              key={i}
              src={src}
              alt={`Company ${i}`}
              className="h-12 w-auto grayscale hover:grayscale-0 transition duration-300"
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TrustedLogos;
