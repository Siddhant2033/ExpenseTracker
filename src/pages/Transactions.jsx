import React, { useState, useMemo } from 'react';
import { useFinance } from '../context/FinanceContext';
import { useDebounce } from '../hooks/useDebounce';
import TransactionCard from '../components/TransactionCard';
import SearchBar from '../components/SearchBar';
import Filters from '../components/Filters';
import { motion } from 'framer-motion';
import { FaSort, FaSortUp, FaSortDown } from 'react-icons/fa';
import { toast } from 'react-toastify';

const Transactions = () => {
  const { transactions, deleteTransaction, updateTransaction } = useFinance();
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    category: 'all',
    type: 'all',
    dateFrom: '',
    dateTo: ''
  });
  const [sortConfig, setSortConfig] = useState({ key: 'date', direction: 'desc' });
  const [editingTransaction, setEditingTransaction] = useState(null);

  const debouncedSearch = useDebounce(searchTerm, 300);

  const handleFilterChange = (key, value) => {
    setFilters({ ...filters, [key]: value });
  };

  const handleSort = (key) => {
    setSortConfig({
      key,
      direction: sortConfig.key === key && sortConfig.direction === 'asc' ? 'desc' : 'asc'
    });
  };

  const getSortIcon = (key) => {
    if (sortConfig.key !== key) return <FaSort />;
    return sortConfig.direction === 'asc' ? <FaSortUp /> : <FaSortDown />;
  };

  const filteredAndSortedTransactions = useMemo(() => {
    let filtered = [...transactions];

    // Search filter
    if (debouncedSearch) {
      filtered = filtered.filter(t =>
        t.title.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        (t.notes && t.notes.toLowerCase().includes(debouncedSearch.toLowerCase()))
      );
    }

    // Category filter
    if (filters.category !== 'all') {
      filtered = filtered.filter(t => t.category.toLowerCase() === filters.category);
    }

    // Type filter
    if (filters.type !== 'all') {
      filtered = filtered.filter(t => t.type === filters.type);
    }

    // Date range filter
    if (filters.dateFrom) {
      filtered = filtered.filter(t => t.date >= filters.dateFrom);
    }
    if (filters.dateTo) {
      filtered = filtered.filter(t => t.date <= filters.dateTo);
    }

    // Sorting
    filtered.sort((a, b) => {
      let aVal = a[sortConfig.key];
      let bVal = b[sortConfig.key];

      if (sortConfig.key === 'amount') {
        aVal = parseFloat(aVal);
        bVal = parseFloat(bVal);
      }

      if (sortConfig.key === 'date') {
        aVal = new Date(aVal);
        bVal = new Date(bVal);
      }

      if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });

    return filtered;
  }, [transactions, debouncedSearch, filters, sortConfig]);

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      deleteTransaction(id);
      toast.success('Transaction deleted successfully!');
    }
  };

  const handleEdit = (transaction) => {
    setEditingTransaction(transaction);
    // In a real app, you might open a modal or navigate to edit page
    const newTitle = prompt('Enter new title:', transaction.title);
    if (newTitle && newTitle !== transaction.title) {
      updateTransaction(transaction.id, { ...transaction, title: newTitle });
      toast.success('Transaction updated!');
    }
    setEditingTransaction(null);
  };

  return (
    <div className="fade-in">
      <h1 style={{ color: 'white', marginBottom: '2rem', fontSize: '2rem' }}>
        Transactions
      </h1>
      
      <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      <Filters filters={filters} onFilterChange={handleFilterChange} />
      
      {/* Sort Controls */}
      <div style={{
        background: 'white',
        borderRadius: '12px',
        padding: '1rem',
        marginBottom: '1rem',
        display: 'flex',
        gap: '1rem',
        flexWrap: 'wrap'
      }}>
        <button
          onClick={() => handleSort('date')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.5rem 1rem',
            background: '#f3f4f6',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer'
          }}
        >
          Date {getSortIcon('date')}
        </button>
        <button
          onClick={() => handleSort('amount')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.5rem 1rem',
            background: '#f3f4f6',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer'
          }}
        >
          Amount {getSortIcon('amount')}
        </button>
        <button
          onClick={() => handleSort('category')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.5rem 1rem',
            background: '#f3f4f6',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer'
          }}
        >
          Category {getSortIcon('category')}
        </button>
      </div>
      
      {/* Transaction List */}
      <div style={{ marginTop: '1rem' }}>
        {filteredAndSortedTransactions.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '3rem',
            background: 'white',
            borderRadius: '12px',
            color: '#6b7280'
          }}>
            No transactions found
          </div>
        ) : (
          filteredAndSortedTransactions.map(transaction => (
            <TransactionCard
              key={transaction.id}
              transaction={transaction}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default Transactions;