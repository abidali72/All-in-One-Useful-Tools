/* =========================================
   Password Strength Checker & Generator
   Features: Real-time strength meter,
   requirements checklist, password generator
   ========================================= */
import { useState, useMemo } from 'react';
import { ShieldCheck, Copy, RefreshCw, Eye, EyeOff } from 'lucide-react';

export default function PasswordChecker() {
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [genLength, setGenLength] = useState(16);
  const [genOptions, setGenOptions] = useState({ upper: true, lower: true, numbers: true, symbols: true });
  const [copied, setCopied] = useState(false);

  const analysis = useMemo(() => {
    const checks = [
      { label: 'At least 8 characters', pass: password.length >= 8 },
      { label: 'At least 12 characters', pass: password.length >= 12 },
      { label: 'Contains uppercase', pass: /[A-Z]/.test(password) },
      { label: 'Contains lowercase', pass: /[a-z]/.test(password) },
      { label: 'Contains number', pass: /[0-9]/.test(password) },
      { label: 'Contains special character', pass: /[^A-Za-z0-9]/.test(password) },
      { label: 'No common patterns', pass: !/(.)\1{2,}/.test(password) && !/^(123|abc|qwerty|password)/i.test(password) },
    ];

    const score = checks.filter(c => c.pass).length;
    let strength, color;
    if (score <= 2) { strength = 'Very Weak'; color = '#ef4444'; }
    else if (score <= 3) { strength = 'Weak'; color = '#f97316'; }
    else if (score <= 4) { strength = 'Fair'; color = '#f59e0b'; }
    else if (score <= 5) { strength = 'Strong'; color = '#10b981'; }
    else { strength = 'Very Strong'; color = '#059669'; }

    const pct = (score / checks.length) * 100;

    // Crack time estimation
    let entropy = 0;
    let pool = 0;
    if (/[a-z]/.test(password)) pool += 26;
    if (/[A-Z]/.test(password)) pool += 26;
    if (/[0-9]/.test(password)) pool += 10;
    if (/[^A-Za-z0-9]/.test(password)) pool += 32;
    entropy = password.length * Math.log2(pool || 1);
    const guesses = Math.pow(2, entropy);
    const seconds = guesses / 1e10; // 10 billion guesses/sec
    let crackTime;
    if (seconds < 1) crackTime = 'Instant';
    else if (seconds < 60) crackTime = `${Math.round(seconds)} seconds`;
    else if (seconds < 3600) crackTime = `${Math.round(seconds / 60)} minutes`;
    else if (seconds < 86400) crackTime = `${Math.round(seconds / 3600)} hours`;
    else if (seconds < 31536000) crackTime = `${Math.round(seconds / 86400)} days`;
    else if (seconds < 31536000 * 100) crackTime = `${Math.round(seconds / 31536000)} years`;
    else crackTime = 'Centuries+';

    return { checks, score, strength, color, pct, crackTime, entropy: Math.round(entropy) };
  }, [password]);

  const generatePassword = () => {
    let chars = '';
    if (genOptions.upper) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (genOptions.lower) chars += 'abcdefghijklmnopqrstuvwxyz';
    if (genOptions.numbers) chars += '0123456789';
    if (genOptions.symbols) chars += '!@#$%^&*()_+-=[]{}|;:,.<>?';
    if (!chars) chars = 'abcdefghijklmnopqrstuvwxyz0123456789';

    const arr = new Uint32Array(genLength);
    crypto.getRandomValues(arr);
    const pwd = Array.from(arr, v => chars[v % chars.length]).join('');
    setPassword(pwd);
  };

  const copyPassword = () => {
    navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div>
      <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.25rem' }}>Password Strength Checker</h2>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>Check strength & generate secure passwords</p>

      {/* Input */}
      <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '1.25rem', marginBottom: '1.5rem' }}>
        <div style={{ position: 'relative', marginBottom: '0.75rem' }}>
          <input
            className="input-field"
            type={show ? 'text' : 'password'}
            placeholder="Enter or paste a password..."
            value={password}
            onChange={e => setPassword(e.target.value)}
            style={{ fontSize: '1.1rem', paddingRight: '5rem' }}
          />
          <div style={{ position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)', display: 'flex', gap: 4 }}>
            <button onClick={() => setShow(s => !s)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
              {show ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
            <button onClick={copyPassword} style={{ background: 'none', border: 'none', color: copied ? 'var(--color-success)' : 'var(--text-muted)', cursor: 'pointer' }}>
              <Copy size={16} />
            </button>
          </div>
        </div>

        {/* Strength bar */}
        {password && (
          <>
            <div className="progress-bar" style={{ height: 10, marginBottom: '0.5rem' }}>
              <div style={{
                height: '100%', borderRadius: 4,
                width: `${analysis.pct}%`,
                background: analysis.color,
                transition: 'all 0.3s',
              }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontWeight: 700, color: analysis.color, fontSize: '0.9rem' }}>
                <ShieldCheck size={16} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 4 }} />
                {analysis.strength}
              </span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                Crack time: <strong>{analysis.crackTime}</strong>
              </span>
            </div>
          </>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
        {/* Requirements */}
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '1rem' }}>
          <h3 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.75rem' }}>Requirements</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
            {analysis.checks.map((check, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: '0.5rem',
                fontSize: '0.8rem', color: password ? (check.pass ? 'var(--color-success)' : 'var(--text-muted)') : 'var(--text-muted)',
              }}>
                <span style={{
                  width: 18, height: 18, borderRadius: 4,
                  border: `2px solid ${password && check.pass ? 'var(--color-success)' : 'var(--border-color)'}`,
                  background: password && check.pass ? 'var(--color-success)' : 'transparent',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'white', fontSize: '0.65rem', fontWeight: 700, flexShrink: 0,
                }}>
                  {password && check.pass && '✓'}
                </span>
                {check.label}
              </div>
            ))}
          </div>

          {password && (
            <div style={{ marginTop: '0.75rem', padding: '0.5rem', background: 'var(--bg-secondary)', borderRadius: 8, fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Entropy: {analysis.entropy} bits • Length: {password.length}
            </div>
          )}
        </div>

        {/* Generator */}
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '1rem' }}>
          <h3 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.75rem' }}>Password Generator</h3>

          <div style={{ marginBottom: '0.75rem' }}>
            <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>
              Length: {genLength}
            </label>
            <input type="range" min="8" max="64" value={genLength}
              onChange={e => setGenLength(parseInt(e.target.value))}
              style={{ width: '100%' }} />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem', marginBottom: '0.75rem' }}>
            {[
              { key: 'upper', label: 'Uppercase (A-Z)' },
              { key: 'lower', label: 'Lowercase (a-z)' },
              { key: 'numbers', label: 'Numbers (0-9)' },
              { key: 'symbols', label: 'Symbols (!@#$%)' },
            ].map(opt => (
              <label key={opt.key} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', cursor: 'pointer' }}>
                <input type="checkbox" checked={genOptions[opt.key]}
                  onChange={e => setGenOptions(prev => ({ ...prev, [opt.key]: e.target.checked }))}
                  style={{ accentColor: 'var(--accent-primary)' }} />
                {opt.label}
              </label>
            ))}
          </div>

          <button className="btn btn-primary" onClick={generatePassword} style={{ width: '100%' }}>
            <RefreshCw size={15} /> Generate Password
          </button>
        </div>
      </div>
    </div>
  );
}
