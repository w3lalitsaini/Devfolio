import React from "react";
import { motion } from "framer-motion";
import {
  FaReact,
  FaNodeJs,
  FaDatabase,
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaGitAlt,
  FaFigma,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiMongodb,
  SiExpress,
  SiNextdotjs,
} from "react-icons/si";

const techStack = [
  { name: "HTML5", icon: <FaHtml5 className="text-orange-500" /> },
  { name: "CSS3", icon: <FaCss3Alt className="text-blue-400" /> },
  { name: "JavaScript", icon: <FaJsSquare className="text-yellow-400" /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss className="text-sky-400" /> },
  { name: "React", icon: <FaReact className="text-cyan-400" /> },
  { name: "Node.js", icon: <FaNodeJs className="text-green-500" /> },
  { name: "Express", icon: <SiExpress className="text-gray-300" /> },
  { name: "MongoDB", icon: <SiMongodb className="text-green-400" /> },
  { name: "Next.js", icon: <SiNextdotjs className="text-white" /> },
  { name: "Git", icon: <FaGitAlt className="text-red-500" /> },
  { name: "Figma", icon: <FaFigma className="text-pink-400" /> },
  { name: "Database", icon: <FaDatabase className="text-purple-400" /> },
];

const TechStack = () => {
  return (
    <section className="bg-gradient-to-b from-surface to-background py-20">
      <div className="text-center mb-10">
        <h4 className="text-green-400 text-sm uppercase tracking-wider">
          Tech Stack
        </h4>
        <h2 className="text-white text-3xl font-bold mt-2">
          Tools I Work With
        </h2>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 px-6">
        {techStack.map((tech, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center bg-slate-900 p-6 rounded-xl shadow-md shadow-black/30 hover:shadow-green-400/20 transition-all"
          >
            <div className="text-4xl mb-3">{tech.icon}</div>
            <p className="text-white text-sm font-medium">{tech.name}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default TechStack;
