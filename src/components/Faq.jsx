import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaChevronDown } from "react-icons/fa";

const faqs = [
  {
    question: "What is Devfolio?",
    answer:
      "Devfolio is a no-code platform that helps developers create stunning, customizable portfolios with ease. Select templates, drag-and-drop components, and launch instantly.",
  },
  {
    question: "Do I need to know how to code?",
    answer:
      "Not at all! Devfolio is designed for everyone. Whether you’re a beginner or a seasoned developer, you can build and launch a professional portfolio without writing a single line of code.",
  },
  {
    question: "Can I use my own domain?",
    answer:
      "Yes! You can connect your custom domain to your Devfolio portfolio in just a few clicks.",
  },
  {
    question: "Is my portfolio mobile-friendly?",
    answer:
      "Absolutely. All Devfolio templates are fully responsive and optimized for mobile, tablet, and desktop devices.",
  },
  {
    question: "Do you offer free hosting?",
    answer:
      "Yes, all Devfolio portfolios are hosted for free with fast, global delivery. Premium users can access advanced deployment options and analytics.",
  },
];


const Faq = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <section className="bg-gradient-to-b from-background to-surface py-20">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-10">
          <h4 className="text-green-400 text-sm uppercase tracking-wider">
            FAQs
          </h4>
          <h2 className="text-white text-3xl font-bold mt-2">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-slate-900 rounded-lg overflow-hidden shadow-md"
            >
              <button
                className="flex justify-between items-center w-full px-6 py-4 text-left text-white font-medium focus:outline-none"
                onClick={() => toggleFAQ(index)}
              >
                <span>{faq.question}</span>
                <FaChevronDown
                  className={`transform transition-transform duration-300 ${
                    activeIndex === index
                      ? "rotate-180 text-green-400"
                      : "rotate-0"
                  }`}
                />
              </button>

              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="px-6 pb-4 text-gray-400 text-sm"
                  >
                    <p>{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Faq;
