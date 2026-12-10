const blankPortfolio = {
  personalInfo: { name: "", title: "", email: "", phone: "", portfolio: "", linkedin: "", github: "", photo: "" },
  summary: "",
  experience: [],
  education: [],
  skills: [],
  projects: [],
  awards: [],
  languages: [],
};

const templates = Object.fromEntries(["template1", "template2", "template3", "template4"].map(id => [id, structuredClone(blankPortfolio)]));

export default templates;
