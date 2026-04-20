import React from 'react';
import { formatCurrency, formatDate } from '../utils/currencyFormatter';
import { FaEdit, FaTrash, FaRedoAlt } from 'react-icons/fa'; // Changed FaRepeat to FaRedoAlt
import { motion } from 'framer-motion';

const categoryColors = {
  Food: '#f59e0b',
  Travel: '#10b981',
  Rent: '#ef4444',
  Shopping: '#8b5cf6',
  Entertainment: '#ec489a',
  Health: '#14b8a6',
  Utilities: '#6b7280',
  Subscriptions: '#3b82f6',
  Salary: '#22c55e'
};

const TransactionCard = ({ transaction, onEdit, onDelete }) => {
  const isExpense = transaction.type === 'expense';
  const color = categoryColors[transaction.category] || '#6366f1';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -100 }}
      whileHover={{ scale: 1.02 }}
      className="transaction-card"
      style={{
        background: 'white',
        borderRadius: '12px',
        padding: '1rem',
        marginBottom: '0.75rem',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        transition: 'all 0.3s ease',
        cursor: 'pointer'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flex: 1 }}>
          <div
            style={{
              width: '8px',
              height: '40px',
              backgroundColor: color,
              borderRadius: '4px'
            }}
          />
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <h4 style={{ margin: 0, fontSize: '1rem', fontWeight: 600 }}>
                {transaction.title}
              </h4>
              {transaction.recurring && (
                <FaRedoAlt style={{ color: '#6366f1', fontSize: '0.75rem' }} /> // Changed to FaRedoAlt
              )}
            </div>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '0.25rem' }}>
              <span style={{ fontSize: '0.75rem', color: '#6b7280' }}>
                {transaction.category}
              </span>
              <span style={{ fontSize: '0.75rem', color: '#6b7280' }}>
                {formatDate(transaction.date)}
              </span>
            </div>
            {transaction.notes && (
              <p style={{ fontSize: '0.75rem', color: '#9ca3af', marginTop: '0.25rem' }}>
                {transaction.notes}
              </p>
            )}
          </div>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span
            style={{
              fontSize: '1.125rem',
              fontWeight: 700,
              color: isExpense ? '#ef4444' : '#22c55e'
            }}
          >
            {isExpense ? '-' : '+'}{formatCurrency(transaction.amount)}
          </span>
          
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onEdit(transaction);
              }}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '0.5rem',
                borderRadius: '8px',
                transition: 'background 0.3s',
                color: '#6366f1'
              }}
              onMouseEnter={(e) => e.target.style.background = '#f3f4f6'}
              onMouseLeave={(e) => e.target.style.background = 'none'}
            >
              <FaEdit />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete(transaction.id);
              }}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '0.5rem',
                borderRadius: '8px',
                transition: 'background 0.3s',
                color: '#ef4444'
              }}
              onMouseEnter={(e) => e.target.style.background = '#fee2e2'}
              onMouseLeave={(e) => e.target.style.background = 'none'}
            >
              <FaTrash />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default TransactionCard;