import React from "react";
import { motion } from "framer-motion";
import { FaShieldAlt, FaLock, FaClock, FaDatabase } from "react-icons/fa";

const trustPoints = [
  {
    icon: <FaShieldAlt className="w-8 h-8 text-green-500" />,
    title: "Trusted by Developers",
    description:
      "Devfolio is used by 5,000+ developers worldwide to launch their personal portfolios.",
  },
  {
    icon: <FaLock className="w-8 h-8 text-green-500" />,
    title: "Secure by Design",
    description:
      "Your data is encrypted and never shared. Built with modern security best practices.",
  },
  {
    icon: <FaClock className="w-8 h-8 text-green-500" />,
    title: "99.9% Uptime",
    description:
      "Backed by scalable infrastructure, your portfolio stays online — always.",
  },
  {
    icon: <FaDatabase className="w-8 h-8 text-green-500" />,
    title: "No Data Lock-In",
    description:
      "Easily export your content anytime. You own your data, always.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.2 },
  }),
};

const TrustSection = () => {
  return (
    <section className="bg-gradient-to-b from-surface to-background py-16 px-4 md:px-8">
      <motion.div
        className="max-w-6xl mx-auto text-center space-y-10"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-white"
          variants={fadeUp}
          custom={0}
        >
          Built for Trust and Security
        </motion.h2>
        <motion.p
          className="text-gray-200 max-w-2xl mx-auto"
          variants={fadeUp}
          custom={1}
        >
          We take your privacy and performance seriously. Devfolio is engineered
          to be secure, reliable, and developer-first.
        </motion.p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-left">
          {trustPoints.map((item, i) => (
            <motion.div
              key={i}
              className="flex flex-col items-start gap-3"
              variants={fadeUp}
              custom={i + 4}
            >
              <div className="bg-sky-900 p-3 rounded-lg text-3xl shadow border">
                {item.icon}
              </div>
              <h4 className="text-lg font-semibold text-gray-200">
                {item.title}
              </h4>
              <p className="text-gray-400 text-sm">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default TrustSection;
