import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import Layout from '../components/Layout';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState({
    clients: 0,
    appointments: 0,
    messages: 0,
    users: 0,
  });

  useEffect(() => {
    // Fetch stats from API if available
    // For now, placeholder
    setStats({
      clients: 25,
      appointments: 10,
      messages: 50,
      users: 5,
    });
  }, []);

  return (
    <Layout>
      <div className="p-4">
        <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded shadow">
            <h2 className="text-lg font-semibold">Clients</h2>
            <p className="text-2xl">{stats.clients}</p>
          </div>
          <div className="bg-white p-4 rounded shadow">
            <h2 className="text-lg font-semibold">Appointments</h2>
            <p className="text-2xl">{stats.appointments}</p>
          </div>
          <div className="bg-white p-4 rounded shadow">
            <h2 className="text-lg font-semibold">Messages</h2>
            <p className="text-2xl">{stats.messages}</p>
          </div>
          {user?.role === 'admin' && (
            <div className="bg-white p-4 rounded shadow">
              <h2 className="text-lg font-semibold">Users</h2>
              <p className="text-2xl">{stats.users}</p>
            </div>
          )}
        </div>
        <div className="mt-8">
          <h2 className="text-xl font-semibold mb-2">Recent Activity</h2>
          <div className="bg-white p-4 rounded shadow">
            <p>No recent activity.</p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
