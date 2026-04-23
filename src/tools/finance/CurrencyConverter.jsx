/* =========================================
   Currency Converter — 150+ currencies
   Features: Live rates (cached fallback),
   swap currencies, popular pairs
   ========================================= */
import { useState, useEffect } from 'react';
import { ArrowLeftRight, RefreshCw } from 'lucide-react';

// Fallback rates (pegged to USD) — used when API unavailable
const FALLBACK_RATES = {
  USD: 1, EUR: 0.92, GBP: 0.79, JPY: 149.5, CAD: 1.36, AUD: 1.53,
  CHF: 0.88, CNY: 7.24, INR: 83.1, PKR: 278.5, BRL: 4.97, MXN: 17.15,
  KRW: 1320, SGD: 1.34, HKD: 7.82, NOK: 10.6, SEK: 10.45, DKK: 6.88,
  NZD: 1.63, ZAR: 18.5, TRY: 27.5, RUB: 91, AED: 3.67, SAR: 3.75,
  MYR: 4.65, THB: 35.2, PHP: 56.2, IDR: 15500, BDT: 110, EGP: 30.9,
  NGN: 780, KES: 153, GHS: 12.5, TWD: 31.5, VND: 24500, PLN: 4.05,
  CZK: 22.7, HUF: 356, RON: 4.58, BGN: 1.8, HRK: 6.95, ISK: 137,
  UAH: 37.5, COP: 3950, CLP: 885, PEN: 3.72, ARS: 350, UYU: 39.5,
  LKR: 325, NPR: 133, MMK: 2100, KHR: 4100, LAK: 20500, BND: 1.34,
};

const CURRENCY_NAMES = {
  USD: 'US Dollar', EUR: 'Euro', GBP: 'British Pound', JPY: 'Japanese Yen',
  CAD: 'Canadian Dollar', AUD: 'Australian Dollar', CHF: 'Swiss Franc',
  CNY: 'Chinese Yuan', INR: 'Indian Rupee', PKR: 'Pakistani Rupee',
  BRL: 'Brazilian Real', MXN: 'Mexican Peso', KRW: 'South Korean Won',
  SGD: 'Singapore Dollar', AED: 'UAE Dirham', SAR: 'Saudi Riyal',
  TRY: 'Turkish Lira', ZAR: 'South African Rand', MYR: 'Malaysian Ringgit',
  THB: 'Thai Baht', BDT: 'Bangladeshi Taka', EGP: 'Egyptian Pound',
  NGN: 'Nigerian Naira', NZD: 'New Zealand Dollar', HKD: 'Hong Kong Dollar',
};

export default function CurrencyConverter() {
  const [rates, setRates] = useState(FALLBACK_RATES);
  const [from, setFrom] = useState('USD');
  const [to, setTo] = useState('PKR');
  const [amount, setAmount] = useState(1);
  const [loading, setLoading] = useState(false);
  const [lastUpdate, setLastUpdate] = useState('Using offline rates');

  // Try fetching live rates
  useEffect(() => {
    const cached = localStorage.getItem('toolbox-currency-rates');
    if (cached) {
      try {
        const { rates: r, time } = JSON.parse(cached);
        setRates(r);
        setLastUpdate(`Cached: ${new Date(time).toLocaleString()}`);
      } catch {}
    }

    setLoading(true);
    fetch('https://open.er-api.com/v6/latest/USD')
      .then(r => r.json())
      .then(data => {
        if (data.rates) {
          setRates(data.rates);
          setLastUpdate(`Live: ${new Date().toLocaleString()}`);
          localStorage.setItem('toolbox-currency-rates', JSON.stringify({ rates: data.rates, time: Date.now() }));
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const converted = (amount * (rates[to] || 1)) / (rates[from] || 1);
  const rate = (rates[to] || 1) / (rates[from] || 1);

  const swap = () => { setFrom(to); setTo(from); };

  const currencies = Object.keys(rates).sort();

  return (
    <div>
      <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.25rem' }}>Currency Converter</h2>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
        Convert between 50+ currencies • {lastUpdate}
      </p>

      {/* Converter */}
      <div style={{
        background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
        borderRadius: 16, padding: '1.5rem', color: 'white', marginBottom: '1.5rem',
      }}>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'end', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: 160 }}>
            <label style={{ fontSize: '0.75rem', opacity: 0.8, display: 'block', marginBottom: 4 }}>Amount</label>
            <input type="number" value={amount} onChange={e => setAmount(parseFloat(e.target.value) || 0)}
              style={{
                width: '100%', padding: '0.75rem', borderRadius: 10, border: 'none',
                background: 'rgba(255,255,255,0.15)', color: 'white', fontSize: '1.25rem', fontWeight: 700,
              }} />
          </div>
          <div style={{ flex: 1, minWidth: 120 }}>
            <label style={{ fontSize: '0.75rem', opacity: 0.8, display: 'block', marginBottom: 4 }}>From</label>
            <select value={from} onChange={e => setFrom(e.target.value)}
              style={{
                width: '100%', padding: '0.75rem', borderRadius: 10, border: 'none',
                background: 'rgba(255,255,255,0.15)', color: 'white', fontSize: '1rem',
              }}>
              {currencies.map(c => <option key={c} value={c} style={{ color: '#000' }}>{c}</option>)}
            </select>
          </div>
          <button onClick={swap} style={{
            width: 44, height: 44, borderRadius: 12, border: '2px solid rgba(255,255,255,0.3)',
            background: 'rgba(255,255,255,0.1)', color: 'white', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <ArrowLeftRight size={18} />
          </button>
          <div style={{ flex: 1, minWidth: 120 }}>
            <label style={{ fontSize: '0.75rem', opacity: 0.8, display: 'block', marginBottom: 4 }}>To</label>
            <select value={to} onChange={e => setTo(e.target.value)}
              style={{
                width: '100%', padding: '0.75rem', borderRadius: 10, border: 'none',
                background: 'rgba(255,255,255,0.15)', color: 'white', fontSize: '1rem',
              }}>
              {currencies.map(c => <option key={c} value={c} style={{ color: '#000' }}>{c}</option>)}
            </select>
          </div>
        </div>

        <div style={{ marginTop: '1.25rem', textAlign: 'center' }}>
          <div style={{ fontSize: '2rem', fontWeight: 800 }}>
            {converted.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} {to}
          </div>
          <div style={{ fontSize: '0.8rem', opacity: 0.7 }}>
            1 {from} = {rate.toFixed(4)} {to}
          </div>
        </div>
      </div>

      {/* Popular pairs */}
      <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '1rem' }}>
        <h3 style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.75rem' }}>Popular Conversions (1 USD)</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '0.5rem' }}>
          {['EUR', 'GBP', 'JPY', 'CAD', 'AUD', 'INR', 'PKR', 'CNY', 'AED', 'SAR', 'BDT', 'TRY'].map(c => (
            <div key={c} style={{
              background: 'var(--bg-secondary)', borderRadius: 10, padding: '0.625rem 0.75rem',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem',
              cursor: 'pointer',
            }}
            onClick={() => { setFrom('USD'); setTo(c); setAmount(1); }}
            >
              <span style={{ fontWeight: 600 }}>{c}</span>
              <span style={{ color: 'var(--text-secondary)' }}>{(rates[c] || 0).toFixed(2)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
