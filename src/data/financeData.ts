export interface Transaction {
  id: string;
  type: 'income' | 'expense';
  category: string;
  description: string;
  amount: number;
  date: string;
  status: 'completed' | 'pending';
}

export interface Budget {
  id: string;
  category: string;
  planned: number;
  spent: number;
  remaining: number;
}

export const transactions: Transaction[] = [
  {
    id: '1',
    type: 'income',
    category: 'Продажи',
    description: 'Заказ №1234',
    amount: 150000,
    date: '2024-01-10',
    status: 'completed'
  },
  {
    id: '2',
    type: 'income',
    category: 'Продажи',
    description: 'Заказ №1235',
    amount: 85000,
    date: '2024-01-12',
    status: 'completed'
  },
  {
    id: '3',
    type: 'expense',
    category: 'Материалы',
    description: 'Кожа коричневая',
    amount: 45000,
    date: '2024-01-08',
    status: 'completed'
  },
  {
    id: '4',
    type: 'expense',
    category: 'Зарплата',
    description: 'Зарплата сотрудников',
    amount: 280000,
    date: '2024-01-15',
    status: 'pending'
  },
  {
    id: '5',
    type: 'expense',
    category: 'Электричество',
    description: 'Оплата за декабрь',
    amount: 15000,
    date: '2024-01-05',
    status: 'completed'
  },
  {
    id: '6',
    type: 'expense',
    category: 'Материалы',
    description: 'Фурнитура',
    amount: 32000,
    date: '2024-01-14',
    status: 'completed'
  },
  {
    id: '7',
    type: 'income',
    category: 'Продажи',
    description: 'Заказ №1236',
    amount: 120000,
    date: '2024-01-18',
    status: 'pending'
  }
];

export const budgets: Budget[] = [
  {
    id: '1',
    category: 'Материалы',
    planned: 500000,
    spent: 287000,
    remaining: 213000
  },
  {
    id: '2',
    category: 'Зарплата',
    planned: 1200000,
    spent: 980000,
    remaining: 220000
  },
  {
    id: '3',
    category: 'Реклама',
    planned: 100000,
    spent: 68000,
    remaining: 32000
  },
  {
    id: '4',
    category: 'Оборудование',
    planned: 200000,
    spent: 50000,
    remaining: 150000
  },
  {
    id: '5',
    category: 'Прочее',
    planned: 150000,
    spent: 89000,
    remaining: 61000
  }
];

export const monthlyRevenue = [
  { month: 'Авг', income: 320000, expense: 280000 },
  { month: 'Сен', income: 350000, expense: 290000 },
  { month: 'Окт', income: 380000, expense: 310000 },
  { month: 'Ноя', income: 420000, expense: 340000 },
  { month: 'Дек', income: 480000, expense: 360000 },
  { month: 'Янв', income: 355000, expense: 372000 }
];

export const financeStats = {
  totalIncome: transactions.filter(t => t.type === 'income' && t.status === 'completed').reduce((sum, t) => sum + t.amount, 0),
  totalExpenses: transactions.filter(t => t.type === 'expense' && t.status === 'completed').reduce((sum, t) => sum + t.amount, 0),
  pendingIncome: transactions.filter(t => t.type === 'income' && t.status === 'pending').reduce((sum, t) => sum + t.amount, 0),
  pendingExpenses: transactions.filter(t => t.type === 'expense' && t.status === 'pending').reduce((sum, t) => sum + t.amount, 0),
  totalBudget: budgets.reduce((sum, b) => sum + b.planned, 0),
  totalSpent: budgets.reduce((sum, b) => sum + b.spent, 0),
  balance: 0 // Will be calculated
};

financeStats.balance = financeStats.totalIncome - financeStats.totalExpenses;