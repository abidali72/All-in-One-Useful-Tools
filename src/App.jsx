/* =========================================
   App.jsx — Main Application Layout
   Root component: sidebar + header + tool views
   ========================================= */
import { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import Dashboard from './components/layout/Dashboard';
import tools from './data/tools';

// Daily Life Tools
import ExpenseTracker from './tools/daily/ExpenseTracker';
import BudgetPlanner from './tools/daily/BudgetPlanner';
import GroceryList from './tools/daily/GroceryList';
import TodoList from './tools/daily/TodoList';
import RoutinePlanner from './tools/daily/RoutinePlanner';

// Finance Tools
import EMICalculator from './tools/finance/EMICalculator';
import SavingsGoal from './tools/finance/SavingsGoal';
import ProfitLoss from './tools/finance/ProfitLoss';
import CurrencyConverter from './tools/finance/CurrencyConverter';
import BillSplitter from './tools/finance/BillSplitter';

// Work & Study Tools
import ResumeBuilder from './tools/work/ResumeBuilder';
import InvoiceGenerator from './tools/work/InvoiceGenerator';
import KanbanBoard from './tools/work/KanbanBoard';
import NotesApp from './tools/work/NotesApp';
import TimeTracker from './tools/work/TimeTracker';

// Health Tools
import BMICalorie from './tools/health/BMICalorie';
import WaterTracker from './tools/health/WaterTracker';
import SleepTracker from './tools/health/SleepTracker';
import HabitTracker from './tools/health/HabitTracker';

// Utility Tools
import ImageToPDF from './tools/utility/ImageToPDF';
import ImageCompressor from './tools/utility/ImageCompressor';
import OCRTool from './tools/utility/OCRTool';
import PasswordChecker from './tools/utility/PasswordChecker';
import Chatbot from './tools/utility/Chatbot';
import Graphify from './tools/utility/Graphify';

// Map tool IDs to components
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
              <ToolComponent />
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
