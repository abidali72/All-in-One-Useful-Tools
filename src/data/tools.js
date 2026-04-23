/* =========================================
   Tools Data Registry
   Defines all 24 tools with metadata
   ========================================= */

import {
  Receipt, Wallet, ShoppingCart, CheckSquare, Clock,
  Calculator, PiggyBank, TrendingUp, ArrowLeftRight, Split,
  FileText, FileSpreadsheet, Kanban, StickyNote, Timer,
  Heart, Droplets, Moon, Target,
  FileImage, ImageDown, ScanText, ShieldCheck, MessageCircle, BarChart3
} from 'lucide-react';

const tools = [
  // ── Daily Life Tools ──
  {
    id: 'expense-tracker',
    name: 'Expense Tracker',
    description: 'Track spending with charts & categories',
    category: 'daily',
    icon: Receipt,
    color: '#6366f1',
  },
  {
    id: 'budget-planner',
    name: 'Budget Planner',
    description: 'Plan monthly budgets by category',
    category: 'daily',
    icon: Wallet,
    color: '#6366f1',
  },
  {
    id: 'grocery-list',
    name: 'Grocery List',
    description: 'Plan groceries with price estimation',
    category: 'daily',
    icon: ShoppingCart,
    color: '#6366f1',
  },
  {
    id: 'todo-list',
    name: 'To-Do List',
    description: 'Tasks with priorities & reminders',
    category: 'daily',
    icon: CheckSquare,
    color: '#6366f1',
  },
  {
    id: 'routine-planner',
    name: 'Routine Planner',
    description: 'Plan your day with time blocks',
    category: 'daily',
    icon: Clock,
    color: '#6366f1',
  },

  // ── Finance Tools ──
  {
    id: 'emi-calculator',
    name: 'EMI Calculator',
    description: 'Calculate loan EMI & amortization',
    category: 'finance',
    icon: Calculator,
    color: '#10b981',
  },
  {
    id: 'savings-goal',
    name: 'Savings Goal',
    description: 'Track progress toward savings goals',
    category: 'finance',
    icon: PiggyBank,
    color: '#10b981',
  },
  {
    id: 'profit-loss',
    name: 'Profit & Loss',
    description: 'Calculate business profit & loss',
    category: 'finance',
    icon: TrendingUp,
    color: '#10b981',
  },
  {
    id: 'currency-converter',
    name: 'Currency Converter',
    description: 'Convert between 150+ currencies',
    category: 'finance',
    icon: ArrowLeftRight,
    color: '#10b981',
  },
  {
    id: 'bill-splitter',
    name: 'Bill Splitter',
    description: 'Split bills among friends easily',
    category: 'finance',
    icon: Split,
    color: '#10b981',
  },

  // ── Work & Study Tools ──
  {
    id: 'resume-builder',
    name: 'Resume Builder',
    description: 'Build & download professional resumes',
    category: 'work',
    icon: FileText,
    color: '#f59e0b',
  },
  {
    id: 'invoice-generator',
    name: 'Invoice Generator',
    description: 'Create & print professional invoices',
    category: 'work',
    icon: FileSpreadsheet,
    color: '#f59e0b',
  },
  {
    id: 'kanban-board',
    name: 'Project Board',
    description: 'Kanban-style project task manager',
    category: 'work',
    icon: Kanban,
    color: '#f59e0b',
  },
  {
    id: 'notes-app',
    name: 'Notes App',
    description: 'Quick notes with autosave',
    category: 'work',
    icon: StickyNote,
    color: '#f59e0b',
  },
  {
    id: 'time-tracker',
    name: 'Time Tracker',
    description: 'Track work hours per project',
    category: 'work',
    icon: Timer,
    color: '#f59e0b',
  },

  // ── Health & Personal ──
  {
    id: 'bmi-calorie',
    name: 'BMI & Calories',
    description: 'Calculate BMI & daily calorie needs',
    category: 'health',
    icon: Heart,
    color: '#ef4444',
  },
  {
    id: 'water-tracker',
    name: 'Water Tracker',
    description: 'Track daily water intake',
    category: 'health',
    icon: Droplets,
    color: '#ef4444',
  },
  {
    id: 'sleep-tracker',
    name: 'Sleep Tracker',
    description: 'Log sleep hours & view trends',
    category: 'health',
    icon: Moon,
    color: '#ef4444',
  },
  {
    id: 'habit-tracker',
    name: 'Habit Tracker',
    description: 'Build habits with streak tracking',
    category: 'health',
    icon: Target,
    color: '#ef4444',
  },

  // ── Smart Utilities ──
  {
    id: 'image-to-pdf',
    name: 'Image to PDF',
    description: 'Convert images to PDF documents',
    category: 'utility',
    icon: FileImage,
    color: '#8b5cf6',
  },
  {
    id: 'image-compressor',
    name: 'Image Compressor',
    description: 'Compress images to reduce file size',
    category: 'utility',
    icon: ImageDown,
    color: '#8b5cf6',
  },
  {
    id: 'ocr-tool',
    name: 'Screenshot to Text',
    description: 'Extract text from images (OCR)',
    category: 'utility',
    icon: ScanText,
    color: '#8b5cf6',
  },
  {
    id: 'password-checker',
    name: 'Password Checker',
    description: 'Check password strength & generate',
    category: 'utility',
    icon: ShieldCheck,
    color: '#8b5cf6',
  },
  {
    id: 'chatbot',
    name: 'Help Chatbot',
    description: 'Get help finding the right tool',
    category: 'utility',
    icon: MessageCircle,
    color: '#8b5cf6',
  },
  {
    id: 'graphify',
    name: 'Graphify',
    description: 'Transform data into beautiful charts',
    category: 'utility',
    icon: BarChart3,
    color: '#8b5cf6',
  },
];

export const categories = [
  { id: 'daily', name: 'Daily Life', emoji: '📋', color: '#6366f1' },
  { id: 'finance', name: 'Finance', emoji: '💰', color: '#10b981' },
  { id: 'work', name: 'Work & Study', emoji: '💼', color: '#f59e0b' },
  { id: 'health', name: 'Health', emoji: '❤️', color: '#ef4444' },
  { id: 'utility', name: 'Utilities', emoji: '⚡', color: '#8b5cf6' },
];

export default tools;
