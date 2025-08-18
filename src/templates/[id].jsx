import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

// Import templates and components
import templates from "../data/templates";
import ResumeForm from "../components/ResumeForm";
import ResumePreview from "../components/ResumePreview";



const TemplateEditPage = () => {
  const { id } = useParams(); // get the template ID from route
  const [resumeData, setResumeData] = useState(null);

  

  useEffect(() => {
    const template = templates[id];

    if (template) {
      setResumeData(template);
    } else {
      // fallback blank template
      setResumeData({
        personalInfo: {},
        summary: "",
        experience: [],
        education: [],
        skills: [],
        projects: [],
        awards: [],
        languages: [],
      });
    }
  }, [id]);

  if (!resumeData) return <p className="text-white p-4">Loading template...</p>;

  return (
    <div className="min-h-screen bg-gray-900 text-white p-4 ">
      <h1 className="text-2xl font-bold mb-4 capitalize">
        Editing Template: {id}
      </h1>

      <div className="flex flex-col md:flex-row gap-1">
        <div className="w-full md:w-[30%] p-1 bg-green-400 scrollbar-hide rounded overflow-y-auto max-h-[85vh]">
          <ResumeForm resumeData={resumeData} setResumeData={setResumeData} />
        </div>

        <div className="max-h-[85vh] overflow-y-auto scrollbar-hide w-full md:w-[70%] text-white p-1 bg-green-400 shadow rounded">
          <ResumePreview resumeData={resumeData} />
        </div>
      </div>
    </div>
  );
};

export default TemplateEditPage;
