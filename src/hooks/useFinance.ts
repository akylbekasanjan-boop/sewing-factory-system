import { useState, useEffect } from 'react';
import { transactions, budgets, monthlyRevenue, financeStats, Transaction } from '../data';

export function useFinance() {
  const [data, setData] = useState(transactions);
  const [budgetData, setBudgetData] = useState(budgets);
  const [revenueData, setRevenueData] = useState(monthlyRevenue);
  const [stats, setStats] = useState(financeStats);
  const [loading, setLoading] = useState(false);

  const addTransaction = (transaction: Omit<Transaction, 'id'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: Date.now().toString()
    };
    setData(prev => [newTransaction, ...prev]);
  };

  const updateTransactionStatus = (transactionId: string, newStatus: Transaction['status']) => {
    setData(prev => prev.map(transaction =>
      transaction.id === transactionId
        ? { ...transaction, status: newStatus }
        : transaction
    ));
  };

  const updateBudget = (budgetId: string, spent: number) => {
    setBudgetData(prev => prev.map(budget =>
      budget.id === budgetId
        ? { ...budget, spent, remaining: budget.planned - spent }
        : budget
    ));
  };

  const refreshStats = () => {
    const totalIncome = data.filter(t => t.type === 'income' && t.status === 'completed').reduce((sum, t) => sum + t.amount, 0);
    const totalExpenses = data.filter(t => t.type === 'expense' && t.status === 'completed').reduce((sum, t) => sum + t.amount, 0);
    const pendingIncome = data.filter(t => t.type === 'income' && t.status === 'pending').reduce((sum, t) => sum + t.amount, 0);
    const pendingExpenses = data.filter(t => t.type === 'expense' && t.status === 'pending').reduce((sum, t) => sum + t.amount, 0);

    setStats({
      totalIncome,
      totalExpenses,
      pendingIncome,
      pendingExpenses,
      totalBudget: budgetData.reduce((sum, b) => sum + b.planned, 0),
      totalSpent: budgetData.reduce((sum, b) => sum + b.spent, 0),
      balance: totalIncome - totalExpenses
    });
  };

  useEffect(() => {
    refreshStats();
  }, [data, budgetData]);

  return {
    transactions: data,
    budgets: budgetData,
    monthlyRevenue: revenueData,
    stats,
    loading,
    addTransaction,
    updateTransactionStatus,
    updateBudget,
    refreshStats
  };
}