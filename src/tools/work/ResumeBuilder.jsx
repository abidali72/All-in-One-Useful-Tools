/* =========================================
   Resume Builder — Build & download PDF
   Features: Form-based input, live preview,
   PDF download via jsPDF + html2canvas
   ========================================= */
import { useState, useRef } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { uid } from '../../utils/export';
import { Download, Plus, Trash2, Eye } from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

const EMPTY = {
  name: '', email: '', phone: '', location: '', summary: '',
  experience: [], education: [], skills: '',
};

export default function ResumeBuilder() {
  const [data, setData] = useLocalStorage('resume-data', EMPTY);
  const [view, setView] = useState('edit'); // edit | preview
  const previewRef = useRef(null);

  const update = (field, value) => setData(prev => ({ ...prev, [field]: value }));

  const addExperience = () => update('experience', [...data.experience, { id: uid(), title: '', company: '', period: '', desc: '' }]);
  const updateExp = (id, field, value) => update('experience', data.experience.map(e => e.id === id ? { ...e, [field]: value } : e));
  const removeExp = (id) => update('experience', data.experience.filter(e => e.id !== id));

  const addEducation = () => update('education', [...data.education, { id: uid(), degree: '', school: '', year: '' }]);
  const updateEdu = (id, field, value) => update('education', data.education.map(e => e.id === id ? { ...e, [field]: value } : e));
  const removeEdu = (id) => update('education', data.education.filter(e => e.id !== id));

  const downloadPDF = async () => {
    const el = previewRef.current;
    if (!el) return;
    const canvas = await html2canvas(el, { scale: 2, backgroundColor: '#ffffff' });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const w = pdf.internal.pageSize.getWidth();
    const h = (canvas.height * w) / canvas.width;
    pdf.addImage(imgData, 'PNG', 0, 0, w, h);
    pdf.save(`${data.name || 'resume'}.pdf`);
  };

  const InputRow = ({ label, value, field, type = 'text', area = false }) => (
    <div style={{ marginBottom: '0.625rem' }}>
      <label style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block', marginBottom: 2 }}>{label}</label>
      {area ? (
        <textarea className="input-field" rows={3} value={value} onChange={e => update(field, e.target.value)} />
      ) : (
        <input className="input-field" type={type} value={value} onChange={e => update(field, e.target.value)} />
      )}
    </div>
  );

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '0.5rem' }}>
        <div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Resume Builder</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Build a professional resume & download PDF</p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button className={`btn ${view === 'edit' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setView('edit')}>Edit</button>
          <button className={`btn ${view === 'preview' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setView('preview')}><Eye size={15} /> Preview</button>
          <button className="btn btn-success" onClick={downloadPDF}><Download size={15} /> PDF</button>
        </div>
      </div>

      {view === 'edit' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {/* Personal Info */}
          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '1rem' }}>
            <h3 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.75rem' }}>Personal Information</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.5rem' }}>
              <InputRow label="Full Name" value={data.name} field="name" />
              <InputRow label="Email" value={data.email} field="email" type="email" />
              <InputRow label="Phone" value={data.phone} field="phone" />
              <InputRow label="Location" value={data.location} field="location" />
            </div>
            <InputRow label="Professional Summary" value={data.summary} field="summary" area />
          </div>

          {/* Experience */}
          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
              <h3 style={{ fontSize: '0.9rem', fontWeight: 600 }}>Experience</h3>
              <button className="btn btn-secondary" onClick={addExperience} style={{ fontSize: '0.75rem' }}><Plus size={14} /> Add</button>
            </div>
            {data.experience.map(exp => (
              <div key={exp.id} style={{ background: 'var(--bg-secondary)', borderRadius: 10, padding: '0.75rem', marginBottom: '0.5rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr auto', gap: '0.5rem', alignItems: 'end' }}>
                  <div>
                    <label style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Title</label>
                    <input className="input-field" value={exp.title} onChange={e => updateExp(exp.id, 'title', e.target.value)} />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Company</label>
                    <input className="input-field" value={exp.company} onChange={e => updateExp(exp.id, 'company', e.target.value)} />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Period</label>
                    <input className="input-field" placeholder="2020 - Present" value={exp.period} onChange={e => updateExp(exp.id, 'period', e.target.value)} />
                  </div>
                  <button onClick={() => removeExp(exp.id)} style={{ background: 'none', border: 'none', color: 'var(--color-danger)', cursor: 'pointer' }}><Trash2 size={14} /></button>
                </div>
                <div style={{ marginTop: '0.5rem' }}>
                  <textarea className="input-field" rows={2} placeholder="Description..." value={exp.desc} onChange={e => updateExp(exp.id, 'desc', e.target.value)} />
                </div>
              </div>
            ))}
          </div>

          {/* Education */}
          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
              <h3 style={{ fontSize: '0.9rem', fontWeight: 600 }}>Education</h3>
              <button className="btn btn-secondary" onClick={addEducation} style={{ fontSize: '0.75rem' }}><Plus size={14} /> Add</button>
            </div>
            {data.education.map(edu => (
              <div key={edu.id} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto auto', gap: '0.5rem', alignItems: 'end', marginBottom: '0.5rem' }}>
                <div>
                  <label style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Degree</label>
                  <input className="input-field" value={edu.degree} onChange={e => updateEdu(edu.id, 'degree', e.target.value)} />
                </div>
                <div>
                  <label style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>School</label>
                  <input className="input-field" value={edu.school} onChange={e => updateEdu(edu.id, 'school', e.target.value)} />
                </div>
                <div>
                  <label style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Year</label>
                  <input className="input-field" style={{ width: 80 }} value={edu.year} onChange={e => updateEdu(edu.id, 'year', e.target.value)} />
                </div>
                <button onClick={() => removeEdu(edu.id)} style={{ background: 'none', border: 'none', color: 'var(--color-danger)', cursor: 'pointer' }}><Trash2 size={14} /></button>
              </div>
            ))}
          </div>

          {/* Skills */}
          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '1rem' }}>
            <h3 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.5rem' }}>Skills</h3>
            <input className="input-field" placeholder="JavaScript, React, Python, Excel..." value={data.skills} onChange={e => update('skills', e.target.value)} />
          </div>
        </div>
      ) : null}

      {/* Preview — always rendered (hidden when editing) for PDF capture */}
      <div style={{ display: view === 'preview' ? 'block' : 'none' }}>
        <div ref={previewRef} style={{
          background: 'white', color: '#1a1a1a', padding: '2.5rem',
          borderRadius: 14, maxWidth: 800, margin: '0 auto',
          fontFamily: "'Inter', sans-serif", lineHeight: 1.5,
          boxShadow: 'var(--shadow-xl)',
        }}>
          {/* Header */}
          <div style={{ borderBottom: '3px solid #6366f1', paddingBottom: '1rem', marginBottom: '1rem' }}>
            <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#1a1a1a', margin: 0 }}>{data.name || 'Your Name'}</h1>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', fontSize: '0.85rem', color: '#666', marginTop: '0.375rem' }}>
              {data.email && <span>{data.email}</span>}
              {data.phone && <span>• {data.phone}</span>}
              {data.location && <span>• {data.location}</span>}
            </div>
          </div>

          {data.summary && (
            <div style={{ marginBottom: '1rem' }}>
              <h2 style={{ fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', color: '#6366f1', marginBottom: '0.25rem' }}>Summary</h2>
              <p style={{ fontSize: '0.85rem', color: '#444' }}>{data.summary}</p>
            </div>
          )}

          {data.experience.length > 0 && (
            <div style={{ marginBottom: '1rem' }}>
              <h2 style={{ fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', color: '#6366f1', marginBottom: '0.5rem' }}>Experience</h2>
              {data.experience.map(exp => (
                <div key={exp.id} style={{ marginBottom: '0.75rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                    <strong style={{ fontSize: '0.9rem' }}>{exp.title}</strong>
                    <span style={{ fontSize: '0.75rem', color: '#888' }}>{exp.period}</span>
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#666', fontStyle: 'italic' }}>{exp.company}</div>
                  {exp.desc && <p style={{ fontSize: '0.8rem', color: '#555', marginTop: '0.25rem' }}>{exp.desc}</p>}
                </div>
              ))}
            </div>
          )}

          {data.education.length > 0 && (
            <div style={{ marginBottom: '1rem' }}>
              <h2 style={{ fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', color: '#6366f1', marginBottom: '0.5rem' }}>Education</h2>
              {data.education.map(edu => (
                <div key={edu.id} style={{ marginBottom: '0.375rem', display: 'flex', justifyContent: 'space-between' }}>
                  <div><strong style={{ fontSize: '0.85rem' }}>{edu.degree}</strong> — <span style={{ color: '#666' }}>{edu.school}</span></div>
                  <span style={{ fontSize: '0.75rem', color: '#888' }}>{edu.year}</span>
                </div>
              ))}
            </div>
          )}

          {data.skills && (
            <div>
              <h2 style={{ fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', color: '#6366f1', marginBottom: '0.25rem' }}>Skills</h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.375rem' }}>
                {data.skills.split(',').map((s, i) => (
                  <span key={i} style={{
                    padding: '0.2rem 0.625rem', borderRadius: 20,
                    background: '#f0f0ff', color: '#6366f1', fontSize: '0.75rem', fontWeight: 500,
                  }}>{s.trim()}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
