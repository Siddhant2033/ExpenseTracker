import React, { useState } from 'react';
import { useFinance } from '../context/FinanceContext';
import { formatCurrency } from '../utils/currencyFormatter';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import BudgetCard from '../components/BudgetCard';
import { FaEdit, FaSave } from 'react-icons/fa';

const Budget = () => {
  const { budget, monthlySpending, remainingBudget, percentageUsed, updateBudget } = useFinance();
  const [isEditing, setIsEditing] = useState(false);
  const [newBudget, setNewBudget] = useState(budget);

  const handleSaveBudget = () => {
    if (newBudget > 0) {
      updateBudget(newBudget);
      setIsEditing(false);
      toast.success('Budget updated successfully!');
    } else {
      toast.error('Please enter a valid budget amount');
    }
  };

  return (
    <div className="fade-in">
      <h1 style={{ color: 'white', marginBottom: '2rem', fontSize: '2rem' }}>
        Budget Tracking
      </h1>
      
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <BudgetCard
            budget={budget}
            spent={monthlySpending}
            remaining={remainingBudget}
            percentage={percentageUsed}
          />
          
          <div style={{
            background: 'white',
            borderRadius: '12px',
            padding: '1.5rem',
            marginTop: '1.5rem',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
          }}>
            <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <FaEdit /> Edit Monthly Budget
            </h3>
            
            {isEditing ? (
              <div>
                <input
                  type="number"
                  value={newBudget}
                  onChange={(e) => setNewBudget(parseFloat(e.target.value))}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    marginBottom: '1rem'
                  }}
                />
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <button
                    onClick={handleSaveBudget}
                    style={{
                      flex: 1,
                      padding: '0.75rem',
                      background: '#22c55e',
                      color: 'white',
                      border: 'none',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.5rem'
                    }}
                  >
                    <FaSave /> Save
                  </button>
                  <button
                    onClick={() => {
                      setIsEditing(false);
                      setNewBudget(budget);
                    }}
                    style={{
                      flex: 1,
                      padding: '0.75rem',
                      background: '#ef4444',
                      color: 'white',
                      border: 'none',
                      borderRadius: '8px',
                      cursor: 'pointer'
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => setIsEditing(true)}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  background: '#6366f1',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer'
                }}
              >
                Edit Budget
              </button>
            )}
          </div>
          
          {/* Budget Tips */}
          <div style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            borderRadius: '12px',
            padding: '1.5rem',
            marginTop: '1.5rem',
            color: 'white'
          }}>
            <h3 style={{ marginBottom: '1rem' }}>Budget Tips</h3>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ marginBottom: '0.5rem' }}>✓ Try to keep expenses below 50% of your income</li>
              <li style={{ marginBottom: '0.5rem' }}>✓ Save at least 20% of your income each month</li>
              <li style={{ marginBottom: '0.5rem' }}>✓ Review your budget weekly to stay on track</li>
              <li style={{ marginBottom: '0.5rem' }}>✓ Identify and reduce unnecessary subscriptions</li>
            </ul>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Budget;