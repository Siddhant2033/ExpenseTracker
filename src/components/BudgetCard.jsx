import React from 'react';
import { formatCurrency } from '../utils/currencyFormatter';
import { FaWallet, FaChartLine, FaPercent } from 'react-icons/fa';

const BudgetCard = ({ budget, spent, remaining, percentage }) => {
  const getColor = () => {
    if (percentage >= 90) return '#ef4444';
    if (percentage >= 70) return '#f59e0b';
    return '#22c55e';
  };

  return (
    <div style={{
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      borderRadius: '16px',
      padding: '1.5rem',
      color: 'white',
      boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
    }}>
      <h3 style={{ margin: '0 0 1rem 0', fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <FaWallet /> Monthly Budget
      </h3>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '1rem' }}>
        <div>
          <div style={{ fontSize: '0.75rem', opacity: 0.8 }}>Budget</div>
          <div style={{ fontSize: '1.25rem', fontWeight: 700 }}>{formatCurrency(budget)}</div>
        </div>
        <div>
          <div style={{ fontSize: '0.75rem', opacity: 0.8 }}>Spent</div>
          <div style={{ fontSize: '1.25rem', fontWeight: 700 }}>{formatCurrency(spent)}</div>
        </div>
        <div>
          <div style={{ fontSize: '0.75rem', opacity: 0.8 }}>Remaining</div>
          <div style={{ fontSize: '1.25rem', fontWeight: 700, color: remaining >= 0 ? '#22c55e' : '#ef4444' }}>
            {formatCurrency(remaining)}
          </div>
        </div>
      </div>
      
      <div style={{ marginTop: '1rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.875rem' }}>
          <span>Progress</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <FaPercent size={12} /> {percentage.toFixed(1)}%
          </span>
        </div>
        <div style={{
          width: '100%',
          height: '8px',
          backgroundColor: 'rgba(255,255,255,0.2)',
          borderRadius: '4px',
          overflow: 'hidden'
        }}>
          <div style={{
            width: `${Math.min(percentage, 100)}%`,
            height: '100%',
            backgroundColor: getColor(),
            transition: 'width 0.3s ease'
          }} />
        </div>
      </div>
    </div>
  );
};

export default BudgetCard;