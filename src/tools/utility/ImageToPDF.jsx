/* =========================================
   Image to PDF Converter
   Features: Upload multiple images, arrange,
   combine into PDF download
   ========================================= */
import { useState, useRef } from 'react';
import { FileImage, Trash2, Download, Upload, ArrowUp, ArrowDown } from 'lucide-react';
import jsPDF from 'jspdf';

export default function ImageToPDF() {
  const [images, setImages] = useState([]);
  const [generating, setGenerating] = useState(false);
  const fileRef = useRef(null);

  const handleFiles = (e) => {
    const files = Array.from(e.target.files);
    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setImages(prev => [...prev, { id: Date.now() + Math.random(), name: file.name, src: ev.target.result }]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (id) => setImages(prev => prev.filter(i => i.id !== id));

  const moveImage = (index, dir) => {
    const arr = [...images];
    const newIndex = index + dir;
    if (newIndex < 0 || newIndex >= arr.length) return;
    [arr[index], arr[newIndex]] = [arr[newIndex], arr[index]];
    setImages(arr);
  };

  const generatePDF = async () => {
    if (images.length === 0) return;
    setGenerating(true);

    try {
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pageW = pdf.internal.pageSize.getWidth();
      const pageH = pdf.internal.pageSize.getHeight();

      for (let i = 0; i < images.length; i++) {
        if (i > 0) pdf.addPage();
        const img = new Image();
        img.src = images[i].src;
        await new Promise(resolve => { img.onload = resolve; });

        const ratio = Math.min(pageW / img.width, pageH / img.height);
        const w = img.width * ratio;
        const h = img.height * ratio;
        const x = (pageW - w) / 2;
        const y = (pageH - h) / 2;

        pdf.addImage(images[i].src, 'JPEG', x, y, w, h);
      }

      pdf.save('images.pdf');
    } catch (err) {
      console.error('PDF generation failed:', err);
    }
    setGenerating(false);
  };

  return (
    <div>
      <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.25rem' }}>Image to PDF</h2>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>Convert images into a PDF document</p>

      {/* Upload area */}
      <div
        onClick={() => fileRef.current?.click()}
        onDragOver={e => e.preventDefault()}
        onDrop={e => { e.preventDefault(); handleFiles({ target: { files: e.dataTransfer.files } }); }}
        style={{
          background: 'var(--bg-card)', border: '2px dashed var(--border-color)',
          borderRadius: 14, padding: '3rem', textAlign: 'center',
          cursor: 'pointer', marginBottom: '1.5rem',
          transition: 'border-color 0.2s',
        }}
      >
        <Upload size={32} style={{ margin: '0 auto 0.75rem', display: 'block', color: 'var(--accent-primary)', opacity: 0.6 }} />
        <p style={{ fontWeight: 600, marginBottom: '0.25rem' }}>Drop images here or click to upload</p>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Supports JPG, PNG, WEBP</p>
        <input ref={fileRef} type="file" accept="image/*" multiple onChange={handleFiles} style={{ display: 'none' }} />
      </div>

      {images.length > 0 && (
        <>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{images.length} image(s)</span>
            <button className="btn btn-primary" onClick={generatePDF} disabled={generating}>
              <Download size={15} /> {generating ? 'Generating...' : 'Download PDF'}
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '0.75rem' }}>
            {images.map((img, i) => (
              <div key={img.id} style={{
                background: 'var(--bg-card)', border: '1px solid var(--border-color)',
                borderRadius: 12, overflow: 'hidden',
              }}>
                <img src={img.src} alt={img.name} style={{ width: '100%', height: 120, objectFit: 'cover' }} />
                <div style={{ padding: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', flex: 1 }}>
                    {i + 1}. {img.name}
                  </span>
                  <div style={{ display: 'flex', gap: 2 }}>
                    <button onClick={() => moveImage(i, -1)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: 2 }}><ArrowUp size={12} /></button>
                    <button onClick={() => moveImage(i, 1)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: 2 }}><ArrowDown size={12} /></button>
                    <button onClick={() => removeImage(img.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-danger)', padding: 2 }}><Trash2 size={12} /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
