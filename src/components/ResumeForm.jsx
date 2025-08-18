import React from "react";

const ResumeForm = ({ resumeData, setResumeData }) => {
  const handleChange = (section, field, value, index = null) => {
    setResumeData((prev) => {
      if (index !== null) {
        const updated = [...prev[section]];
        updated[index][field] = value;
        return { ...prev, [section]: updated };
      } else if (
        typeof prev[section] === "object" &&
        !Array.isArray(prev[section])
      ) {
        return {
          ...prev,
          [section]: {
            ...prev[section],
            [field]: value,
          },
        };
      } else {
        const updated = [...prev[section]];
        updated[index] = value;
        return { ...prev, [section]: updated };
      }
    });
  };

  const addItem = (section, itemTemplate) => {
    setResumeData((prev) => ({
      ...prev,
      [section]: [...prev[section], itemTemplate],
    }));
  };

  return (
    <div className="space-y-7 p-4 bg-gradient-to-b from-background to-surface rounded text-white">
      {/* Personal Info */}
      <div>
        <h2 className="text-xl font-semibold mb-2">Personal Info</h2>
        <input
          className="input"
          placeholder="Full Name"
          value={resumeData.personalInfo?.name || ""}
          onChange={(e) => handleChange("personalInfo", "name", e.target.value)}
        />
        <input
          className="input"
          placeholder="Title"
          value={resumeData.personalInfo?.title || ""}
          onChange={(e) =>
            handleChange("personalInfo", "title", e.target.value)
          }
        />
        <input
          className="input"
          placeholder="Email"
          value={resumeData.personalInfo?.email || ""}
          onChange={(e) =>
            handleChange("personalInfo", "email", e.target.value)
          }
        />
        <input
          className="input"
          placeholder="Phone"
          value={resumeData.personalInfo?.phone || ""}
          onChange={(e) =>
            handleChange("personalInfo", "phone", e.target.value)
          }
        />
        <input
          className="input"
          placeholder="Portfolio URL"
          value={resumeData.personalInfo?.portfolio || ""}
          onChange={(e) =>
            handleChange("personalInfo", "portfolio", e.target.value)
          }
        />
        <input
          className="input"
          placeholder="LinkedIn"
          value={resumeData.personalInfo?.linkedin || ""}
          onChange={(e) =>
            handleChange("personalInfo", "linkedin", e.target.value)
          }
        />
        <input
          className="input"
          placeholder="GitHub"
          value={resumeData.personalInfo?.github || ""}
          onChange={(e) =>
            handleChange("personalInfo", "github", e.target.value)
          }
        />
      </div>

      {/* Summary */}
      <div>
        <h2 className="text-xl font-semibold mb-2">Summary</h2>
        <textarea
          className="input"
          placeholder="Summary"
          value={resumeData.summary || ""}
          onChange={(e) =>
            setResumeData((prev) => ({ ...prev, summary: e.target.value }))
          }
        />
      </div>

      {/* Experience */}
      <div>
        <h2 className="text-xl font-semibold mb-2">Experience</h2>
        {resumeData.experience?.map((exp, index) => (
          <div key={index} className="mb-2">
            <input
              className="input"
              placeholder="Role"
              value={exp.role}
              onChange={(e) =>
                handleChange("experience", "role", e.target.value, index)
              }
            />
            <input
              className="input"
              placeholder="Company"
              value={exp.company}
              onChange={(e) =>
                handleChange("experience", "company", e.target.value, index)
              }
            />
            <input
              className="input"
              placeholder="Duration"
              value={exp.duration}
              onChange={(e) =>
                handleChange("experience", "duration", e.target.value, index)
              }
            />
            <textarea
              className="input"
              placeholder="Description"
              value={exp.description}
              onChange={(e) =>
                handleChange("experience", "description", e.target.value, index)
              }
            />
          </div>
        ))}
        <button
          onClick={() =>
            addItem("experience", {
              role: "",
              company: "",
              duration: "",
              description: "",
            })
          }
          className="btn"
        >
          Add Experience
        </button>
      </div>

      {/* Education */}
      <div>
        <h2 className="text-xl font-semibold mb-2">Education</h2>
        {resumeData.education?.map((edu, index) => (
          <div key={index} className="mb-2">
            <input
              className="input"
              placeholder="Degree"
              value={edu.degree}
              onChange={(e) =>
                handleChange("education", "degree", e.target.value, index)
              }
            />
            <input
              className="input"
              placeholder="Institute"
              value={edu.institute}
              onChange={(e) =>
                handleChange("education", "institute", e.target.value, index)
              }
            />
            <input
              className="input"
              placeholder="Year"
              value={edu.year}
              onChange={(e) =>
                handleChange("education", "year", e.target.value, index)
              }
            />
          </div>
        ))}
        <button
          onClick={() =>
            addItem("education", { degree: "", institute: "", year: "" })
          }
          className="btn"
        >
          Add Education
        </button>
      </div>

      {/* Skills */}
      <div>
        <h2 className="text-xl font-semibold mb-2">Skills</h2>
        {resumeData.skills?.map((skill, index) => (
          <input
            key={index}
            className="input"
            placeholder="Skill"
            value={skill}
            onChange={(e) => {
              const updated = [...resumeData.skills];
              updated[index] = e.target.value;
              setResumeData((prev) => ({ ...prev, skills: updated }));
            }}
          />
        ))}
        <button onClick={() => addItem("skills", "")} className="btn">
          Add Skill
        </button>
      </div>

      {/* Projects */}
      <div>
        <h2 className="text-xl font-semibold mb-2">Projects</h2>
        {resumeData.projects?.map((proj, index) => (
          <div key={index} className="mb-2">
            <input
              className="input"
              placeholder="Title"
              value={proj.title}
              onChange={(e) =>
                handleChange("projects", "title", e.target.value, index)
              }
            />
            <input
              className="input"
              placeholder="Link"
              value={proj.link}
              onChange={(e) =>
                handleChange("projects", "link", e.target.value, index)
              }
            />
            <input
              className="input"
              placeholder="Description"
              value={proj.description}
              onChange={(e) =>
                handleChange("projects", "description", e.target.value, index)
              }
            />
          </div>
        ))}
        <button
          onClick={() =>
            addItem("projects", { title: "", link: "", description: "" })
          }
          className="btn"
        >
          Add Project
        </button>
      </div>

      {/* Awards */}
      <div>
        <h2 className="text-xl font-semibold mb-2">Certifications / Awards</h2>
        {resumeData.awards?.map((award, index) => (
          <input
            key={index}
            className="input"
            placeholder="Award or Certificate"
            value={award}
            onChange={(e) => {
              const updated = [...resumeData.awards];
              updated[index] = e.target.value;
              setResumeData((prev) => ({ ...prev, awards: updated }));
            }}
          />
        ))}
        <button onClick={() => addItem("awards", "")} className="btn">
          Add Award
        </button>
      </div>

      {/* Languages */}
      <div>
        <h2 className="text-xl font-semibold mb-2">Languages</h2>
        {resumeData.languages?.map((lang, index) => (
          <input
            key={index}
            className="input"
            placeholder="Language"
            value={lang}
            onChange={(e) => {
              const updated = [...resumeData.languages];
              updated[index] = e.target.value;
              setResumeData((prev) => ({ ...prev, languages: updated }));
            }}
          />
        ))}
        <button onClick={() => addItem("languages", "")} className="btn">
          Add Language
        </button>
      </div>
    </div>
  );
};

export default ResumeForm;
