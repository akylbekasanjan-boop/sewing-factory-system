import express from 'express';
import { z } from 'zod';

const router = express.Router();

// Validation schema
const transactionSchema = z.object({
  transactionNumber: z.string(),
  type: z.enum(['INCOME', 'EXPENSE']),
  category: z.string(),
  description: z.string(),
  amount: z.number().positive(),
  status: z.enum(['PENDING', 'COMPLETED', 'CANCELLED']).default('PENDING'),
  dueDate: z.string().optional(),
  orderId: z.string().optional(),
  invoiceFile: z.string().optional(),
  notes: z.string().optional(),
  createdBy: z.string().optional()
});

// Get all transactions
router.get('/', async (req: any, res) => {
  try {
    const { type, status, startDate, endDate, summary } = req.query;

    // If summary parameter is present, return summary stats
    if (summary) {
      return res.redirect('/api/finance/stats/summary?' + new URLSearchParams(req.query as any).toString());
    }

    const where: any = {};
    if (type) where.type = type;
    if (status) where.status = status;
    if (startDate || endDate) {
      where.date = {};
      if (startDate) where.date.gte = new Date(startDate);
      if (endDate) where.date.lte = new Date(endDate);
    }

    const transactions = await req.prisma.financeTransaction.findMany({
      where,
      orderBy: { date: 'desc' }
    });

    res.json(transactions);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Get transaction by ID
router.get('/:id', async (req: any, res) => {
  try {
    const transaction = await req.prisma.financeTransaction.findUnique({
      where: { id: req.params.id }
    });

    if (!transaction) {
      return res.status(404).json({ error: 'Transaction not found' });
    }

    res.json(transaction);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Create new transaction
router.post('/', async (req: any, res) => {
  try {
    const data = transactionSchema.parse(req.body);

    const transaction = await req.prisma.financeTransaction.create({
      data
    });

    res.status(201).json(transaction);
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return res.status(400).json({ error: error.errors });
    }
    res.status(500).json({ error: error.message });
  }
});

// Update transaction
router.put('/:id', async (req: any, res) => {
  try {
    const data = transactionSchema.partial().parse(req.body);

    const transaction = await req.prisma.financeTransaction.update({
      where: { id: req.params.id },
      data
    });

    res.json(transaction);
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return res.status(400).json({ error: error.errors });
    }
    res.status(500).json({ error: error.message });
  }
});

// Delete transaction
router.delete('/:id', async (req: any, res) => {
  try {
    await req.prisma.financeTransaction.delete({
      where: { id: req.params.id }
    });

    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Get finance statistics
router.get('/stats/summary', async (req: any, res) => {
  try {
    const { startDate, endDate } = req.query;

    const dateFilter: any = {};
    if (startDate || endDate) {
      dateFilter.date = {};
      if (startDate) dateFilter.date.gte = new Date(startDate);
      if (endDate) dateFilter.date.lte = new Date(endDate);
    }

    const [totalIncome, totalExpense, pendingTransactions, completedTransactions] = await Promise.all([
      req.prisma.financeTransaction.aggregate({
        where: { ...dateFilter, type: 'INCOME' },
        _sum: { amount: true }
      }),
      req.prisma.financeTransaction.aggregate({
        where: { ...dateFilter, type: 'EXPENSE' },
        _sum: { amount: true }
      }),
      req.prisma.financeTransaction.count({
        where: { ...dateFilter, status: 'PENDING' }
      }),
      req.prisma.financeTransaction.count({
        where: { ...dateFilter, status: 'COMPLETED' }
      })
    ]);

    // Get income/expense by category
    const [incomeByCategory, expenseByCategory] = await Promise.all([
      req.prisma.financeTransaction.groupBy({
        by: ['category'],
        where: { ...dateFilter, type: 'INCOME' },
        _sum: { amount: true }
      }),
      req.prisma.financeTransaction.groupBy({
        by: ['category'],
        where: { ...dateFilter, type: 'EXPENSE' },
        _sum: { amount: true }
      })
    ]);

    const totalIncomeValue = totalIncome._sum.amount || 0;
    const totalExpenseValue = totalExpense._sum.amount || 0;

    res.json({
      totalIncome: totalIncomeValue,
      totalExpense: totalExpenseValue,
      profit: totalIncomeValue - totalExpenseValue,
      profitMargin: totalIncomeValue > 0 
        ? ((totalIncomeValue - totalExpenseValue) / totalIncomeValue * 100).toFixed(2)
        : 0,
      pendingTransactions,
      completedTransactions,
      incomeByCategory: incomeByCategory.map(item => ({
        category: item.category,
        amount: item._sum.amount || 0
      })),
      expenseByCategory: expenseByCategory.map(item => ({
        category: item.category,
        amount: item._sum.amount || 0
      }))
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Budget routes
router.get('/budgets', async (req: any, res) => {
  try {
    const { year, month } = req.query;

    const where: any = {};
    if (year) where.year = Number(year);
    if (month) where.month = Number(month);

    const budgets = await req.prisma.budget.findMany({
      where,
      orderBy: [
        { year: 'desc' },
        { month: 'desc' }
      ]
    });

    res.json(budgets);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Create budget
router.post('/budgets', async (req: any, res) => {
  try {
    const { name, category, planned, year, month } = req.body;

    const budget = await req.prisma.budget.create({
      data: {
        name,
        category,
        planned: Number(planned),
        spent: 0,
        year: Number(year),
        month: Number(month)
      }
    });

    res.status(201).json(budget);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Update budget
router.put('/budgets/:id', async (req: any, res) => {
  try {
    const { name, category, planned, spent } = req.body;

    const budget = await req.prisma.budget.update({
      where: { id: req.params.id },
      data: {
        ...(name && { name }),
        ...(category && { category }),
        ...(planned && { planned: Number(planned) }),
        ...(spent !== undefined && { spent: Number(spent) })
      }
    });

    res.json(budget);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Get cash flow
router.get('/cash-flow', async (req: any, res) => {
  try {
    const { startDate, endDate } = req.query;

    const dateFilter: any = {};
    if (startDate || endDate) {
      dateFilter.date = {};
      if (startDate) dateFilter.date.gte = new Date(startDate);
      if (endDate) dateFilter.date.lte = new Date(endDate);
    }

    const transactions = await req.prisma.financeTransaction.findMany({
      where: dateFilter,
      orderBy: { date: 'desc' }
    });

    // Calculate running balance
    let runningBalance = 0;
    const cashFlow = transactions.map(t => {
      if (t.type === 'INCOME') {
        runningBalance += t.amount;
      } else {
        runningBalance -= t.amount;
      }
      return {
        ...t,
        balance: runningBalance
      };
    }).reverse();

    res.json(cashFlow);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;