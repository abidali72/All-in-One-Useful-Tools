/* =========================================
   Graphify — Transform data into charts
   Features: Input labels/values, multiple
   chart types, color customization, export
   ========================================= */
import { useState, useMemo, useRef } from 'react';
import { BarChart, Bar, LineChart, Line, AreaChart, Area, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { BarChart3, LineChart as LineIcon, PieChart as PieIcon, AreaChart as AreaIcon, Plus, Trash2, Download, Image as ImageIcon } from 'lucide-react';
import html2canvas from 'html2canvas';

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4', '#f97316'];

export default function Graphify() {
  const [title, setTitle] = useState('My Chart');
  const [chartType, setChartType] = useState('bar'); // bar | line | area | pie
  const [data, setData] = useState([
    { id: 1, label: 'Jan', value: 400 },
    { id: 2, label: 'Feb', value: 300 },
    { id: 3, label: 'Mar', value: 600 },
    { id: 4, label: 'Apr', value: 800 },
    { id: 5, label: 'May', value: 500 },
  ]);
  const chartRef = useRef(null);

  const addRow = () => {
    setData([...data, { id: Date.now(), label: '', value: 0 }]);
  };

  const updateRow = (id, field, val) => {
    setData(data.map(row => row.id === id ? { ...row, [field]: field === 'value' ? (parseFloat(val) || 0) : val } : row));
  };

  const deleteRow = (id) => {
    setData(data.filter(row => row.id !== id));
  };

  const exportImage = async () => {
    if (!chartRef.current) return;
    const canvas = await html2canvas(chartRef.current, { backgroundColor: null });
    const link = document.createElement('a');
    link.download = `${title.toLowerCase().replace(/\s+/g, '-')}.png`;
    link.href = canvas.toDataURL();
    link.click();
  };

  const renderChart = () => {
    const commonProps = {
      data,
      margin: { top: 20, right: 30, left: 20, bottom: 5 },
    };

    switch (chartType) {
      case 'line':
        return (
          <LineChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
            <XAxis dataKey="label" stroke="var(--text-muted)" fontSize={12} />
            <YAxis stroke="var(--text-muted)" fontSize={12} />
            <Tooltip contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 8, color: 'var(--text-primary)' }} />
            <Legend />
            <Line type="monotone" dataKey="value" stroke="#6366f1" strokeWidth={3} dot={{ r: 6 }} activeDot={{ r: 8 }} />
          </LineChart>
        );
      case 'area':
        return (
          <AreaChart {...commonProps}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
            <XAxis dataKey="label" stroke="var(--text-muted)" fontSize={12} />
            <YAxis stroke="var(--text-muted)" fontSize={12} />
            <Tooltip contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 8, color: 'var(--text-primary)' }} />
            <Area type="monotone" dataKey="value" stroke="#6366f1" fillOpacity={1} fill="url(#colorValue)" />
          </AreaChart>
        );
      case 'pie':
        return (
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={5}
              dataKey="value"
              nameKey="label"
              label
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 8, color: 'var(--text-primary)' }} />
            <Legend />
          </PieChart>
        );
      default:
        return (
          <BarChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
            <XAxis dataKey="label" stroke="var(--text-muted)" fontSize={12} />
            <YAxis stroke="var(--text-muted)" fontSize={12} />
            <Tooltip contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 8, color: 'var(--text-primary)' }} cursor={{ fill: 'var(--bg-secondary)', opacity: 0.4 }} />
            <Legend />
            <Bar dataKey="value" fill="#6366f1" radius={[4, 4, 0, 0]} />
          </BarChart>
        );
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Graphify</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Transform your data into beautiful visualizations</p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button className="btn btn-secondary" onClick={exportImage}><ImageIcon size={15} /> Save Image</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '1.5rem' }}>
        {/* Editor Side */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 16, padding: '1.25rem' }}>
            <h3 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '1rem' }}>Configuration</h3>
            
            <div style={{ marginBottom: '1rem' }}>
              <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>Chart Title</label>
              <input className="input-field" value={title} onChange={e => setTitle(e.target.value)} />
            </div>

            <div>
              <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: 8 }}>Chart Type</label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.5rem' }}>
                <button 
                  className={`btn ${chartType === 'bar' ? 'btn-primary' : 'btn-secondary'}`} 
                  onClick={() => setChartType('bar')} title="Bar Chart"
                ><BarChart3 size={18} /></button>
                <button 
                  className={`btn ${chartType === 'line' ? 'btn-primary' : 'btn-secondary'}`} 
                  onClick={() => setChartType('line')} title="Line Chart"
                ><LineIcon size={18} /></button>
                <button 
                  className={`btn ${chartType === 'area' ? 'btn-primary' : 'btn-secondary'}`} 
                  onClick={() => setChartType('area')} title="Area Chart"
                ><AreaIcon size={18} /></button>
                <button 
                  className={`btn ${chartType === 'pie' ? 'btn-primary' : 'btn-secondary'}`} 
                  onClick={() => setChartType('pie')} title="Pie Chart"
                ><PieIcon size={18} /></button>
              </div>
            </div>
          </div>

          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 16, padding: '1.25rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h3 style={{ fontSize: '0.9rem', fontWeight: 600 }}>Data Points</h3>
              <button className="btn btn-secondary" style={{ fontSize: '0.75rem', padding: '0.375rem 0.75rem' }} onClick={addRow}><Plus size={14} /> Add Row</button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxHeight: 350, overflowY: 'auto' }}>
              {data.map((row, i) => (
                <div key={row.id} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <div style={{ width: 24, fontSize: '0.75rem', color: 'var(--text-muted)', textAlign: 'center' }}>{i + 1}</div>
                  <input 
                    className="input-field" 
                    placeholder="Label" 
                    value={row.label} 
                    onChange={e => updateRow(row.id, 'label', e.target.value)}
                    style={{ flex: 1 }}
                  />
                  <input 
                    className="input-field" 
                    type="number" 
                    placeholder="Value" 
                    value={row.value} 
                    onChange={e => updateRow(row.id, 'value', e.target.value)}
                    style={{ width: 100 }}
                  />
                  <button onClick={() => deleteRow(row.id)} style={{ background: 'none', border: 'none', color: 'var(--color-danger)', cursor: 'pointer', padding: 4 }}>
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Chart Side */}
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 16, padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
          <div ref={chartRef} style={{ flex: 1, minHeight: 400, background: 'var(--bg-card)', borderRadius: 12 }}>
            <h4 style={{ textAlign: 'center', fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.5rem', color: 'var(--text-primary)' }}>{title}</h4>
            <div style={{ width: '100%', height: 350 }}>
              <ResponsiveContainer width="100%" height="100%">
                {renderChart()}
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
