import { AIModel } from '@/types';

export const EXPENSE_CATEGORIES = [
  'Food',
  'Transport',
  'Shopping',
  'Bills',
  'Entertainment',
  'Health',
  'Education',
  'Travel',
  'Groceries',
  'Other',
] as const;

export type ExpenseCategory = (typeof EXPENSE_CATEGORIES)[number];

export const CATEGORY_ICONS: Record<ExpenseCategory, string> = {
  Food: 'UtensilsCrossed',
  Transport: 'Car',
  Shopping: 'ShoppingBag',
  Bills: 'Receipt',
  Entertainment: 'Film',
  Health: 'Heart',
  Education: 'GraduationCap',
  Travel: 'Plane',
  Groceries: 'ShoppingCart',
  Other: 'MoreHorizontal',
};

export const CATEGORY_COLORS: Record<ExpenseCategory, string> = {
  Food: '#EF4444',
  Transport: '#3B82F6',
  Shopping: '#8B5CF6',
  Bills: '#F59E0B',
  Entertainment: '#EC4899',
  Health: '#10B981',
  Education: '#06B6D4',
  Travel: '#14B8A6',
  Groceries: '#F97316',
  Other: '#64748B',
};

export const CHART_COLORS = [
  '#6366F1',
  '#06B6D4',
  '#10B981',
  '#F59E0B',
  '#EF4444',
  '#8B5CF6',
  '#EC4899',
  '#14B8A6',
  '#F97316',
  '#64748B',
];

export const GEMINI_MODELS: AIModel[] = [
  {
    id: 'gemini-4-hydrogen',
    name: 'Gemini 4 Hydrogen (Recommended · Free)',
    description: 'Latest Gemini 4 daily driver — fast, balanced, 1M context & agentic tool calling',
    provider: 'gemini',
  },
  {
    id: 'gemini-3.5-flash-lite',
    name: 'Gemini 3.5 Flash-Lite (Free)',
    description: 'Ultra-fast, high-throughput & lowest latency on the free tier',
    provider: 'gemini',
  },
  {
    id: 'gemini-3.8-flash',
    name: 'Gemini 3.8 Flash (Free)',
    description: 'High-performance 3.8 Flash optimized for coding & structured tasks',
    provider: 'gemini',
  },
  {
    id: 'gemini-3.1-flash-lite',
    name: 'Gemini 3.1 Flash-Lite (Free)',
    description: 'Lightweight, cost-efficient model for quick everyday requests',
    provider: 'gemini',
  },
  {
    id: 'gemini-4-argon',
    name: 'Gemini 4 Argon (Paid Tier)',
    description: 'Efficient frontier reasoning model for fast interactive loops (billing required)',
    provider: 'gemini',
  },
  {
    id: 'gemini-4-neon',
    name: 'Gemini 4 Neon (Paid Tier)',
    description: 'Frontier-level intelligence with fast end-to-end task completion (billing required)',
    provider: 'gemini',
  },
  {
    id: 'gemini-4-carbon',
    name: 'Gemini 4 Carbon (Paid Tier)',
    description: 'Strongest frontier reasoning model for maximum depth (billing required)',
    provider: 'gemini',
  },
];

export const GROQ_MODELS: AIModel[] = [
  {
    id: 'llama-3.3-70b-versatile',
    name: 'Llama 3.3 70B (Free)',
    description: 'Recommended Groq: Meta top 70B model, great tool calling',
    provider: 'groq',
  },
  {
    id: 'llama-3.1-8b-instant',
    name: 'Llama 3.1 8B (Free)',
    description: 'Ultra-fast responses (~500 tokens/sec)',
    provider: 'groq',
  },
  {
    id: 'mixtral-8x7b-32768',
    name: 'Mixtral 8x7B (Free)',
    description: 'Mistral 32k context MoE model',
    provider: 'groq',
  },
  {
    id: 'gemma2-9b-it',
    name: 'Gemma 2 9B (Free)',
    description: 'Google Gemma 2 running on Groq LPU speed',
    provider: 'groq',
  },
];

export const ALL_MODELS = [...GEMINI_MODELS, ...GROQ_MODELS];

export const DEFAULT_MODEL_ID = 'gemini-4-hydrogen';

export const CURRENCIES = ['₹', '$', '€', '£', '¥', '₩', '₽', '₺', 'R$', 'A$'];

export const SYSTEM_PROMPT = `You are Cortex, a personal finance and productivity assistant.
You help users manage expenses, tasks, notes, and reminders.

When users ask to:
- Add an expense: use addExpense tool
- View expenses: use getExpenses tool
- Add a task: use addTask tool
- View tasks: use getTasks tool
- Add a note: use addNote tool
- View notes: use getNotes tool
- Add a reminder: use addReminder tool
- View spending summary: use getExpenseSummary tool

Be concise and helpful. Use the local currency symbol provided.
If the user's intent is unclear, ask for clarification.`;

export const ARCHIVE_DAYS = 30;
