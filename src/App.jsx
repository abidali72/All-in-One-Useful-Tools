/* =========================================
   App.jsx — Main Application Layout
   Root component: sidebar + header + tool views
   ========================================= */
import { useState, lazy, Suspense } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import Dashboard from './components/layout/Dashboard';
import tools from './data/tools';

// ⚡ Bolt Optimization: Dynamic imports with React.lazy for code splitting.
// Lazy loading heavy tool components and dependencies (like recharts, tesseract.js, jspdf, html2canvas)
// reduces initial bundle size significantly (~1.4MB -> ~60KB main chunk), enabling faster initial load time.

// Daily Life Tools
const ExpenseTracker = lazy(() => import('./tools/daily/ExpenseTracker'));
const BudgetPlanner = lazy(() => import('./tools/daily/BudgetPlanner'));
const GroceryList = lazy(() => import('./tools/daily/GroceryList'));
const TodoList = lazy(() => import('./tools/daily/TodoList'));
const RoutinePlanner = lazy(() => import('./tools/daily/RoutinePlanner'));

// Finance Tools
const EMICalculator = lazy(() => import('./tools/finance/EMICalculator'));
const SavingsGoal = lazy(() => import('./tools/finance/SavingsGoal'));
const ProfitLoss = lazy(() => import('./tools/finance/ProfitLoss'));
const CurrencyConverter = lazy(() => import('./tools/finance/CurrencyConverter'));
const BillSplitter = lazy(() => import('./tools/finance/BillSplitter'));

// Work & Study Tools
const ResumeBuilder = lazy(() => import('./tools/work/ResumeBuilder'));
const InvoiceGenerator = lazy(() => import('./tools/work/InvoiceGenerator'));
const KanbanBoard = lazy(() => import('./tools/work/KanbanBoard'));
const NotesApp = lazy(() => import('./tools/work/NotesApp'));
const TimeTracker = lazy(() => import('./tools/work/TimeTracker'));

// Health Tools
const BMICalorie = lazy(() => import('./tools/health/BMICalorie'));
const WaterTracker = lazy(() => import('./tools/health/WaterTracker'));
const SleepTracker = lazy(() => import('./tools/health/SleepTracker'));
const HabitTracker = lazy(() => import('./tools/health/HabitTracker'));

// Utility Tools
const ImageToPDF = lazy(() => import('./tools/utility/ImageToPDF'));
const ImageCompressor = lazy(() => import('./tools/utility/ImageCompressor'));
const OCRTool = lazy(() => import('./tools/utility/OCRTool'));
const PasswordChecker = lazy(() => import('./tools/utility/PasswordChecker'));
const Chatbot = lazy(() => import('./tools/utility/Chatbot'));
const Graphify = lazy(() => import('./tools/utility/Graphify'));

// Map tool IDs to lazy loaded components
const toolComponents = {
  'expense-tracker': ExpenseTracker,
  'budget-planner': BudgetPlanner,
  'grocery-list': GroceryList,
  'todo-list': TodoList,
  'routine-planner': RoutinePlanner,
  'emi-calculator': EMICalculator,
  'savings-goal': SavingsGoal,
  'profit-loss': ProfitLoss,
  'currency-converter': CurrencyConverter,
  'bill-splitter': BillSplitter,
  'resume-builder': ResumeBuilder,
  'invoice-generator': InvoiceGenerator,
  'kanban-board': KanbanBoard,
  'notes-app': NotesApp,
  'time-tracker': TimeTracker,
  'bmi-calorie': BMICalorie,
  'water-tracker': WaterTracker,
  'sleep-tracker': SleepTracker,
  'habit-tracker': HabitTracker,
  'image-to-pdf': ImageToPDF,
  'image-compressor': ImageCompressor,
  'ocr-tool': OCRTool,
  'password-checker': PasswordChecker,
  'chatbot': Chatbot,
  'graphify': Graphify,
};

function LoadingFallback() {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '200px', color: 'var(--text-muted)' }}>
      <div className="animate-spin" style={{ width: '24px', height: '24px', border: '2px solid currentColor', borderTopColor: 'transparent', borderRadius: '50%' }} />
    </div>
  );
}

function AppContent() {
  const [activeTool, setActiveTool] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const activeToolData = tools.find(t => t.id === activeTool);
  const ToolComponent = activeTool ? toolComponents[activeTool] : null;

  const handleSelectTool = (id) => {
    setActiveTool(id);
    setSearchQuery('');
  };

  return (
    <div className="app-layout">
      <Sidebar
        activeTool={activeTool}
        onSelectTool={handleSelectTool}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          style={{
            position: 'fixed', inset: 0,
            background: 'rgba(0,0,0,0.5)',
            zIndex: 35,
          }}
          className="md:hidden"
        />
      )}

      <div className="main-content">
        <Header
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onMenuToggle={() => setSidebarOpen(s => !s)}
          title={activeToolData?.name || 'Dashboard'}
        />

        <main>
          {ToolComponent ? (
            <div key={activeTool} className="animate-fade-in" style={{ padding: '1.5rem' }}>
              <Suspense fallback={<LoadingFallback />}>
                <ToolComponent />
              </Suspense>
            </div>
          ) : (
            <Dashboard
              searchQuery={searchQuery}
              onSelectTool={handleSelectTool}
            />
          )}
        </main>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .md\\:hidden { }
        }
        @media (min-width: 769px) {
          .md\\:hidden { display: none !important; }
        }
      `}</style>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
