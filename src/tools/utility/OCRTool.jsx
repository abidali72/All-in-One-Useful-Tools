/* =========================================
   OCR Tool — Screenshot to text
   Features: Upload image, extract text with
   Tesseract.js, copy/download
   ========================================= */
import { useState, useRef } from 'react';
import { ScanText, Upload, Copy, Download, Loader } from 'lucide-react';

export default function OCRTool() {
  const [image, setImage] = useState(null);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const fileRef = useRef(null);

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImage(URL.createObjectURL(file));
    setText('');
    processOCR(file);
  };

  const processOCR = async (file) => {
    setLoading(true);
    setProgress(0);
    try {
      // Dynamic import to avoid bundling 30MB on initial load
      const Tesseract = await import('tesseract.js');
      const result = await Tesseract.recognize(file, 'eng', {
        logger: (m) => {
          if (m.status === 'recognizing text') {
            setProgress(Math.round(m.progress * 100));
          }
        },
      });
      setText(result.data.text);
    } catch (err) {
      setText('OCR failed. Please try a clearer image.\n\nNote: Tesseract.js needs to download a language model (~30MB) on first use.');
      console.error('OCR error:', err);
    }
    setLoading(false);
  };

  const copyText = () => {
    navigator.clipboard.writeText(text);
  };

  const downloadText = () => {
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'extracted-text.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.25rem' }}>Screenshot to Text (OCR)</h2>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>Extract text from images using AI</p>

      {/* Upload */}
      <div
        onClick={() => fileRef.current?.click()}
        onDragOver={e => e.preventDefault()}
        onDrop={e => { e.preventDefault(); handleFile({ target: { files: e.dataTransfer.files } }); }}
        style={{
          background: 'var(--bg-card)', border: '2px dashed var(--border-color)',
          borderRadius: 14, padding: '2.5rem', textAlign: 'center',
          cursor: 'pointer', marginBottom: '1.5rem',
        }}
      >
        <ScanText size={32} style={{ margin: '0 auto 0.75rem', display: 'block', color: 'var(--accent-primary)', opacity: 0.6 }} />
        <p style={{ fontWeight: 600, marginBottom: '0.25rem' }}>Upload an image with text</p>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Screenshots, photos of documents, etc.</p>
        <input ref={fileRef} type="file" accept="image/*" onChange={handleFile} style={{ display: 'none' }} />
      </div>

      {/* Loading */}
      {loading && (
        <div style={{
          background: 'var(--bg-card)', border: '1px solid var(--border-color)',
          borderRadius: 14, padding: '1.5rem', textAlign: 'center', marginBottom: '1rem',
        }}>
          <Loader size={24} style={{ margin: '0 auto 0.75rem', display: 'block', animation: 'spin 1s linear infinite', color: 'var(--accent-primary)' }} />
          <p style={{ fontWeight: 600, marginBottom: '0.5rem' }}>Processing image...</p>
          <div className="progress-bar" style={{ maxWidth: 300, margin: '0 auto' }}>
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>{progress}% complete</p>
          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </div>
      )}

      {/* Results */}
      {(image || text) && (
        <div style={{ display: 'grid', gridTemplateColumns: image && text ? '1fr 1fr' : '1fr', gap: '1rem' }}>
          {image && (
            <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '0.75rem' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 600, marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Source Image</div>
              <img src={image} alt="Source" style={{ width: '100%', borderRadius: 8, maxHeight: 400, objectFit: 'contain' }} />
            </div>
          )}

          {text && (
            <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>Extracted Text</span>
                <div style={{ display: 'flex', gap: '0.375rem' }}>
                  <button className="btn btn-secondary" onClick={copyText} style={{ fontSize: '0.75rem' }}><Copy size={13} /> Copy</button>
                  <button className="btn btn-secondary" onClick={downloadText} style={{ fontSize: '0.75rem' }}><Download size={13} /> .txt</button>
                </div>
              </div>
              <textarea
                value={text}
                onChange={e => setText(e.target.value)}
                style={{
                  width: '100%', minHeight: 300, background: 'var(--bg-secondary)',
                  border: '1px solid var(--border-color)', borderRadius: 8,
                  padding: '0.75rem', color: 'var(--text-primary)', fontSize: '0.85rem',
                  lineHeight: 1.6, resize: 'vertical', fontFamily: 'inherit',
                }}
              />
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.375rem' }}>
                {text.length} characters • {text.split(/\s+/).filter(Boolean).length} words
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
