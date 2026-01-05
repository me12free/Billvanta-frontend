import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Table from '../components/Table';
import Button from '../components/Button';
import { api } from '../services/api';

const Tenants: React.FC = () => {
  const [tenants, setTenants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchTenants = async () => {
      setLoading(true);
      try {
        const data = await api.get('/tenants');
        setTenants(data);
      } catch {
        setError('Failed to load tenants');
      } finally {
        setLoading(false);
      }
    };
    fetchTenants();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-pink-600 via-purple-500 to-blue-400">
      <Navbar />
      <main className="flex-1 flex flex-col items-center px-4 py-8">
        <div className="w-full max-w-4xl">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold text-pink-700">Tenants</h2>
            <Button label="Add Tenant" onClick={() => {}} color="pink" />
          </div>
          {error && <div className="mb-4 text-red-600">{error}</div>}
          <Table data={tenants} columns={[{ key: 'name', label: 'Name' }, { key: 'domain', label: 'Domain' }]} loading={loading} />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Tenants;
