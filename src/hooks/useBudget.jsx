import { useState, useEffect } from 'react';

export const useBudget = (transactions) => {
  const [budget, setBudget] = useState(50000);
  const [monthlySpending, setMonthlySpending] = useState(0);

  useEffect(() => {
    // Load budget from localStorage
    const storedBudget = localStorage.getItem('monthlyBudget');
    if (storedBudget) {
      setBudget(parseFloat(storedBudget));
    }

    // Calculate current month's spending
    const currentDate = new Date();
    const currentMonth = currentDate.getMonth();
    const currentYear = currentDate.getFullYear();

    const monthlyExpenses = transactions
      .filter(t => {
        const transactionDate = new Date(t.date);
        return t.type === 'expense' &&
               transactionDate.getMonth() === currentMonth &&
               transactionDate.getFullYear() === currentYear;
      })
      .reduce((sum, t) => sum + t.amount, 0);

    setMonthlySpending(monthlyExpenses);
  }, [transactions]);

  const updateBudget = (newBudget) => {
    setBudget(newBudget);
    localStorage.setItem('monthlyBudget', newBudget);
  };

  const remainingBudget = budget - monthlySpending;
  const percentageUsed = (monthlySpending / budget) * 100;

  return {
    budget,
    monthlySpending,
    remainingBudget,
    percentageUsed,
    updateBudget
  };
};