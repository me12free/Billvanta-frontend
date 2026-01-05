import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Table from '../components/Table';
import Button from '../components/Button';
import { api } from '../services/api';

const Invoices: React.FC = () => {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchInvoices = async () => {
      setLoading(true);
      try {
        const data = await api.get('/invoices');
        setInvoices(data);
      } catch {
        setError('Failed to load invoices');
      } finally {
        setLoading(false);
      }
    };
    fetchInvoices();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-purple-600 via-blue-500 to-pink-400">
      <Navbar />
      <main className="flex-1 flex flex-col items-center px-4 py-8">
        <div className="w-full max-w-4xl">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold text-purple-700">Invoices</h2>
            <Button label="Add Invoice" onClick={() => {}} color="purple" />
          </div>
          {error && <div className="mb-4 text-red-600">{error}</div>}
          <Table data={invoices} columns={[{ key: 'number', label: 'Number' }, { key: 'amount', label: 'Amount' }]} loading={loading} />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Invoices;
