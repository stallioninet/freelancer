
import React, { useState, useEffect } from 'react';
import { XIcon, CreditCardIcon, PaypalIcon, UpiIcon, CheckCircleIcon } from '../icons';

interface PaymentVerificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: () => void;
}

const PaymentVerificationModal: React.FC<PaymentVerificationModalProps> = ({ isOpen, onClose, onComplete }) => {
  const [step, setStep] = useState<'select' | 'form' | 'upi-form' | 'paypal-redirect' | 'verifying' | 'verifying-upi' | 'success'>('select');
  const [cardDetails, setCardDetails] = useState({
    number: '',
    name: '',
    expiry: '',
    cvc: ''
  });
  const [upiId, setUpiId] = useState('');

  // Reset state when modal is closed/reopened
  useEffect(() => {
    if (isOpen) {
        setStep('select');
        setCardDetails({ number: '', name: '', expiry: '', cvc: '' });
        setUpiId('');
    }
  }, [isOpen]);

  // Handle transitions after simulations
  useEffect(() => {
    // In a browser context, `setTimeout` returns a `number`.
    // Using `ReturnType<typeof setTimeout>` makes the code environment-agnostic.
    let timer: ReturnType<typeof setTimeout>;
    if (step === 'verifying') {
        timer = setTimeout(() => setStep('success'), 2000);
    } else if (step === 'verifying-upi') {
        timer = setTimeout(() => setStep('success'), 5000);
    } else if (step === 'paypal-redirect') {
        timer = setTimeout(() => setStep('success'), 3000);
    } else if (step === 'success') {
        timer = setTimeout(() => onComplete(), 1500);
    }
    return () => clearTimeout(timer);
  }, [step, onComplete]);


  if (!isOpen) return null;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCardDetails(prev => ({ ...prev, [name]: value }));
  };
  
  const handleCardFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('verifying');
  };
  
  const handleUpiSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('verifying-upi');
  };
  
  const isCardFormValid = cardDetails.number && cardDetails.name && cardDetails.expiry && cardDetails.cvc;

  const renderContent = () => {
    switch(step) {
      case 'select':
        return (
          <>
            <div className="p-6 border-b border-border">
              <h3 className="text-xl font-semibold text-text-primary">Verify Payment Method</h3>
              <p className="text-sm text-text-secondary mt-1">Choose a payment method to link to your account.</p>
            </div>
            <div className="p-6 space-y-4">
              <button onClick={() => setStep('form')} className="w-full flex items-center gap-4 p-4 bg-background hover:bg-gray-700/50 border border-border rounded-lg text-left transition-colors">
                <CreditCardIcon className="w-8 h-8 text-secondary"/>
                <div>
                  <p className="font-semibold">Credit or Debit Card</p>
                  <p className="text-xs text-text-secondary">Visa, Mastercard, Amex</p>
                </div>
              </button>
               <button onClick={() => setStep('paypal-redirect')} className="w-full flex items-center gap-4 p-4 bg-background hover:bg-gray-700/50 border border-border rounded-lg text-left transition-colors">
                <PaypalIcon className="w-8 h-8 text-blue-400"/>
                <div>
                  <p className="font-semibold">PayPal</p>
                  <p className="text-xs text-text-secondary">Securely connect with PayPal</p>
                </div>
              </button>
               <button onClick={() => setStep('upi-form')} className="w-full flex items-center gap-4 p-4 bg-background hover:bg-gray-700/50 border border-border rounded-lg text-left transition-colors">
                <UpiIcon className="w-8 h-8 text-purple-400 p-1"/>
                <div>
                  <p className="font-semibold">UPI</p>
                  <p className="text-xs text-text-secondary">Google Pay, PhonePe, etc.</p>
                </div>
              </button>
            </div>
          </>
        );
      case 'form':
        return (
          <>
            <div className="p-6 border-b border-border">
              <h3 className="text-xl font-semibold text-text-primary">Enter Card Details</h3>
            </div>
            <form onSubmit={handleCardFormSubmit}>
              <div className="p-6 space-y-4">
                <div>
                  <label htmlFor="card-number" className="block text-xs font-medium text-text-secondary">Card Number</label>
                  <input id="card-number" name="number" type="text" placeholder="•••• •••• •••• ••••" value={cardDetails.number} onChange={handleInputChange} className="mt-1 w-full bg-background border border-border rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-secondary text-text-primary" required />
                </div>
                 <div>
                  <label htmlFor="card-name" className="block text-xs font-medium text-text-secondary">Name on Card</label>
                  <input id="card-name" name="name" type="text" placeholder="John Doe" value={cardDetails.name} onChange={handleInputChange} className="mt-1 w-full bg-background border border-border rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-secondary text-text-primary" required />
                </div>
                <div className="flex gap-4">
                  <div className="w-1/2">
                    <label htmlFor="card-expiry" className="block text-xs font-medium text-text-secondary">Expiry Date</label>
                    <input id="card-expiry" name="expiry" type="text" placeholder="MM/YY" value={cardDetails.expiry} onChange={handleInputChange} className="mt-1 w-full bg-background border border-border rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-secondary text-text-primary" required />
                  </div>
                  <div className="w-1/2">
                    <label htmlFor="card-cvc" className="block text-xs font-medium text-text-secondary">CVC</label>
                    <input id="card-cvc" name="cvc" type="text" placeholder="•••" value={cardDetails.cvc} onChange={handleInputChange} className="mt-1 w-full bg-background border border-border rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-secondary text-text-primary" required />
                  </div>
                </div>
              </div>
              <div className="flex justify-end gap-4 p-4 bg-background/50 rounded-b-lg">
                <button type="button" onClick={() => setStep('select')} className="px-6 py-2 rounded-lg hover:bg-gray-700 transition-colors font-semibold">Back</button>
                <button type="submit" disabled={!isCardFormValid} className="bg-secondary px-6 py-2 rounded-lg hover:bg-primary transition-colors text-white font-semibold disabled:opacity-50">Verify Card</button>
              </div>
            </form>
          </>
        );
      case 'upi-form':
        return (
          <>
            <div className="p-6 border-b border-border">
              <h3 className="text-xl font-semibold text-text-primary">Enter UPI ID</h3>
            </div>
            <form onSubmit={handleUpiSubmit}>
              <div className="p-6 space-y-4">
                <div>
                  <label htmlFor="upi-id" className="block text-xs font-medium text-text-secondary">Your UPI ID (VPA)</label>
                  <input id="upi-id" name="upiId" type="text" placeholder="yourname@bank" value={upiId} onChange={(e) => setUpiId(e.target.value)} className="mt-1 w-full bg-background border border-border rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-secondary text-text-primary" required />
                </div>
                <p className="text-xs text-text-secondary">A verification request of ₹1.00 will be sent to your UPI app. This amount is usually refunded.</p>
              </div>
              <div className="flex justify-end gap-4 p-4 bg-background/50 rounded-b-lg">
                <button type="button" onClick={() => setStep('select')} className="px-6 py-2 rounded-lg hover:bg-gray-700 transition-colors font-semibold">Back</button>
                <button type="submit" disabled={!upiId.includes('@')} className="bg-secondary px-6 py-2 rounded-lg hover:bg-primary transition-colors text-white font-semibold disabled:opacity-50">Send Verification Request</button>
              </div>
            </form>
          </>
        );
      case 'paypal-redirect':
        return (
            <div className="p-12 flex flex-col items-center justify-center text-center">
                <PaypalIcon className="w-16 h-16 text-blue-400 mb-4"/>
                <div className="w-12 h-12 border-4 border-t-transparent border-secondary rounded-full animate-spin"></div>
                <h3 className="text-xl font-bold text-text-primary mt-4">Redirecting to PayPal...</h3>
                <p className="text-text-secondary mt-2">Please wait while we securely connect you.</p>
            </div>
        );
      case 'verifying':
        return (
          <div className="p-12 flex flex-col items-center justify-center text-center">
            <div className="w-12 h-12 border-4 border-t-transparent border-secondary rounded-full animate-spin mb-4"></div>
            <h3 className="text-xl font-bold text-text-primary">Verifying Payment Method...</h3>
            <p className="text-text-secondary mt-2">This may take a moment. We are securely authenticating with your payment provider.</p>
          </div>
        );
      case 'verifying-upi':
        return (
            <div className="p-12 flex flex-col items-center justify-center text-center">
                <div className="w-12 h-12 border-4 border-t-transparent border-secondary rounded-full animate-spin mb-4"></div>
                <h3 className="text-xl font-bold text-text-primary">Awaiting Confirmation</h3>
                <p className="text-text-secondary mt-2">Please open your UPI app and approve the request from DevLance to complete the verification.</p>
            </div>
        );
      case 'success':
        return (
           <div className="p-12 flex flex-col items-center justify-center text-center">
            <CheckCircleIcon className="w-16 h-16 text-green-400 mb-4"/>
            <h3 className="text-xl font-bold text-text-primary">Payment Method Verified!</h3>
            <p className="text-text-secondary mt-2">You will now be returned to your profile.</p>
          </div>
        );
    }
  };


  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4" aria-modal="true" role="dialog">
      <div className="bg-card rounded-lg border border-border shadow-2xl w-full max-w-md m-4 relative">
        {step !== 'verifying' && step !== 'verifying-upi' && step !== 'paypal-redirect' && step !== 'success' && (
           <button onClick={onClose} className="absolute top-4 right-4 text-text-secondary hover:text-text-primary z-10">
            <XIcon className="w-6 h-6" />
          </button>
        )}
        {renderContent()}
      </div>
    </div>
  );
};

export default PaymentVerificationModal;
