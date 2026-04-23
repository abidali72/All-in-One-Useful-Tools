/* =========================================
   EMI Calculator — Loan EMI & amortization
   Features: Principal/rate/tenure inputs,
   monthly EMI, amortization table, chart
   ========================================= */
import { useState, useMemo } from 'react';
import { formatCurrency } from '../../utils/export';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Calculator } from 'lucide-react';

export default function EMICalculator() {
  const [principal, setPrincipal] = useState(500000);
  const [rate, setRate] = useState(8.5);
  const [tenure, setTenure] = useState(60); // months

  const result = useMemo(() => {
    const r = rate / 12 / 100;
    const n = tenure;
    if (r === 0) return { emi: principal / n, totalInterest: 0, totalPayment: principal, schedule: [] };
    const emi = principal * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);
    const totalPayment = emi * n;
    const totalInterest = totalPayment - principal;

    // Amortization schedule
    let balance = principal;
    const schedule = [];
    for (let i = 1; i <= n; i++) {
      const interest = balance * r;
      const principalPart = emi - interest;
      balance -= principalPart;
      schedule.push({
        month: i,
        emi: Math.round(emi),
        principal: Math.round(principalPart),
        interest: Math.round(interest),
        balance: Math.max(0, Math.round(balance)),
      });
    }
    return { emi, totalInterest, totalPayment, schedule };
  }, [principal, rate, tenure]);

  const pieData = [
    { name: 'Principal', value: principal },
    { name: 'Interest', value: Math.round(result.totalInterest) },
  ];

  return (
    <div>
      <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.25rem' }}>Loan EMI Calculator</h2>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>Calculate monthly EMI & view amortization</p>

      {/* Inputs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '1rem' }}>
          <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>Loan Amount</label>
          <input className="input-field" type="number" value={principal} onChange={e => setPrincipal(Number(e.target.value))} />
          <input type="range" min="10000" max="10000000" step="10000" value={principal}
            onChange={e => setPrincipal(Number(e.target.value))}
            style={{ width: '100%', marginTop: 8 }} />
        </div>
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '1rem' }}>
          <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>Interest Rate (% p.a.)</label>
          <input className="input-field" type="number" step="0.1" value={rate} onChange={e => setRate(Number(e.target.value))} />
          <input type="range" min="1" max="30" step="0.1" value={rate}
            onChange={e => setRate(Number(e.target.value))}
            style={{ width: '100%', marginTop: 8 }} />
        </div>
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '1rem' }}>
          <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>Tenure (months)</label>
          <input className="input-field" type="number" value={tenure} onChange={e => setTenure(Number(e.target.value))} />
          <input type="range" min="6" max="360" value={tenure}
            onChange={e => setTenure(Number(e.target.value))}
            style={{ width: '100%', marginTop: 8 }} />
          <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{Math.floor(tenure / 12)}y {tenure % 12}m</span>
        </div>
      </div>

      {/* Results */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
        <div style={{
          background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
          borderRadius: 16, padding: '1.5rem', color: 'white',
        }}>
          <div style={{ fontSize: '0.8rem', opacity: 0.8, marginBottom: 4 }}>Monthly EMI</div>
          <div style={{ fontSize: '2rem', fontWeight: 800 }}>{formatCurrency(result.emi)}</div>
          <div style={{ marginTop: '1rem', display: 'flex', gap: '1.5rem', fontSize: '0.8rem', opacity: 0.8 }}>
            <div>
              <div>Total Payment</div>
              <div style={{ fontWeight: 700, fontSize: '1rem' }}>{formatCurrency(result.totalPayment)}</div>
            </div>
            <div>
              <div>Total Interest</div>
              <div style={{ fontWeight: 700, fontSize: '1rem' }}>{formatCurrency(result.totalInterest)}</div>
            </div>
          </div>
        </div>

        {/* Pie chart */}
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '1rem' }}>
          <h3 style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.5rem' }}>Payment Breakdown</h3>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={pieData} dataKey="value" cx="50%" cy="50%" innerRadius={45} outerRadius={70}>
                <Cell fill="#6366f1" />
                <Cell fill="#f59e0b" />
              </Pie>
              <Tooltip formatter={v => formatCurrency(v)} contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 8, fontSize: '0.8rem' }} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', fontSize: '0.75rem' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--text-secondary)' }}>
              <span style={{ width: 8, height: 8, borderRadius: 2, background: '#6366f1' }} /> Principal
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--text-secondary)' }}>
              <span style={{ width: 8, height: 8, borderRadius: 2, background: '#f59e0b' }} /> Interest
            </span>
          </div>
        </div>
      </div>

      {/* Amortization table */}
      <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '1rem' }}>
        <h3 style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.75rem' }}>Amortization Schedule</h3>
        <div style={{ overflowX: 'auto', maxHeight: 400 }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                {['Month', 'EMI', 'Principal', 'Interest', 'Balance'].map(h => (
                  <th key={h} style={{ padding: '0.5rem', textAlign: 'right', color: 'var(--text-muted)', fontWeight: 600, fontSize: '0.75rem', position: 'sticky', top: 0, background: 'var(--bg-card)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {result.schedule.slice(0, 60).map(row => (
                <tr key={row.month} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '0.375rem 0.5rem', textAlign: 'right' }}>{row.month}</td>
                  <td style={{ padding: '0.375rem 0.5rem', textAlign: 'right' }}>{formatCurrency(row.emi)}</td>
                  <td style={{ padding: '0.375rem 0.5rem', textAlign: 'right', color: '#6366f1' }}>{formatCurrency(row.principal)}</td>
                  <td style={{ padding: '0.375rem 0.5rem', textAlign: 'right', color: '#f59e0b' }}>{formatCurrency(row.interest)}</td>
                  <td style={{ padding: '0.375rem 0.5rem', textAlign: 'right' }}>{formatCurrency(row.balance)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {result.schedule.length > 60 && (
            <p style={{ textAlign: 'center', padding: '0.5rem', color: 'var(--text-muted)', fontSize: '0.75rem' }}>
              Showing first 60 of {result.schedule.length} months
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
