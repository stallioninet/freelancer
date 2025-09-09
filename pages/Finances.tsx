

import React, { useContext, useMemo } from 'react';
import { AuthContext } from '../contexts/AuthContext.js';
import { MOCK_FREELANCERS } from '../constants.js';
import Alert from '../components/Alert.js';

const mockFreelancerTransactions = [
  { id: 1, date: '2024-07-15', description: 'Payment for "E-commerce Website" project', type: 'Credit', amount: 1500, status: 'Completed' },
  { id: 2, date: '2024-07-10', description: 'Withdrawal to Bank Account', type: 'Debit', amount: -1000, status: 'Completed' },
  { id: 3, date: '2024-07-01', description: 'Plus Membership Fee', type: 'Debit', amount: -29, status: 'Completed' },
  { id: 4, date: '2024-06-28', description: 'Payment for "Logo Design" project', type: 'Credit', amount: 800, status: 'Completed' },
  { id: 5, date: '2024-06-20', description: 'Payment for "Mobile App UI" project', type: 'Credit', amount: 2200, status: 'Pending' },
];

const mockClientTransactions = [
  { id: 101, date: '2024-07-15', description: 'Payment for "E-commerce Website"', type: 'Debit', amount: -1500, status: 'Completed' },
  { id: 102, date: '2024-07-12', description: 'Added Funds to Account', type: 'Credit', amount: 2000, status: 'Completed' },
  { id: 103, date: '2024-07-05', description: 'Payment for "Mobile App for a Fitness Tracker"', type: 'Debit', amount: -3500, status: 'Completed' },
  { id: 104, date: '2024-06-25', description: 'Service Fee', type: 'Debit', amount: -50, status: 'Completed' },
  { id: 105, date: '2024-06-18', description: 'Refund for "Cancelled Project"', type: 'Credit', amount: 500, status: 'Completed' },
];


const Finances: React.FC = () => {
  const { currentUser } = useContext(AuthContext) || {};

  const freelancerDetails = useMemo(() => {
    if (currentUser?.role === 'freelancer') {
      return MOCK_FREELANCERS.find(f => f.id === currentUser.id);
    }
    return null;
  }, [currentUser]);

  const isWithdrawalOnHold = freelancerDetails?.withdrawalsOnHold || false;

  const transactions = currentUser?.role === 'client' 
    ? mockClientTransactions 
    : mockFreelancerTransactions;

  const currentBalance = transactions
    .filter(t => t.status === 'Completed')
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6 text-text-primary">Finances</h2>

      {isWithdrawalOnHold && (
        <Alert 
          message="Your withdrawals are currently on hold due to a pending account review. Please contact support for more information."
          type="error"
        />
      )}

      <div className="bg-card p-8 rounded-lg border border-border mb-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
            <div>
                <h3 className="text-lg font-semibold text-text-secondary">Available Balance</h3>
                <p className="text-5xl font-bold text-green-400">${currentBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
            </div>
            <div className="flex gap-4 mt-4 md:mt-0">
                {currentUser?.role === 'client' && (
                    <button className="bg-background hover:bg-border text-text-primary font-bold py-2 px-6 rounded-lg border border-border transition-colors">Add Funds</button>
                )}
                 {currentUser?.role === 'freelancer' && (
                    <button 
                        className="bg-secondary hover:bg-primary text-white font-bold py-2 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        disabled={isWithdrawalOnHold}
                        title={isWithdrawalOnHold ? "Withdrawals are on hold" : "Withdraw funds"}
                    >
                        Withdraw Funds
                    </button>
                 )}
            </div>
        </div>
      </div>

      <div className="bg-card p-8 rounded-lg border border-border">
        <h3 className="text-xl font-bold mb-4 text-text-primary">Transaction History</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-border text-sm text-text-secondary">
                <th className="p-3">Date</th>
                <th className="p-3">Description</th>
                <th className="p-3">Type</th>
                <th className="p-3 text-right">Amount</th>
                <th className="p-3 text-center">Status</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map(t => (
                <tr key={t.id} className="border-b border-border last:border-0 hover:bg-background/50">
                  <td className="p-3 text-text-secondary">{t.date}</td>
                  <td className="p-3 font-medium text-text-primary">{t.description}</td>
                  <td className={`p-3 font-semibold ${t.type === 'Credit' ? 'text-green-400' : 'text-red-400'}`}>{t.type}</td>
                  <td className={`p-3 text-right font-mono ${t.type === 'Credit' ? `+$${t.amount.toFixed(2)}` : `-$${Math.abs(t.amount).toFixed(2)}`}`}>
                  </td>
                  <td className="p-3 text-center">
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                        t.status === 'Completed' ? 'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-200' : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-800 dark:text-yellow-200'
                    }`}>
                        {t.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Finances;