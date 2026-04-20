import { useState, useEffect } from 'react';

export const useTransactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load transactions from localStorage
    const storedTransactions = localStorage.getItem('transactions');
    if (storedTransactions) {
      setTransactions(JSON.parse(storedTransactions));
    } else {
      // Add some sample data
      const sampleTransactions = [
        {
          id: Date.now().toString(),
          title: "Monthly Salary",
          amount: 50000,
          category: "Salary",
          type: "income",
          date: "2026-02-15",
          notes: "January salary",
          recurring: false
        },
        {
          id: (Date.now() + 1).toString(),
          title: "Grocery Shopping",
          amount: 3500,
          category: "Food",
          type: "expense",
          date: "2026-02-5",
          notes: "Weekly groceries",
          recurring: false
        },
        {
          id: (Date.now() + 2).toString(),
          title: "Netflix Subscription",
          amount: 649,
          category: "Subscriptions",
          type: "expense",
          date: "2026-02-25",
          notes: "Monthly subscription",
          recurring: true
        }
      ];
      setTransactions(sampleTransactions);
      localStorage.setItem('transactions', JSON.stringify(sampleTransactions));
    }
    setLoading(false);
  }, []);

  const addTransaction = (transaction) => {
    const updatedTransactions = [transaction, ...transactions];
    setTransactions(updatedTransactions);
    localStorage.setItem('transactions', JSON.stringify(updatedTransactions));
  };

  const deleteTransaction = (id) => {
    const updatedTransactions = transactions.filter(t => t.id !== id);
    setTransactions(updatedTransactions);
    localStorage.setItem('transactions', JSON.stringify(updatedTransactions));
  };

  const updateTransaction = (id, updatedData) => {
    const updatedTransactions = transactions.map(t =>
      t.id === id ? { ...t, ...updatedData } : t
    );
    setTransactions(updatedTransactions);
    localStorage.setItem('transactions', JSON.stringify(updatedTransactions));
  };

  return {
    transactions,
    addTransaction,
    deleteTransaction,
    updateTransaction,
    loading
  };
};