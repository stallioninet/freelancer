

import React, { useState } from 'react';
import { CheckCircleIcon } from '../components/icons/index.js';

const plans = [
  {
    name: 'Basic',
    price: 'Free',
    features: [
      '10 bids per month',
      'Basic profile customization',
      'Standard support'
    ],
    cta: 'Your Current Plan'
  },
  {
    name: 'Plus',
    price: '$29/mo',
    features: [
      '50 bids per month',
      'Enhanced profile visibility',
      'Priority support',
      'Access to analytics'
    ],
    cta: 'Upgrade to Plus'
  },
  {
    name: 'Pro',
    price: '$59/mo',
    features: [
      'Unlimited bids',
      'Top placement in search results',
      'Dedicated account manager',
      'Advanced analytics',
      'Lower service fees'
    ],
    cta: 'Upgrade to Pro'
  }
];

const Membership: React.FC = () => {
  const [currentPlan, setCurrentPlan] = useState('Basic');
  const [showSuccess, setShowSuccess] = useState(false);

  const handleUpgrade = (planName: string) => {
    setCurrentPlan(planName);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <div>
      <h2 className="text-3xl font-bold mb-2 text-text-primary">Membership Plans</h2>
      <p className="text-text-secondary mb-8">Choose a plan that works for you and unlock more features.</p>
      
      {showSuccess && (
        <div className="bg-green-900/50 text-green-300 border border-green-500/50 p-4 rounded-lg text-sm my-4" role="alert">
          Your membership plan has been updated successfully!
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan) => (
          <div key={plan.name} className={`bg-card p-8 rounded-lg border transition-all ${currentPlan === plan.name ? 'border-secondary' : 'border-border'}`}>
            <h3 className="text-2xl font-bold text-secondary">{plan.name}</h3>
            <p className="text-4xl font-extrabold my-4 text-text-primary">{plan.price}</p>
            <ul className="space-y-3 text-text-secondary mb-8">
              {plan.features.map((feature, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircleIcon className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <button
              onClick={() => handleUpgrade(plan.name)}
              disabled={currentPlan === plan.name}
              className="w-full bg-secondary hover:bg-primary text-white font-bold py-3 px-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-gray-600"
            >
              {currentPlan === plan.name ? 'Your Current Plan' : `Switch to ${plan.name}`}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Membership;