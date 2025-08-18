import React from "react";
import templates from "./data";
import TemplateCard from "../components/ui/TemplateCard";

const TemplatesPage = () => {
  return (
    <section className="min-h-screen bg-background text-white py-10 px-6">
      <h2 className="text-3xl font-bold text-center mb-8">Choose a Template</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {templates.map((template) => (
          <TemplateCard key={template.id} {...template} />
        ))}
      </div>
    </section>
  );
};

export default TemplatesPage;
