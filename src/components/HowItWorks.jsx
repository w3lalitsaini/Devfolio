import React from "react";
import { motion } from "framer-motion";
import {
  FaMousePointer,
  FaCogs,
  FaRocket,
  FaSearch,
  FaPalette,
  FaShareAlt,
} from "react-icons/fa";

const steps = [
  {
    title: "Explore Designs",
    description:
      "Discover hand-crafted templates tailored for developers, designers, and creatives.",
    icon: <FaSearch />,
  },
  {
    title: "Select a Template",
    description:
      "Choose from a variety of modern, responsive portfolio templates to kickstart your profile.",
    icon: <FaMousePointer />,
  },
  {
    title: "Customize Easily",
    description:
      "Use drag-and-drop tools to personalize layouts, fonts, and content in real-time.",
    icon: <FaCogs />,
  },
  {
    title: "Style It Your Way",
    description:
      "Adjust colors, themes, animations, and more to match your unique brand identity.",
    icon: <FaPalette />,
  },
  {
    title: "Launch Instantly",
    description:
      "Publish your portfolio with a single click and receive a live URL instantly.",
    icon: <FaRocket />,
  },
  {
    title: "Share & Update",
    description:
      "Easily share your link across social platforms and update your portfolio anytime.",
    icon: <FaShareAlt />,
  },
];

const HowItWorksTimeline = () => {
  return (
    <section className="bg-gradient-to-b from-background to-surface py-20 px-4 text-white">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="text-4xl font-bold text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          How <span className="text-green-400">It Works</span>
        </motion.h2>

        <div className="relative">
          {/* Center Vertical Line */}
          <div className="absolute sm:left-1/2 top-0 h-full w-1 bg-green-500 transform -translate-x-1/2" />

          {/* Timeline Items */}
          {steps.map((step, index) => {
            const isLeft = index % 2 === 0;

            return (
              <motion.div
                key={index}
                className={`mb-16 flex flex-col sm:flex-row sm:items-center ${
                  isLeft ? "sm:flex-row-reverse" : ""
                }`}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="sm:w-1/2 px-6 text-left">
                  <div className="flex items-center gap-3 justify-start mb-3">
                    <div className="bg-green-700 text-white w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold z-10">
                      {index + 1}
                    </div>
                    <div className="bg-gray-800 w-10 h-10 flex items-center justify-center rounded-full text-green-400 text-2xl">
                      {step.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold">{step.title}</h3>
                  <p className="text-gray-400 mt-3 pl-5 max-w-md mx-auto sm:mx-0">
                    {step.description}
                  </p>
                </div>
                {/* Spacer to align with center line */}
                <div className="hidden sm:block sm:w-1/2" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksTimeline;
