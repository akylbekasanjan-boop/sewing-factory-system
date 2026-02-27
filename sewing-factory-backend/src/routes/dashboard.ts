import express from 'express';
import { Prisma } from '@prisma/client';

const router = express.Router();

// Get dashboard statistics
router.get('/stats', async (req: any, res) => {
  try {
    const [ordersCount, employeesCount, transactionsCount, workshopsCount] = await Promise.all([
      req.prisma.order.count(),
      req.prisma.employee.count(),
      req.prisma.financeTransaction.count(),
      req.prisma.workshop.count()
    ]);

    const [totalIncome, totalExpense] = await Promise.all([
      req.prisma.financeTransaction.aggregate({
        where: { type: 'INCOME' },
        _sum: { amount: true }
      }),
      req.prisma.financeTransaction.aggregate({
        where: { type: 'EXPENSE' },
        _sum: { amount: true }
      })
    ]);

    res.json({
      ordersCount,
      employeesCount,
      transactionsCount,
      workshopsCount,
      totalIncome: totalIncome._sum.amount || 0,
      totalExpense: totalExpense._sum.amount || 0,
      totalProfit: (totalIncome._sum.amount || 0) - (totalExpense._sum.amount || 0)
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Get recent orders
router.get('/recent-orders', async (req: any, res) => {
  try {
    const orders = await req.prisma.order.findMany({
      orderBy: { createdAt: 'desc' },
      take: 10
    });
    res.json(orders);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Get recent activities
router.get('/recent-activities', async (req: any, res) => {
  try {
    const [recentOrders, recentTransactions, recentAttendance] = await Promise.all([
      req.prisma.order.findMany({
        orderBy: { createdAt: 'desc' },
        take: 5
      }),
      req.prisma.financeTransaction.findMany({
        orderBy: { createdAt: 'desc' },
        take: 5
      }),
      req.prisma.attendance.findMany({
        orderBy: { date: 'desc' },
        take: 5
      })
    ]);

    const activities = [
      ...recentOrders.map(o => ({
        id: o.id,
        type: 'order',
        description: `Заказ #${o.orderNumber} - ${o.model}`,
        time: o.createdAt
      })),
      ...recentTransactions.map(t => ({
        id: t.id,
        type: 'transaction',
        description: `${t.type === 'INCOME' ? 'Доход' : 'Расход'}: ${t.description}`,
        time: t.date
      })),
      ...recentAttendance.map(a => ({
        id: a.id,
        type: 'attendance',
        description: `${a.type === 'CHECK_IN' ? 'Вход' : 'Выход'} сотрудника`,
        time: a.date
      }))
    ].sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime())
     .slice(0, 10);

    res.json(activities);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Get production statistics
router.get('/production-stats', async (req: any, res) => {
  try {
    const ordersByStatus = await req.prisma.order.groupBy({
      by: ['status'],
      _count: true
    });

    const totalOrders = await req.prisma.order.count();
    const completedOrders = await req.prisma.order.count({
      where: { status: 'READY' }
    });

    res.json({
      totalOrders,
      completedOrders,
      inProgress: totalOrders - completedOrders,
      completionRate: totalOrders > 0 ? (completedOrders / totalOrders * 100).toFixed(2) : 0,
      ordersByStatus
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;