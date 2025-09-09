
import React, { useState, useEffect } from 'react';
import { XIcon, CheckCircleIcon } from '../icons';

interface EmailVerificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: () => void;
  email: string;
}

const EmailVerificationModal: React.FC<EmailVerificationModalProps> = ({ isOpen, onClose, onComplete, email }) => {
  const [step, setStep] = useState<'initial' | 'verifying' | 'success'>('initial');
  const [countdown, setCountdown] = useState(30);
  const [isResendDisabled, setIsResendDisabled] = useState(false);
  const [showResendSuccess, setShowResendSuccess] = useState(false);

  // Reset state when modal is closed/reopened
  useEffect(() => {
    if (isOpen) {
      setStep('initial');
      setCountdown(0);
      setIsResendDisabled(false);
      setShowResendSuccess(false);
    }
  }, [isOpen]);

  // Timer for resend button
  useEffect(() => {
    let timer: ReturnType<typeof setInterval>;
    if (isResendDisabled && countdown > 0) {
      timer = setInterval(() => {
        setCountdown(c => c - 1);
      }, 1000);
    } else if (countdown === 0) {
      setIsResendDisabled(false);
    }
    return () => clearInterval(timer);
  }, [isResendDisabled, countdown]);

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

  const handleResend = () => {
    // Simulate sending email
    console.log('Resending verification email...');
    setIsResendDisabled(true);
    setCountdown(30);
    setShowResendSuccess(true);
    setTimeout(() => setShowResendSuccess(false), 3000);
  };

  const handleVerificationClick = () => {
    setStep('verifying');
  };

  const renderContent = () => {
    switch (step) {
      case 'initial':
        return (
          <>
            <div className="p-6 border-b border-border">
              <h3 className="text-xl font-semibold text-text-primary">Verify Your Email Address</h3>
            </div>
            <div className="p-6 space-y-4">
              <p className="text-sm text-text-secondary">
                We've sent a verification link to your email address:
                <strong className="block text-text-primary mt-1">{email}</strong>
              </p>
              <p className="text-sm text-text-secondary">
                Please click the link in that email to complete your verification.
              </p>
              {showResendSuccess && (
                 <p className="text-sm text-green-400">Verification email resent successfully!</p>
              )}
              <div className="text-sm text-center text-text-secondary pt-2">
                Didn't receive the email?
                <button
                  onClick={handleResend}
                  disabled={isResendDisabled}
                  className="text-secondary hover:underline disabled:opacity-50 disabled:cursor-not-allowed ml-1"
                >
                  Resend Email {isResendDisabled ? `(${countdown}s)` : ''}
                </button>
              </div>
            </div>
             <div className="flex justify-end p-4 bg-background/50 rounded-b-lg">
                <button
                    onClick={handleVerificationClick}
                    className="bg-secondary px-6 py-2 rounded-lg hover:bg-primary transition-colors text-white font-semibold">
                    I've Verified My Email
                </button>
            </div>
          </>
        );
      case 'verifying':
        return (
          <div className="p-12 flex flex-col items-center justify-center text-center">
            <div className="w-12 h-12 border-4 border-t-transparent border-secondary rounded-full animate-spin mb-4"></div>
            <h3 className="text-xl font-bold text-text-primary">Verifying Email...</h3>
          </div>
        );
      case 'success':
        return (
           <div className="p-12 flex flex-col items-center justify-center text-center">
            <CheckCircleIcon className="w-16 h-16 text-green-400 mb-4"/>
            <h3 className="text-xl font-bold text-text-primary">Email Verified!</h3>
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

export default EmailVerificationModal;
