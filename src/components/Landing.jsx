import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Button from "./ui/Button";

const stats = [
  {
    title: "Interactive Components",
    value: "Drag & Drop, Real-time Editing",
    position: "bottom-[20%] right-[12%] sm:bottom-[15%] sm:right-[5%]",
  },
  {
    title: "Portfolios Created",
    value: "1,024+",
    position: "top-[5%] left-[5%] sm:top-[10%] sm:left-[2%]",
  },
  {
    title: "Live Projects Showcased",
    value: "3,456 Projects",
    position: "bottom-[20%] left-[2%] sm:bottom-[15%] sm:left-[5%]",
  },
  {
    title: "Most Used Tech Stack",
    value: "React, Node.js, Tailwind CSS",
    position: "top-[0%] right-[5%] sm:top-[5%] sm:right-[2%]",
  },
];

const StatCard = ({ title, value, position }) => (
  <motion.div
    whileInView={{ opacity: 1, scale: 1 }}
    initial={{ opacity: 0, scale: 0.5 }}
    transition={{ duration: 0.4 }}
    viewport={{ once: true }}
    whileHover={{ scale: 1.05 }}
    className={`absolute ${position} backdrop-blur-2xl border border-primary text-white px-4 py-3 rounded-xl shadow-lg  max-w-[90%]`}
  >
    <h3 className="text-sm font-semibold">{title}</h3>
    <p className="text-xl font-bold">{value}</p>
  </motion.div>
);

const Landing = () => {
  const navigate = useNavigate();

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 2 }}
      className="w-full bg-border"
    >
      <section className="min-h-screen bg-gradient-to-b from-background to-surface text-white py-10 px-4 relative overflow-hidden">
        <div className="max-w-5xl mx-auto text-center z-10 relative">
          {/* Top Tagline */}
          <motion.h1
            initial={{ opacity: 0.1, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="text-base font-sans pr-2 py-1 rounded-2xl bg-border inline text-white"
          >
            <span className="bg-primary px-2 py-1 rounded-2xl mr-1">
              Devfolio
            </span>
            Your Portfolio, Built Your Way
          </motion.h1>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: -60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="text-4xl sm:text-4xl mt-3 md:text-5xl font-bold text-white"
          >
            Drag. Drop. Launch. <br />
            <span className="text-green-400">
              Showcase Your Developer Journey
            </span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="text-gray-300 mt-4 text-base sm:text-lg max-w-xl mx-auto"
          >
            Build your developer portfolio in real-time with interactive
            components, live stats, and prebuilt templates – all without writing
            a single line of code.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, scale: 0.2 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="flex items-center justify-center gap-4 flex-wrap mt-6 z-10"
          >
            <Button onClick={() => navigate("/create")}>
              Create Portfolio
            </Button>
            <Button
              className="bg-transparent border border-green-400 text-green-300 hover:bg-emerald-800"
              onClick={() => navigate("/templates")}
            >
              Explore Templates
            </Button>
          </motion.div>
        </div>

        {/* Hero Image */}
        <motion.div
          initial={{ scale: 0.2, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: -30 }}
          transition={{ delay: 1, duration: 0.7 }}
          className="relative flex justify-center mt-20 z-0"
        >
          <img
            src="/dash.jpg"
            alt="Portfolio Preview"
            className="w-[400px] md:w-[500px] rounded-2xl shadow-xl"
          />
        </motion.div>

        {/* Floating Stat Cards */}
        <div className="hidden md:block md:absolute top-[60%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-6xl h-[400px] z-0">
          {stats.map((stat, index) => (
            <StatCard
              key={index}
              title={stat.title}
              value={stat.value}
              position={stat.position}
            />
          ))}
        </div>
      </section>
    </motion.section>
  );
};

export default Landing;
