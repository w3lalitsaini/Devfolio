import React from "react";
import { useNavigate } from "react-router-dom";
import Button from "./Button"; // Adjust path as needed

const CTASection = () => {
  const navigate = useNavigate();

  return (
    <section className="w-full bg-gradient-to-b from-surface to-background text-white py-16 px-6 flex justify-center">
      <div className="max-w-4xl text-center space-y-6">
        <h2 className="text-3xl md:text-4xl font-bold leading-tight">
          Ready to launch your developer portfolio?
        </h2>
        <p className="text-gray-300 text-lg">
          Build, customize, and deploy your portfolio in minutes with Devfolio —
          no coding needed.
        </p>
        <div className="flex justify-center gap-4 flex-wrap">
          <Button
            className="bg-green-800 hover:bg-green-700 px-6 py-2 rounded-lg"
            onClick={() => navigate("/builder")}
          >
            Start Building
          </Button>
          <Button
            className="bg-transparent border border-emerald-500 hover:bg-emerald-800 px-6 py-2 rounded-lg"
            onClick={() => navigate("/templates")}
          >
            Explore Templates
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
