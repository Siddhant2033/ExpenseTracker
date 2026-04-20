import React from 'react';
import { useFinance } from '../context/FinanceContext';
import { formatCurrency } from '../utils/currencyFormatter';
import { FaWallet, FaRupeeSign, FaChartLine, FaShoppingCart } from 'react-icons/fa';
import { motion } from 'framer-motion';
import BudgetCard from '../components/BudgetCard';
import { SpendingPieChart, MonthlyTrendChart } from '../components/Charts';

const Dashboard = () => {
  const {
    totalIncome,
    totalExpenses,
    netBalance,
    budget,
    monthlySpending,
    remainingBudget,
    percentageUsed,
    getSpendingByCategory,
    getMonthlySpendingTrend,
    getTopSpendingCategory
  } = useFinance();

  const topCategory = getTopSpendingCategory();
  const spendingByCategory = getSpendingByCategory();
  const monthlyTrend = getMonthlySpendingTrend();

  const stats = [
    {
      title: 'Total Income',
      value: formatCurrency(totalIncome),
      icon: FaRupeeSign,
      color: '#22c55e',
      bg: '#dcfce7'
    },
    {
      title: 'Total Expenses',
      value: formatCurrency(totalExpenses),
      icon: FaShoppingCart,
      color: '#ef4444',
      bg: '#fee2e2'
    },
    {
      title: 'Net Balance',
      value: formatCurrency(netBalance),
      icon: FaWallet,
      color: '#6366f1',
      bg: '#e0e7ff'
    },
    {
      title: 'Top Category',
      value: topCategory.category || 'None',
      icon: FaChartLine,
      color: '#f59e0b',
      bg: '#fed7aa'
    }
  ];

  return (
    <div className="dashboard fade-in">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 style={{ color: 'white', marginBottom: '2rem', fontSize: '2rem' }}>
          Financial Dashboard
        </h1>
        
        {/* Stats Grid */}
        <div className="dashboard-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '1rem',
          marginBottom: '2rem'
        }}>
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              style={{
                background: 'white',
                borderRadius: '12px',
                padding: '1.5rem',
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <p style={{ color: '#6b7280', fontSize: '0.875rem', marginBottom: '0.5rem' }}>
                    {stat.title}
                  </p>
                  <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 700 }}>
                    {stat.value}
                  </h2>
                </div>
                <div style={{
                  background: stat.bg,
                  padding: '0.75rem',
                  borderRadius: '12px'
                }}>
                  <stat.icon style={{ color: stat.color, fontSize: '1.5rem' }} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Budget Card */}
        <div style={{ marginBottom: '2rem' }}>
          <BudgetCard
            budget={budget}
            spent={monthlySpending}
            remaining={remainingBudget}
            percentage={percentageUsed}
          />
        </div>
        
        {/* Charts */}
        <div className="charts-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
          gap: '1.5rem'
        }}>
          <SpendingPieChart data={spendingByCategory} />
          <MonthlyTrendChart data={monthlyTrend} />
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;