/* =========================================
   Image Compressor
   Features: Upload image, quality slider,
   before/after preview, size comparison
   ========================================= */
import { useState, useRef } from 'react';
import imageCompression from 'browser-image-compression';
import { ImageDown, Upload, Download } from 'lucide-react';

export default function ImageCompressor() {
  const [original, setOriginal] = useState(null);
  const [compressed, setCompressed] = useState(null);
  const [quality, setQuality] = useState(0.6);
  const [maxSize, setMaxSize] = useState(1);
  const [loading, setLoading] = useState(false);
  const fileRef = useRef(null);

  const handleFile = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setOriginal({ file, url: URL.createObjectURL(file), size: file.size, name: file.name });
    setCompressed(null);
    await compressImage(file);
  };

  const compressImage = async (file) => {
    setLoading(true);
    try {
      const options = {
        maxSizeMB: maxSize,
        maxWidthOrHeight: 1920,
        useWebWorker: true,
        initialQuality: quality,
      };
      const compressedFile = await imageCompression(file || original?.file, options);
      setCompressed({
        file: compressedFile,
        url: URL.createObjectURL(compressedFile),
        size: compressedFile.size,
        name: compressedFile.name,
      });
    } catch (err) {
      console.error('Compression failed:', err);
    }
    setLoading(false);
  };

  const downloadCompressed = () => {
    if (!compressed) return;
    const a = document.createElement('a');
    a.href = compressed.url;
    a.download = `compressed-${original.name}`;
    a.click();
  };

  const formatSize = (bytes) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  };

  const reduction = original && compressed ? ((1 - compressed.size / original.size) * 100).toFixed(1) : 0;

  return (
    <div>
      <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.25rem' }}>Image Compressor</h2>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>Reduce image file size while maintaining quality</p>

      {/* Upload */}
      <div
        onClick={() => fileRef.current?.click()}
        style={{
          background: 'var(--bg-card)', border: '2px dashed var(--border-color)',
          borderRadius: 14, padding: '2.5rem', textAlign: 'center',
          cursor: 'pointer', marginBottom: '1.5rem',
        }}
      >
        <Upload size={32} style={{ margin: '0 auto 0.75rem', display: 'block', color: 'var(--accent-primary)', opacity: 0.6 }} />
        <p style={{ fontWeight: 600, marginBottom: '0.25rem' }}>Drop image or click to upload</p>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>JPG, PNG, WEBP supported</p>
        <input ref={fileRef} type="file" accept="image/*" onChange={handleFile} style={{ display: 'none' }} />
      </div>

      {original && (
        <>
          {/* Settings */}
          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '1rem', marginBottom: '1rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>
                  Quality: {Math.round(quality * 100)}%
                </label>
                <input type="range" min="0.1" max="1" step="0.05" value={quality}
                  onChange={e => setQuality(parseFloat(e.target.value))}
                  style={{ width: '100%' }} />
              </div>
              <div>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>
                  Max Size: {maxSize} MB
                </label>
                <input type="range" min="0.1" max="10" step="0.1" value={maxSize}
                  onChange={e => setMaxSize(parseFloat(e.target.value))}
                  style={{ width: '100%' }} />
              </div>
            </div>
            <button className="btn btn-primary" style={{ marginTop: '0.75rem' }}
              onClick={() => compressImage(original.file)} disabled={loading}>
              {loading ? 'Compressing...' : 'Recompress'}
            </button>
          </div>

          {/* Result */}
          {compressed && (
            <>
              <div style={{
                background: 'linear-gradient(135deg, #10b981, #059669)',
                borderRadius: 14, padding: '1rem', color: 'white', marginBottom: '1rem',
                display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem',
              }}>
                <div>
                  <div style={{ fontSize: '0.8rem', opacity: 0.8 }}>Size Reduced</div>
                  <div style={{ fontSize: '2rem', fontWeight: 800 }}>{reduction}%</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '0.75rem', opacity: 0.8 }}>Before</div>
                  <div style={{ fontWeight: 700 }}>{formatSize(original.size)}</div>
                </div>
                <div style={{ fontSize: '1.25rem' }}>→</div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '0.75rem', opacity: 0.8 }}>After</div>
                  <div style={{ fontWeight: 700 }}>{formatSize(compressed.size)}</div>
                </div>
                <button className="btn" style={{ background: 'rgba(255,255,255,0.2)', color: 'white' }} onClick={downloadCompressed}>
                  <Download size={15} /> Download
                </button>
              </div>

              {/* Preview comparison */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '0.75rem' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 600, marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Original ({formatSize(original.size)})</div>
                  <img src={original.url} alt="Original" style={{ width: '100%', borderRadius: 8, maxHeight: 300, objectFit: 'contain' }} />
                </div>
                <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '0.75rem' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 600, marginBottom: '0.5rem', color: '#10b981' }}>Compressed ({formatSize(compressed.size)})</div>
                  <img src={compressed.url} alt="Compressed" style={{ width: '100%', borderRadius: 8, maxHeight: 300, objectFit: 'contain' }} />
                </div>
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}
