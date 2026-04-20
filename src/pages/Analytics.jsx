import React from 'react';
import { useFinance } from '../context/FinanceContext';
import { formatCurrency } from '../utils/currencyFormatter';
import { SpendingPieChart, MonthlyTrendChart, IncomeExpenseChart } from '../components/Charts';
import { motion } from 'framer-motion';
import { FaChartLine, FaDollarSign, FaShoppingCart, FaWallet } from 'react-icons/fa';

const Analytics = () => {
  const {
    totalIncome,
    totalExpenses,
    netBalance,
    getSpendingByCategory,
    getMonthlySpendingTrend,
    getIncomeVsExpense,
    monthlySpending,
    budget
  } = useFinance();

  const spendingByCategory = getSpendingByCategory();
  const monthlyTrend = getMonthlySpendingTrend();
  const incomeVsExpense = getIncomeVsExpense();

  const savingsRate = totalIncome > 0 ? ((netBalance / totalIncome) * 100).toFixed(1) : 0;
  const budgetUtilization = budget > 0 ? ((monthlySpending / budget) * 100).toFixed(1) : 0;

  return (
    <div className="fade-in">
      <h1 style={{ color: 'white', marginBottom: '2rem', fontSize: '2rem' }}>
        Analytics & Insights
      </h1>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Key Metrics */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '1rem',
          marginBottom: '2rem'
        }}>
          <div style={{
            background: 'white',
            borderRadius: '12px',
            padding: '1.5rem',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <FaDollarSign style={{ color: '#22c55e' }} />
              <p style={{ color: '#6b7280' }}>Savings Rate</p>
            </div>
            <h2 style={{ fontSize: '2rem', fontWeight: 700 }}>{savingsRate}%</h2>
            <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>
              of total income saved
            </p>
          </div>
          
          <div style={{
            background: 'white',
            borderRadius: '12px',
            padding: '1.5rem',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <FaShoppingCart style={{ color: '#ef4444' }} />
              <p style={{ color: '#6b7280' }}>Budget Utilization</p>
            </div>
            <h2 style={{ fontSize: '2rem', fontWeight: 700 }}>{budgetUtilization}%</h2>
            <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>
              of monthly budget used
            </p>
          </div>
          
          <div style={{
            background: 'white',
            borderRadius: '12px',
            padding: '1.5rem',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <FaWallet style={{ color: '#6366f1' }} />
              <p style={{ color: '#6b7280' }}>Monthly Average</p>
            </div>
            <h2 style={{ fontSize: '2rem', fontWeight: 700 }}>
              {formatCurrency(monthlySpending / 30)}
            </h2>
            <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>
              average daily spending
            </p>
          </div>
        </div>
        
        {/* Charts */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
          gap: '1.5rem',
          marginBottom: '2rem'
        }}>
          <SpendingPieChart data={spendingByCategory} />
          <MonthlyTrendChart data={monthlyTrend} />
        </div>
        
        <div style={{ marginBottom: '2rem' }}>
          <IncomeExpenseChart data={incomeVsExpense} />
        </div>
        
        {/* Spending Insights */}
        <div style={{
          background: 'white',
          borderRadius: '12px',
          padding: '1.5rem',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
        }}>
          <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <FaChartLine /> Spending Insights
          </h3>
          
          {spendingByCategory.length > 0 && (
            <div>
              <p style={{ marginBottom: '1rem', color: '#6b7280' }}>
                Your highest spending category is <strong>{spendingByCategory[0]?.name}</strong> with{' '}
                {formatCurrency(spendingByCategory[0]?.value)}.
              </p>
              
              {budgetUtilization > 90 && (
                <p style={{ color: '#ef4444', marginTop: '1rem', padding: '1rem', background: '#fee2e2', borderRadius: '8px' }}>
                  ⚠️ Warning: You've used {budgetUtilization}% of your monthly budget. Consider reducing expenses in the coming days.
                </p>
              )}
              
              {savingsRate < 20 && (
                <p style={{ color: '#f59e0b', marginTop: '1rem', padding: '1rem', background: '#fed7aa', borderRadius: '8px' }}>
                  💡 Tip: Your savings rate is {savingsRate}%. Aim to save at least 20% of your income for financial security.
                </p>
              )}
              
              {savingsRate >= 20 && (
                <p style={{ color: '#22c55e', marginTop: '1rem', padding: '1rem', background: '#dcfce7', borderRadius: '8px' }}>
                  🎉 Great job! You're saving {savingsRate}% of your income. Keep up the good work!
                </p>
              )}
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default Analytics;