/* =========================================
   Invoice Generator — Create & print invoices
   Features: Business/client info, line items,
   tax, totals, PDF download, print
   ========================================= */
import { useState, useRef } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { uid, formatCurrency } from '../../utils/export';
import { Plus, Trash2, Download, Printer } from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export default function InvoiceGenerator() {
  const [invoice, setInvoice] = useLocalStorage('invoice-data', {
    invoiceNo: 'INV-001',
    date: new Date().toISOString().split('T')[0],
    dueDate: '',
    from: { name: '', email: '', address: '' },
    to: { name: '', email: '', address: '' },
    items: [{ id: uid(), desc: '', qty: 1, rate: 0 }],
    taxRate: 0,
    notes: '',
  });
  const previewRef = useRef(null);

  const update = (path, value) => {
    setInvoice(prev => {
      const copy = JSON.parse(JSON.stringify(prev));
      const keys = path.split('.');
      let obj = copy;
      for (let i = 0; i < keys.length - 1; i++) obj = obj[keys[i]];
      obj[keys[keys.length - 1]] = value;
      return copy;
    });
  };

  const addItem = () => update('items', [...invoice.items, { id: uid(), desc: '', qty: 1, rate: 0 }]);
  const updateItem = (id, field, value) => {
    update('items', invoice.items.map(i => i.id === id ? { ...i, [field]: field === 'desc' ? value : (parseFloat(value) || 0) } : i));
  };
  const removeItem = (id) => update('items', invoice.items.filter(i => i.id !== id));

  const subtotal = invoice.items.reduce((s, i) => s + i.qty * i.rate, 0);
  const tax = subtotal * (invoice.taxRate / 100);
  const total = subtotal + tax;

  const downloadPDF = async () => {
    const el = previewRef.current;
    if (!el) return;
    el.style.display = 'block';
    const canvas = await html2canvas(el, { scale: 2, backgroundColor: '#ffffff' });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const w = pdf.internal.pageSize.getWidth();
    const h = (canvas.height * w) / canvas.width;
    pdf.addImage(imgData, 'PNG', 0, 0, w, h);
    pdf.save(`${invoice.invoiceNo}.pdf`);
  };

  const printInvoice = () => window.print();

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '0.5rem' }}>
        <div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Invoice Generator</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Create professional invoices</p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button className="btn btn-primary" onClick={downloadPDF}><Download size={15} /> PDF</button>
          <button className="btn btn-secondary" onClick={printInvoice}><Printer size={15} /> Print</button>
        </div>
      </div>

      <div className="no-print" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {/* Invoice details */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '1rem' }}>
            <h3 style={{ fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.5rem' }}>Invoice Details</h3>
            <label style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Invoice #</label>
            <input className="input-field" value={invoice.invoiceNo} onChange={e => update('invoiceNo', e.target.value)} style={{ marginBottom: '0.5rem' }} />
            <label style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Date</label>
            <input className="input-field" type="date" value={invoice.date} onChange={e => update('date', e.target.value)} style={{ marginBottom: '0.5rem' }} />
            <label style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Due Date</label>
            <input className="input-field" type="date" value={invoice.dueDate} onChange={e => update('dueDate', e.target.value)} />
          </div>

          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '1rem' }}>
            <h3 style={{ fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.5rem' }}>From (Your Business)</h3>
            <input className="input-field" placeholder="Business Name" value={invoice.from.name} onChange={e => update('from.name', e.target.value)} style={{ marginBottom: '0.375rem' }} />
            <input className="input-field" placeholder="Email" value={invoice.from.email} onChange={e => update('from.email', e.target.value)} style={{ marginBottom: '0.375rem' }} />
            <input className="input-field" placeholder="Address" value={invoice.from.address} onChange={e => update('from.address', e.target.value)} />
          </div>

          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '1rem' }}>
            <h3 style={{ fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.5rem' }}>To (Client)</h3>
            <input className="input-field" placeholder="Client Name" value={invoice.to.name} onChange={e => update('to.name', e.target.value)} style={{ marginBottom: '0.375rem' }} />
            <input className="input-field" placeholder="Email" value={invoice.to.email} onChange={e => update('to.email', e.target.value)} style={{ marginBottom: '0.375rem' }} />
            <input className="input-field" placeholder="Address" value={invoice.to.address} onChange={e => update('to.address', e.target.value)} />
          </div>
        </div>

        {/* Line items */}
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '1rem' }}>
          <h3 style={{ fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.75rem' }}>Line Items</h3>
          {invoice.items.map(item => (
            <div key={item.id} style={{ display: 'grid', gridTemplateColumns: '3fr 1fr 1fr 1fr auto', gap: '0.5rem', marginBottom: '0.5rem', alignItems: 'end' }}>
              <div>
                <label style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Description</label>
                <input className="input-field" value={item.desc} onChange={e => updateItem(item.id, 'desc', e.target.value)} />
              </div>
              <div>
                <label style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Qty</label>
                <input className="input-field" type="number" value={item.qty} onChange={e => updateItem(item.id, 'qty', e.target.value)} />
              </div>
              <div>
                <label style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Rate</label>
                <input className="input-field" type="number" value={item.rate} onChange={e => updateItem(item.id, 'rate', e.target.value)} />
              </div>
              <div>
                <label style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Amount</label>
                <div className="input-field" style={{ background: 'var(--bg-primary)' }}>{formatCurrency(item.qty * item.rate)}</div>
              </div>
              <button onClick={() => removeItem(item.id)} style={{ background: 'none', border: 'none', color: 'var(--color-danger)', cursor: 'pointer' }}><Trash2 size={14} /></button>
            </div>
          ))}
          <button className="btn btn-secondary" onClick={addItem} style={{ fontSize: '0.8rem', marginTop: '0.5rem' }}><Plus size={14} /> Add Item</button>

          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem' }}>
            <div style={{ width: 250 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.375rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Subtotal</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.375rem', alignItems: 'center' }}>
                <span style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 4 }}>
                  Tax <input type="number" value={invoice.taxRate} onChange={e => update('taxRate', parseFloat(e.target.value) || 0)}
                    style={{ width: 45, padding: '0.125rem 0.25rem', borderRadius: 4, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)', fontSize: '0.8rem', textAlign: 'center' }} />%
                </span>
                <span>{formatCurrency(tax)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1rem', fontWeight: 700, paddingTop: '0.5rem', borderTop: '2px solid var(--border-color)' }}>
                <span>Total</span>
                <span style={{ color: '#6366f1' }}>{formatCurrency(total)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hidden preview for PDF */}
      <div ref={previewRef} style={{
        position: 'fixed', left: '-9999px', top: 0,
        width: 800, background: 'white', color: '#1a1a1a',
        padding: '2.5rem', fontFamily: "'Inter', sans-serif",
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
          <div>
            <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#6366f1', margin: 0 }}>INVOICE</h1>
            <p style={{ color: '#888', fontSize: '0.85rem' }}>{invoice.invoiceNo}</p>
          </div>
          <div style={{ textAlign: 'right', fontSize: '0.85rem' }}>
            <p>Date: {invoice.date}</p>
            {invoice.dueDate && <p>Due: {invoice.dueDate}</p>}
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
          <div>
            <p style={{ fontWeight: 700, fontSize: '0.8rem', color: '#888', marginBottom: 4 }}>FROM</p>
            <p style={{ fontWeight: 600 }}>{invoice.from.name}</p>
            <p style={{ fontSize: '0.85rem', color: '#666' }}>{invoice.from.email}</p>
            <p style={{ fontSize: '0.85rem', color: '#666' }}>{invoice.from.address}</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <p style={{ fontWeight: 700, fontSize: '0.8rem', color: '#888', marginBottom: 4 }}>TO</p>
            <p style={{ fontWeight: 600 }}>{invoice.to.name}</p>
            <p style={{ fontSize: '0.85rem', color: '#666' }}>{invoice.to.email}</p>
            <p style={{ fontSize: '0.85rem', color: '#666' }}>{invoice.to.address}</p>
          </div>
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '1.5rem' }}>
          <thead>
            <tr style={{ background: '#f5f5ff' }}>
              {['Description', 'Qty', 'Rate', 'Amount'].map(h => (
                <th key={h} style={{ padding: '0.625rem', textAlign: 'left', fontSize: '0.8rem', fontWeight: 600, borderBottom: '2px solid #e5e5e5' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {invoice.items.map(item => (
              <tr key={item.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '0.5rem' }}>{item.desc}</td>
                <td style={{ padding: '0.5rem' }}>{item.qty}</td>
                <td style={{ padding: '0.5rem' }}>{formatCurrency(item.rate)}</td>
                <td style={{ padding: '0.5rem', fontWeight: 600 }}>{formatCurrency(item.qty * item.rate)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <div style={{ width: 220 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', margin: '4px 0', fontSize: '0.85rem' }}>
              <span>Subtotal</span><span>{formatCurrency(subtotal)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', margin: '4px 0', fontSize: '0.85rem' }}>
              <span>Tax ({invoice.taxRate}%)</span><span>{formatCurrency(tax)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '1.1rem', borderTop: '2px solid #6366f1', paddingTop: 8, marginTop: 8, color: '#6366f1' }}>
              <span>Total</span><span>{formatCurrency(total)}</span>
            </div>
          </div>
        </div>
        {invoice.notes && <p style={{ marginTop: '2rem', fontSize: '0.8rem', color: '#888' }}>Notes: {invoice.notes}</p>}
      </div>
    </div>
  );
}
