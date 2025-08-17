import React from "react";
import { motion } from "framer-motion";
import {
  FaMagic,
  FaCode,
  FaEye,
  FaDatabase,
  FaCogs,
  FaShareAlt,
} from "react-icons/fa";

const features = [
  {
    title: "Drag & Drop Builder",
    description:
      "Effortlessly place and organize elements with our intuitive builder.",
    icon: <FaMagic className="text-primary text-3xl" />,
  },
  {
    title: "No Code Required",
    description:
      "Build stunning portfolios without writing a single line of code.",
    icon: <FaCode className="text-primary text-3xl" />,
  },
  {
    title: "Live Preview",
    description: "See changes in real-time as you build your portfolio.",
    icon: <FaEye className="text-primary text-3xl" />,
  },
  {
    title: "Data-Driven Templates",
    description:
      "Start fast with pre-built templates for developers and designers.",
    icon: <FaDatabase className="text-primary text-3xl" />,
  },
  {
    title: "Customizable Components",
    description: "Tweak every component to match your personal brand.",
    icon: <FaCogs className="text-primary text-3xl" />,
  },
  {
    title: "Instant Publishing",
    description:
      "Deploy your portfolio with a click and share it with the world.",
    icon: <FaShareAlt className="text-primary text-3xl" />,
  },
];

const Features = () => {
  return (
    <section className="bg-gradient-to-b from-surface via-surface to-background py-20 px-4 text-white">
      <div className="max-w-6xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl font-bold mb-4"
        >
          Why Choose <span className="text-green-400">Devfolio?</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          viewport={{ once: true }}
          className="text-gray-400 max-w-2xl mx-auto mb-12"
        >
          Powerful features crafted for developers to showcase skills, projects,
          and creativity.
        </motion.p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="bg-surface rounded-xl p-6 shadow-lg border border-border hover:shadow-xl transition"
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 80 }}
              transition={{ duration: 0.8, delay: index * 0.5 }}
              viewport={{ once: true }}
            >
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-400 text-sm">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
