import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Table from '../components/Table';
import Button from '../components/Button';
import { api } from '../services/api';

const Clients: React.FC = () => {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchClients = async () => {
      setLoading(true);
      try {
        const data = await api.get('/clients');
        setClients(data);
      } catch {
        setError('Failed to load clients');
      } finally {
        setLoading(false);
      }
    };
    fetchClients();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-600 via-purple-500 to-pink-400">
      <Navbar />
      <main className="flex-1 flex flex-col items-center px-4 py-8">
        <div className="w-full max-w-4xl">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold text-blue-700">Clients</h2>
            <Button label="Add Client" onClick={() => {}} color="blue" />
          </div>
          {error && <div className="mb-4 text-red-600">{error}</div>}
          <Table data={clients} columns={[{ key: 'name', label: 'Name' }, { key: 'email', label: 'Email' }]} loading={loading} />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Clients;
