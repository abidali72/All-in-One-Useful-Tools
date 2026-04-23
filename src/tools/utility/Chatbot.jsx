/* =========================================
   Help Chatbot — FAQ / tool guide
   Features: Pattern-matching responses,
   typing effect, tool recommendations
   ========================================= */
import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, MessageCircle } from 'lucide-react';

const RESPONSES = [
  { patterns: ['hello', 'hi', 'hey', 'greetings'], reply: "Hello! 👋 I'm ToolBox Pro's assistant. I can help you find the right tool. What do you need help with?" },
  { patterns: ['expense', 'spending', 'money track'], reply: "Try our **Expense Tracker** in the Daily Life section! It has charts, categories, and CSV export. All data saves locally." },
  { patterns: ['budget', 'income', 'allocat'], reply: "The **Budget Planner** lets you set monthly income and allocate to categories with progress bars. Find it under Daily Life." },
  { patterns: ['grocery', 'shopping list', 'food list'], reply: "Use the **Grocery List** tool — add items with prices, check them off, and see estimated totals. Under Daily Life." },
  { patterns: ['todo', 'task', 'reminder'], reply: "The **To-Do List** has priorities (High/Med/Low), due dates, and filters. For kanban-style, try **Project Board** under Work tools." },
  { patterns: ['routine', 'schedule', 'time block'], reply: "The **Routine Planner** has a 24-hour timeline with color-coded blocks. Perfect for day planning!" },
  { patterns: ['emi', 'loan', 'mortgage'], reply: "Use the **EMI Calculator** under Finance. Enter principal, rate, and tenure to see monthly EMI and amortization schedule." },
  { patterns: ['saving', 'goal', 'target'], reply: "The **Savings Goal Calculator** tracks progress toward your goals with monthly savings and interest calculations." },
  { patterns: ['profit', 'loss', 'business', 'revenue'], reply: "The **Profit & Loss Calculator** is perfect for small businesses — tracks revenue, COGS, and expenses with charts." },
  { patterns: ['currency', 'convert', 'exchange'], reply: "**Currency Converter** supports 50+ currencies with live rates! Works offline too with cached rates." },
  { patterns: ['split', 'bill', 'friends'], reply: "**Bill Splitter** divides costs among friends with tip calculation. Great for group dinners!" },
  { patterns: ['resume', 'cv'], reply: "**Resume Builder** has a form to fill in your details with live preview and PDF download. Under Work tools." },
  { patterns: ['invoice', 'billing', 'client'], reply: "**Invoice Generator** creates professional invoices with line items, tax, and PDF download. Under Work tools." },
  { patterns: ['kanban', 'project', 'board'], reply: "**Project Board** is a drag-and-drop kanban with To Do, In Progress, and Done columns." },
  { patterns: ['note', 'write', 'memo'], reply: "**Notes App** has autosave, multiple notes, and search. Write anything! Under Work tools." },
  { patterns: ['time track', 'hours', 'clock'], reply: "**Time Tracker** has a start/stop timer for different projects with session history." },
  { patterns: ['bmi', 'calorie', 'weight'], reply: "**BMI & Calorie Calculator** shows your BMI with a visual scale and calculates daily calorie needs." },
  { patterns: ['water', 'hydrat', 'drink'], reply: "**Water Tracker** lets you log cups throughout the day with a fun visual and streak tracking!" },
  { patterns: ['sleep', 'bed', 'rest'], reply: "**Sleep Tracker** logs bedtime/wake time, calculates duration, and shows weekly charts." },
  { patterns: ['habit', 'streak', 'daily'], reply: "**Habit Tracker** has a GitHub-style calendar, streaks, and daily check-offs. Build consistency!" },
  { patterns: ['pdf', 'image to pdf', 'convert image'], reply: "**Image to PDF** converts multiple images into a single PDF. Upload, arrange, and download." },
  { patterns: ['compress', 'reduce size', 'smaller'], reply: "**Image Compressor** reduces image file size with a quality slider and before/after preview." },
  { patterns: ['ocr', 'text from image', 'screenshot'], reply: "**Screenshot to Text (OCR)** extracts text from images using AI. Upload and copy the result!" },
  { patterns: ['password', 'secure', 'strong'], reply: "**Password Checker** analyzes strength and estimates crack time. Also generates secure passwords!" },
  { patterns: ['dark', 'light', 'theme', 'mode'], reply: "Toggle dark/light mode using the button at the bottom of the sidebar!" },
  { patterns: ['help', 'what can', 'feature'], reply: "I can help you find tools! We have 24 tools in 5 categories:\n\n📋 **Daily Life** — Expenses, Budget, Grocery, Todo, Routine\n💰 **Finance** — EMI, Savings, P&L, Currency, Bill Split\n💼 **Work** — Resume, Invoice, Kanban, Notes, Time\n❤️ **Health** — BMI, Water, Sleep, Habits\n⚡ **Utilities** — Image-PDF, Compress, OCR, Password\n\nWhat interests you?" },
  { patterns: ['thank', 'awesome', 'great'], reply: "You're welcome! Happy to help. Feel free to ask anytime! 😊" },
];

const DEFAULT_REPLY = "I'm not sure about that, but I can help you find tools! Try asking about: expenses, budgets, invoices, passwords, habits, or say **help** to see all categories.";

function getReply(input) {
  const lower = input.toLowerCase();
  for (const r of RESPONSES) {
    if (r.patterns.some(p => lower.includes(p))) return r.reply;
  }
  return DEFAULT_REPLY;
}

export default function Chatbot() {
  const [messages, setMessages] = useState([
    { role: 'bot', text: "Hi! 👋 I'm your ToolBox Pro assistant. Ask me about any tool or say **help** to see what's available!" },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const chatRef = useRef(null);

  useEffect(() => {
    chatRef.current?.scrollTo(0, chatRef.current.scrollHeight);
  }, [messages, typing]);

  const send = () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setTyping(true);

    // Simulate typing delay
    setTimeout(() => {
      setTyping(false);
      setMessages(prev => [...prev, { role: 'bot', text: getReply(userMsg) }]);
    }, 600 + Math.random() * 800);
  };

  return (
    <div>
      <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.25rem' }}>Help Chatbot</h2>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>Ask me about any tool!</p>

      <div style={{
        background: 'var(--bg-card)', border: '1px solid var(--border-color)',
        borderRadius: 14, overflow: 'hidden', maxWidth: 600,
        display: 'flex', flexDirection: 'column', height: 500,
      }}>
        {/* Chat messages */}
        <div ref={chatRef} style={{
          flex: 1, overflowY: 'auto', padding: '1rem',
          display: 'flex', flexDirection: 'column', gap: '0.75rem',
        }}>
          {messages.map((msg, i) => (
            <div key={i} style={{
              display: 'flex', gap: '0.5rem',
              flexDirection: msg.role === 'user' ? 'row-reverse' : 'row',
              alignItems: 'flex-start',
            }}>
              <div style={{
                width: 30, height: 30, borderRadius: 8,
                background: msg.role === 'bot' ? '#6366f122' : '#10b98122',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}>
                {msg.role === 'bot' ? <Bot size={16} style={{ color: '#6366f1' }} /> : <User size={16} style={{ color: '#10b981' }} />}
              </div>
              <div style={{
                maxWidth: '75%',
                padding: '0.625rem 0.875rem',
                borderRadius: msg.role === 'user' ? '14px 14px 4px 14px' : '14px 14px 14px 4px',
                background: msg.role === 'user' ? 'var(--accent-primary)' : 'var(--bg-secondary)',
                color: msg.role === 'user' ? 'white' : 'var(--text-primary)',
                fontSize: '0.85rem', lineHeight: 1.5,
                whiteSpace: 'pre-line',
              }}>
                {msg.text.split('**').map((part, j) => j % 2 === 1 ? <strong key={j}>{part}</strong> : part)}
              </div>
            </div>
          ))}

          {typing && (
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
              <div style={{ width: 30, height: 30, borderRadius: 8, background: '#6366f122', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Bot size={16} style={{ color: '#6366f1' }} />
              </div>
              <div style={{
                padding: '0.75rem 1rem', borderRadius: '14px 14px 14px 4px',
                background: 'var(--bg-secondary)', display: 'flex', gap: 4,
              }}>
                {[0, 1, 2].map(i => (
                  <div key={i} style={{
                    width: 6, height: 6, borderRadius: '50%', background: 'var(--text-muted)',
                    animation: 'bounce-subtle 1s infinite',
                    animationDelay: `${i * 0.15}s`,
                  }} />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Quick actions */}
        <div style={{ padding: '0.5rem 1rem 0', display: 'flex', gap: '0.375rem', flexWrap: 'wrap' }}>
          {['Help', 'Expense tracking', 'Password tools', 'Health tools'].map(q => (
            <button key={q} onClick={() => { setInput(q); }}
              className="btn btn-secondary" style={{ fontSize: '0.7rem', padding: '0.25rem 0.625rem' }}>
              {q}
            </button>
          ))}
        </div>

        {/* Input */}
        <div style={{ padding: '0.75rem', borderTop: '1px solid var(--border-color)', display: 'flex', gap: '0.5rem' }}>
          <input
            className="input-field"
            placeholder="Ask about any tool..."
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && send()}
            style={{ flex: 1 }}
          />
          <button className="btn btn-primary" onClick={send} disabled={!input.trim()}>
            <Send size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
