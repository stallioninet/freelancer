
import React, { useState, useEffect } from 'react';
import { XIcon, CheckCircleIcon } from '../icons';

interface PhoneVerificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: () => void;
}

const PhoneVerificationModal: React.FC<PhoneVerificationModalProps> = ({ isOpen, onClose, onComplete }) => {
  const [step, setStep] = useState<'enter-phone' | 'enter-otp' | 'verifying' | 'success'>('enter-phone');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [countdown, setCountdown] = useState(30);
  const [isResendDisabled, setIsResendDisabled] = useState(true);

  // Reset state when modal is closed/reopened
  useEffect(() => {
    if (isOpen) {
      setStep('enter-phone');
      setPhoneNumber('');
      setOtp('');
      setCountdown(30);
      setIsResendDisabled(true);
    }
  }, [isOpen]);
  
  // Timer for resend button
  useEffect(() => {
    let timer: ReturnType<typeof setInterval>;
    if (step === 'enter-otp' && countdown > 0) {
      setIsResendDisabled(true);
      timer = setInterval(() => {
        setCountdown(c => c - 1);
      }, 1000);
    } else if (countdown === 0) {
      setIsResendDisabled(false);
    }
    return () => clearInterval(timer);
  }, [step, countdown]);

  // Handle transitions after simulations
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    if (step === 'verifying') {
      timer = setTimeout(() => setStep('success'), 2000);
    } else if (step === 'success') {
      timer = setTimeout(() => onComplete(), 1500);
    }
    return () => clearTimeout(timer);
  }, [step, onComplete]);

  if (!isOpen) return null;

  const handleSendCode = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('enter-otp');
  };
  
  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('verifying');
  };

  const handleResendCode = () => {
    setCountdown(30);
    setIsResendDisabled(true);
    // In a real app, you would trigger the API to resend the code here.
  }

  const renderContent = () => {
    switch(step) {
      case 'enter-phone':
        return (
          <>
            <div className="p-6 border-b border-border">
              <h3 className="text-xl font-semibold text-text-primary">Verify Your Phone Number</h3>
            </div>
            <form onSubmit={handleSendCode}>
              <div className="p-6 space-y-4">
                <div>
                  <label htmlFor="phone-number" className="block text-sm font-medium text-text-secondary">Phone Number</label>
                  <input
                    id="phone-number"
                    name="phoneNumber"
                    type="tel"
                    placeholder="+1 123 456 7890"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className="mt-1 w-full bg-background border border-border rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-secondary text-text-primary"
                    required
                  />
                </div>
                <p className="text-xs text-text-secondary">We'll send a verification code to this number. Standard messaging rates may apply.</p>
              </div>
              <div className="flex justify-end p-4 bg-background/50 rounded-b-lg">
                <button type="submit" disabled={phoneNumber.length < 10} className="bg-secondary px-6 py-2 rounded-lg hover:bg-primary transition-colors text-white font-semibold disabled:opacity-50">
                  Send Code
                </button>
              </div>
            </form>
          </>
        );
      case 'enter-otp':
        return (
          <>
            <div className="p-6 border-b border-border">
              <h3 className="text-xl font-semibold text-text-primary">Enter Verification Code</h3>
            </div>
            <form onSubmit={handleVerifyOtp}>
              <div className="p-6 space-y-4">
                <p className="text-sm text-text-secondary">We've sent a 6-digit code via SMS to <span className="font-semibold text-text-primary">{phoneNumber}</span>. <button type="button" onClick={() => setStep('enter-phone')} className="text-secondary text-sm hover:underline">Change</button></p>
                <div>
                  <label htmlFor="otp" className="block text-sm font-medium text-text-secondary">Verification Code</label>
                  <input
                    id="otp"
                    name="otp"
                    type="text"
                    maxLength={6}
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                    className="mt-1 w-full bg-background border border-border rounded-lg py-2 px-4 text-center tracking-[0.5em] text-lg focus:outline-none focus:ring-2 focus:ring-secondary text-text-primary"
                    required
                  />
                </div>
                <div className="text-sm text-center text-text-secondary">
                  Didn't receive a code? 
                  <button type="button" onClick={handleResendCode} disabled={isResendDisabled} className="text-secondary hover:underline disabled:opacity-50 disabled:cursor-not-allowed ml-1">
                    Resend {isResendDisabled ? `in ${countdown}s` : ''}
                  </button>
                </div>
              </div>
              <div className="flex justify-end p-4 bg-background/50 rounded-b-lg">
                <button type="submit" disabled={otp.length !== 6} className="bg-secondary px-6 py-2 rounded-lg hover:bg-primary transition-colors text-white font-semibold disabled:opacity-50">
                  Verify
                </button>
              </div>
            </form>
          </>
        );
      case 'verifying':
        return (
          <div className="p-12 flex flex-col items-center justify-center text-center">
            <div className="w-12 h-12 border-4 border-t-transparent border-secondary rounded-full animate-spin mb-4"></div>
            <h3 className="text-xl font-bold text-text-primary">Verifying Code...</h3>
          </div>
        );
      case 'success':
        return (
           <div className="p-12 flex flex-col items-center justify-center text-center">
            <CheckCircleIcon className="w-16 h-16 text-green-400 mb-4"/>
            <h3 className="text-xl font-bold text-text-primary">Phone Number Verified!</h3>
            <p className="text-text-secondary mt-2">Your account is now more secure.</p>
          </div>
        );
    }
  };


  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4" aria-modal="true" role="dialog">
      <div className="bg-card rounded-lg border border-border shadow-2xl w-full max-w-md m-4 relative">
        {step !== 'verifying' && step !== 'success' && (
           <button onClick={onClose} className="absolute top-4 right-4 text-text-secondary hover:text-text-primary z-10">
            <XIcon className="w-6 h-6" />
          </button>
        )}
        {renderContent()}
      </div>
    </div>
  );
};

export default PhoneVerificationModal;
