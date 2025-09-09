import React, { useContext } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { AuthContext } from '../contexts/AuthContext.js';
import ClientDashboard from '../components/ClientDashboard.js';

const earningsData = [
  { name: 'Jan', earnings: 2200 },
  { name: 'Feb', earnings: 2500 },
  { name: 'Mar', earnings: 1800 },
  { name: 'Apr', earnings: 3200 },
  { name: 'May', earnings: 2800 },
  { name: 'Jun', earnings: 4100 },
];

const projectData = [
  { name: 'Week 1', bids: 10, won: 2 },
  { name: 'Week 2', bids: 12, won: 1 },
  { name: 'Week 3', bids: 8, won: 3 },
  { name: 'Week 4', bids: 15, won: 2 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card p-2 border border-border rounded-md shadow-lg text-text-primary">
        <p className="label text-text-secondary">{`${label}`}</p>
        {payload.map((pld: any, index: number) => (
          <p key={index} style={{ color: pld.color }}>
            {`${pld.name}: ${pld.dataKey.includes('earnings') ? '$' : ''}${pld.value.toLocaleString()}`}
          </p>
        ))}
      </div>
    );
  }

  return null;
};

const FreelancerAnalytics: React.FC = () => {
    return (
        <div>
            <h2 className="text-3xl font-bold mb-6 text-text-primary">Account Analytics</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div className="bg-card p-6 rounded-lg border border-border">
                <h3 className="text-text-secondary">Total Earnings</h3>
                <p className="text-3xl font-bold text-green-400">$16,600</p>
                </div>
                <div className="bg-card p-6 rounded-lg border border-border">
                <h3 className="text-text-secondary">Jobs Completed</h3>
                <p className="text-3xl font-bold text-secondary">32</p>
                </div>
                <div className="bg-card p-6 rounded-lg border border-border">
                <h3 className="text-text-secondary">Profile Views (30d)</h3>
                <p className="text-3xl font-bold text-secondary">1,204</p>
                </div>
                <div className="bg-card p-6 rounded-lg border border-border">
                <h3 className="text-text-secondary">Average Rating</h3>
                <p className="text-3xl font-bold text-yellow-400">4.9 / 5</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-card p-6 rounded-lg border border-border">
                <h3 className="text-xl font-bold mb-4 text-text-primary">Earnings Overview (Last 6 Months)</h3>
                <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={earningsData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="name" stroke="#D1D5DB" />
                    <YAxis stroke="#D1D5DB" tickFormatter={(value) => `$${value/1000}k`} />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend />
                    <Line type="monotone" dataKey="earnings" stroke="#34D399" strokeWidth={2} name="Earnings" />
                    </LineChart>
                </ResponsiveContainer>
                </div>
                <div className="bg-card p-6 rounded-lg border border-border">
                <h3 className="text-xl font-bold mb-4 text-text-primary">Bids vs. Projects Won (Last 4 Weeks)</h3>
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={projectData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="name" stroke="#D1D5DB" />
                    <YAxis stroke="#D1D5DB" />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend />
                    <Bar dataKey="bids" fill="#3B82F6" name="Bids Submitted" />
                    <Bar dataKey="won" fill="#10B981" name="Projects Won" />
                    </BarChart>
                </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

const AccountAnalytics: React.FC = () => {
  const { currentUser } = useContext(AuthContext) || {};

  if (currentUser?.role === 'client') {
    return <ClientDashboard />;
  }

  return <FreelancerAnalytics />;
};

export default AccountAnalytics;