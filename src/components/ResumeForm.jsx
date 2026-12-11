import { useId, useState } from 'react';
import { uploadFile } from '../lib/api';

const identityFields = [
  ['name', 'Full name'],
  ['title', 'Role or headline'],
  ['location', 'City or region'],
  ['email', 'Email'],
  ['phone', 'Phone'],
  ['portfolio', 'Website'],
  ['linkedin', 'LinkedIn'],
  ['github', 'GitHub'],
];

const sections = [
  { key: 'experience', title: 'Experience', fields: [['role', 'Role'], ['company', 'Company'], ['duration', 'Dates'], ['description', 'What you did', 'textarea']] },
  { key: 'education', title: 'Education', fields: [['degree', 'Degree'], ['institute', 'School'], ['year', 'Dates']] },
  { key: 'projects', title: 'Projects', fields: [['title', 'Project name'], ['link', 'Project URL'], ['description', 'What it does', 'textarea']] },
  { key: 'skills', title: 'Skills', fields: [['value', 'Skill']] },
  { key: 'awards', title: 'Certifications & awards', fields: [['value', 'Name']] },
  { key: 'languages', title: 'Languages', fields: [['value', 'Language']] },
];

function Field({ label, value = '', onChange, multiline = false }) {
  const generatedId = useId();
  const id = `${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${generatedId}`;
  const props = {
    id,
    value: value || '',
    onChange: (event) => onChange(event.target.value),
    maxLength: multiline ? 1200 : 240,
  };
  return (
    <label className="editor-field" htmlFor={id}>
      <span>{label}</span>
      {multiline ? <textarea rows="3" {...props} /> : <input {...props} />}
    </label>
  );
}

async function uploadImage(file) {
  if (!file || !['image/jpeg', 'image/png', 'image/webp', 'image/avif'].includes(file.type)) {
    throw new Error('Choose a JPG, PNG, WebP, or AVIF image.');
  }
  if (file.size > 8 * 1024 * 1024) throw new Error('Images must be smaller than 8 MB.');
  const { image } = await uploadFile('/uploads/image', file);
  return image.url;
}

function ImageUploader({ label, value, onChange }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function handleFile(event) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    setBusy(true);
    setError('');
    try {
      onChange(await uploadImage(file));
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="image-upload-field">
      <span>{label}</span>
      <div className="image-upload-control">
        {value && <img src={value} alt="Selected upload preview" />}
        {value && (
          <button type="button" className="remove-entry" onClick={() => onChange('')}>
            Remove image
          </button>
        )}
        <label className="add-entry">
          {busy ? 'Uploading…' : value ? 'Replace image' : 'Choose image'}
          <input type="file" accept="image/*" disabled={busy} onChange={handleFile} />
        </label>
      </div>
      {error && <p className="form-error">{error}</p>}
      <small>JPG, PNG, WebP, AVIF · up to 8 MB</small>
    </div>
  );
}

export default function ResumeForm({ resumeData, setResumeData }) {
  const milestones = [
    resumeData.personalInfo?.name,
    resumeData.summary?.trim().length > 60,
    resumeData.projects?.some((project) => typeof project !== 'string' && project.description?.trim().length > 40),
    resumeData.experience?.some((item) => item.description?.trim().length > 40),
  ];

  function updateIdentity(field, value) {
    setResumeData((current) => ({
      ...current,
      personalInfo: { ...current.personalInfo, [field]: value },
    }));
  }

  function updateItem(section, index, field, value) {
    setResumeData((current) => ({
      ...current,
      [section]: (current[section] || []).map((item, itemIndex) =>
        itemIndex === index ? (typeof item === 'string' ? value : { ...item, [field]: value }) : item
      ),
    }));
  }

  function addItem(section) {
    const sectionInfo = sections.find((item) => item.key === section);
    const item =
      sectionInfo.fields.length === 1 && sectionInfo.fields[0][0] === 'value'
        ? ''
        : Object.fromEntries(sectionInfo.fields.map(([field]) => [field, '']));
    setResumeData((current) => ({
      ...current,
      [section]: [...(current[section] || []), item],
    }));
  }

  function removeItem(section, index) {
    setResumeData((current) => ({
      ...current,
      [section]: (current[section] || []).filter((_, itemIndex) => itemIndex !== index),
    }));
  }

  function moveItem(section, index, direction) {
    setResumeData((current) => {
      const list = [...(current[section] || [])];
      const target = index + direction;
      if (target < 0 || target >= list.length) return current;
      const [moved] = list.splice(index, 1);
      list.splice(target, 0, moved);
      return { ...current, [section]: list };
    });
  }

  return (
    <div className="resume-form">
      <nav className="editor-section-nav" aria-label="Jump to section">
        <a href="#section-about">About</a>
        {sections.map((section) => (
          <a key={section.key} href={`#section-${section.key}`}>
            {section.title}
          </a>
        ))}
      </nav>

      <aside className="editor-writing-guide">
        <div>
          <p className="eyebrow">BUILD A CLEAR STORY</p>
          <strong>{milestones.filter(Boolean).length} of 4 helpful details added</strong>
        </div>
        <div className="writing-progress" aria-label={`${milestones.filter(Boolean).length} of 4 details completed`}>
          <span style={{ width: `${milestones.filter(Boolean).length * 25}%` }} />
        </div>
        <p>Use facts you can explain: your role, the decision you made, and what changed for the project or its users.</p>
        <details>
          <summary>Prompts for stronger project notes</summary>
          <ul>
            <li>Who was the project for, and what did they need?</li>
            <li>Which part did you plan, design, or build?</li>
            <li>What result, constraint, or lesson can you describe?</li>
          </ul>
        </details>
      </aside>

      <section className="form-section" id="section-about">
        <div className="form-section-heading">
          <span>01</span>
          <h2>About you</h2>
        </div>
        <ImageUploader
          label="Profile photo"
          value={resumeData.personalInfo?.photo}
          onChange={(value) => updateIdentity('photo', value)}
        />
        <div className="field-grid">
          {identityFields.map(([field, label]) => (
            <Field
              key={field}
              label={label}
              value={resumeData.personalInfo?.[field]}
              onChange={(value) => updateIdentity(field, value)}
            />
          ))}
        </div>
        <Field
          label="Introduction"
          multiline
          value={resumeData.summary}
          onChange={(value) => setResumeData((current) => ({ ...current, summary: value }))}
        />
      </section>

      {sections.map((section, sectionIndex) => {
        const items = resumeData[section.key] || [];
        return (
          <section className="form-section" id={`section-${section.key}`} key={section.key}>
            <div className="form-section-heading">
              <span>{String(sectionIndex + 2).padStart(2, '0')}</span>
              <h2>{section.title}</h2>
            </div>
            {items.map((item, index) => (
              <fieldset className="repeat-card" key={`${section.key}-${index}`}>
                <legend>Entry {index + 1}</legend>
                <div className="field-grid">
                  {section.fields.map(([field, label, type]) => (
                    <Field
                      key={field}
                      label={label}
                      multiline={type === 'textarea'}
                      value={field === 'value' ? item : item[field]}
                      onChange={(value) => updateItem(section.key, index, field, value)}
                    />
                  ))}
                </div>
                {section.key === 'projects' && (
                  <ImageUploader
                    label="Project cover image"
                    value={item.image}
                    onChange={(value) => updateItem(section.key, index, 'image', value)}
                  />
                )}
                <div className="entry-card-footer">
                  <div className="entry-order-actions">
                    <button
                      type="button"
                      className="order-btn"
                      aria-label={`Move ${section.title} entry ${index + 1} up`}
                      disabled={index === 0}
                      onClick={() => moveItem(section.key, index, -1)}
                    >
                      ↑ Up
                    </button>
                    <button
                      type="button"
                      className="order-btn"
                      aria-label={`Move ${section.title} entry ${index + 1} down`}
                      disabled={index === items.length - 1}
                      onClick={() => moveItem(section.key, index, 1)}
                    >
                      ↓ Down
                    </button>
                  </div>
                  <button
                    type="button"
                    className="remove-entry"
                    onClick={() => removeItem(section.key, index)}
                  >
                    Remove
                  </button>
                </div>
              </fieldset>
            ))}
            <button type="button" className="add-entry" onClick={() => addItem(section.key)}>
              ＋ Add {section.title.replace(/s$/, '')}
            </button>
          </section>
        );
      })}
    </div>
  );
}
