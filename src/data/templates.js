const blankPortfolio = {
  personalInfo: { name: '', title: '', email: '', phone: '', portfolio: '', linkedin: '', github: '', photo: '' },
  summary: '',
  experience: [],
  education: [],
  skills: [],
  projects: [],
  awards: [],
  languages: [],
};

const keys = Array.from({ length: 16 }, (_, i) => `template${i + 1}`);
const templates = Object.fromEntries(keys.map((id) => [id, structuredClone(blankPortfolio)]));

export default templates;
