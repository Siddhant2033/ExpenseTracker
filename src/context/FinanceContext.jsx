import React, { createContext, useContext } from 'react';
import { useTransactions } from '../hooks/useTransactions';
import { useBudget } from '../hooks/useBudget';

const FinanceContext = createContext();

export const useFinance = () => {
  const context = useContext(FinanceContext);
  if (!context) {
    throw new Error('useFinance must be used within FinanceProvider');
  }
  return context;
};

export const FinanceProvider = ({ children }) => {
  const {
    transactions,
    addTransaction,
    deleteTransaction,
    updateTransaction,
    loading
  } = useTransactions();

  const {
    budget,
    monthlySpending,
    remainingBudget,
    percentageUsed,
    updateBudget
  } = useBudget(transactions);

  // Calculate total income
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  // Calculate total expenses
  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  // Calculate net balance
  const netBalance = totalIncome - totalExpenses;

  // Get top spending category
  const getTopSpendingCategory = () => {
    const categorySpending = {};
    transactions
      .filter(t => t.type === 'expense')
      .forEach(t => {
        categorySpending[t.category] = (categorySpending[t.category] || 0) + t.amount;
      });
    
    let topCategory = '';
    let maxAmount = 0;
    for (const [category, amount] of Object.entries(categorySpending)) {
      if (amount > maxAmount) {
        maxAmount = amount;
        topCategory = category;
      }
    }
    return { category: topCategory, amount: maxAmount };
  };

  // Get spending by category for charts
  const getSpendingByCategory = () => {
    const categoryMap = {};
    transactions
      .filter(t => t.type === 'expense')
      .forEach(t => {
        categoryMap[t.category] = (categoryMap[t.category] || 0) + t.amount;
      });
    
    return Object.entries(categoryMap).map(([name, value]) => ({ name, value }));
  };

  // Get monthly spending trend
  const getMonthlySpendingTrend = () => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const monthlyData = {};

    transactions
      .filter(t => t.type === 'expense')
      .forEach(t => {
        const month = new Date(t.date).getMonth();
        monthlyData[month] = (monthlyData[month] || 0) + t.amount;
      });

    return months.map((month, index) => ({
      month,
      spending: monthlyData[index] || 0
    }));
  };

  // Get income vs expense comparison
  const getIncomeVsExpense = () => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const incomeData = {};
    const expenseData = {};

    transactions.forEach(t => {
      const month = new Date(t.date).getMonth();
      if (t.type === 'income') {
        incomeData[month] = (incomeData[month] || 0) + t.amount;
      } else {
        expenseData[month] = (expenseData[month] || 0) + t.amount;
      }
    });

    return months.map((month, index) => ({
      month,
      income: incomeData[index] || 0,
      expense: expenseData[index] || 0
    }));
  };

  const value = {
    transactions,
    addTransaction,
    deleteTransaction,
    updateTransaction,
    budget,
    monthlySpending,
    remainingBudget,
    percentageUsed,
    updateBudget,
    totalIncome,
    totalExpenses,
    netBalance,
    getTopSpendingCategory,
    getSpendingByCategory,
    getMonthlySpendingTrend,
    getIncomeVsExpense,
    loading
  };

  return (
    <FinanceContext.Provider value={value}>
      {children}
    </FinanceContext.Provider>
  );
};