import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const templates = [
  {
    name: "Grid Showcase",
    image: "/template-img/dark-v1.png",
    path: "/template/minimal",
  },
  {
    name: "Dark Theme",
    image: "/template-img/dark-v2.png",
    path: "/template/dark",
  },
  {
    name: "Minimal Dev",
    image: "/template-img/port-v3.png",
    path: "/template/grid",
  },
  {
    name: "Creative Portfolio",
    image: "/template-img/dark-v4.png",
    path: "/template/creative",
  },
];

const TemplateShowcase = () => {
  const navigate = useNavigate();

  return (
    <section className="bg-gradient-to-b from-surface to-background text-white py-24 px-4">
      <div className="max-w-7xl mx-auto text-center">
        <motion.h2
          className="text-4xl font-bold mb-4"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Explore Our{" "}
          <span className="text-green-400">Portfolio Templates</span>
        </motion.h2>

        <motion.p
          className="text-muted text-base sm:text-lg max-w-2xl mx-auto mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          viewport={{ once: true }}
        >
          Choose from sleek, responsive, and interactive templates designed for
          developers and creators.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {templates.map((template, index) => (
            <motion.div
              key={index}
              className="relative group overflow-hidden rounded-2xl border border-border bg-surface shadow-lg"
              whileHover={{ scale: 1.01 }}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.5 }}
              viewport={{ once: true }}
            >
              <img
                src={template.image}
                alt={template.name}
                className="w-full h-64 object-cover group-hover:opacity-80 transition-opacity duration-300"
              />

              <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300">
                <motion.button
                  whileHover={{ scale: 1.01 }}
                  onClick={() => navigate(template.path)}
                  className="bg-green-700  px-5 py-2 text-sm font-medium rounded-lg text-white hover:bg-green-600 transition shadow-2xl shadow-emerald-400 cursor-pointer"
                >
                  Preview Template
                </motion.button>
              </div>

              <div className="p-4 text-left">
                <h3 className="text-lg font-semibold text-white">
                  {template.name}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TemplateShowcase;
