import React from "react";
import { DashboardLayout } from "../layouts/DashboardLayout";
import { useAuth } from "../hooks/useAuth";
import { Card } from "../components/Card";

/**
 * Dashboard page with greeting and responsive grid of cards.
 */
const Dashboard: React.FC = () => {
  const { user } = useAuth();

  return (
    <DashboardLayout>
      <div>
        <h2 className="text-2xl font-bold mb-6">Welcome, {user?.username}!</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <Card title="Invoices" className="bg-white/20 shadow-lg hover:bg-white/30 transition" style={{backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.12)'}}>
            <p>View and manage invoices.</p>
          </Card>
          <Card title="Clients" className="bg-white/20 shadow-lg hover:bg-white/30 transition" style={{backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.12)'}}>
            <p>Manage your clients.</p>
          </Card>
          <Card title="Users" className="bg-white/20 shadow-lg hover:bg-white/30 transition" style={{backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.12)'}}>
            <p>Team user management.</p>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
