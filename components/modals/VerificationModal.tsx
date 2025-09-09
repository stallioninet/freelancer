
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { XIcon, CameraIcon, UploadCloudIcon, FileTextIcon, CheckCircleIcon } from '../icons';

interface VerificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: () => void;
}

const FileInput: React.FC<{
  id: string;
  label: string;
  file: File | null;
  setFile: (file: File | null) => void;
}> = ({ id, label, file, setFile }) => (
  <div className="w-full">
    <label htmlFor={id} className="cursor-pointer bg-background border-2 border-dashed border-border rounded-lg p-6 flex flex-col items-center justify-center hover:border-secondary transition-colors">
      {file ? (
        <>
          <FileTextIcon className="w-10 h-10 text-green-400 mb-2" />
          <span className="text-sm font-semibold text-text-primary truncate max-w-full">{file.name}</span>
          <span className="text-xs text-text-secondary">Click to change</span>
        </>
      ) : (
        <>
          <UploadCloudIcon className="w-10 h-10 text-text-secondary mb-2" />
          <span className="text-sm font-semibold text-text-primary">{label}</span>
          <span className="text-xs text-text-secondary">PNG, JPG, PDF up to 10MB</span>
        </>
      )}
    </label>
    <input
      id={id}
      type="file"
      className="hidden"
      onChange={(e) => setFile(e.target.files ? e.target.files[0] : null)}
      accept=".png,.jpg,.jpeg,.pdf"
    />
  </div>
);

const VerificationModal: React.FC<VerificationModalProps> = ({ isOpen, onClose, onComplete }) => {
  const [step, setStep] = useState(0);
  const [idFront, setIdFront] = useState<File | null>(null);
  const [idBack, setIdBack] = useState<File | null>(null);
  const [selfieTaken, setSelfieTaken] = useState(false);
  const [addressProof, setAddressProof] = useState<File | null>(null);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [cameraError, setCameraError] = useState<string | null>(null);

  const stopCamera = useCallback(() => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
  }, [stream]);

  useEffect(() => {
    if (!isOpen) {
      // Cleanup on close
      stopCamera();
      setStep(0);
      setIdFront(null);
      setIdBack(null);
      setSelfieTaken(false);
      setAddressProof(null);
      setCameraError(null);
    }
  }, [isOpen, stopCamera]);


  const startCamera = async () => {
    setCameraError(null);
    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error("Camera not supported on this device.");
      }
      const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      console.error("Camera access denied:", err);
      setCameraError("Could not access camera. Please check permissions in your browser settings.");
      stopCamera();
    }
  };
  
  const takeSelfie = () => {
    setSelfieTaken(true);
    stopCamera();
  };

  const handleSubmit = () => {
    setStep(5); // Show "Submitted" message
    setTimeout(() => {
      onComplete(); // This will close the modal and update profile page
    }, 2000);
  };
  
  const renderStep = () => {
    switch (step) {
      case 0: // Intro
        return (
          <div className="text-center">
            <h3 className="text-2xl font-bold text-text-primary mb-2">Verify Your Identity</h3>
            <p className="text-text-secondary mb-6">To ensure the safety of our platform, we need to verify your identity. This process is secure and only takes a few minutes.</p>
            <p className="text-sm text-text-secondary mb-6">You will need:</p>
            <ul className="text-left space-y-2 max-w-xs mx-auto mb-8">
                <li className="flex items-center gap-3"><CheckCircleIcon className="w-5 h-5 text-green-400"/> A valid government-issued ID</li>
                <li className="flex items-center gap-3"><CheckCircleIcon className="w-5 h-5 text-green-400"/> Access to your device's camera</li>
                <li className="flex items-center gap-3"><CheckCircleIcon className="w-5 h-5 text-green-400"/> A document for proof of address</li>
            </ul>
            <button onClick={() => setStep(1)} className="w-full bg-secondary hover:bg-primary text-white font-bold py-3 px-4 rounded-lg transition-colors">Get Started</button>
          </div>
        );
      case 1: // ID Upload
        return (
          <>
            <h3 className="text-xl font-bold text-text-primary mb-4">1. Upload Government ID</h3>
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <FileInput id="id-front" label="Upload Front" file={idFront} setFile={setIdFront} />
              <FileInput id="id-back" label="Upload Back" file={idBack} setFile={setIdBack} />
            </div>
            <button onClick={() => setStep(2)} disabled={!idFront || !idBack} className="w-full bg-secondary hover:bg-primary text-white font-bold py-3 px-4 rounded-lg transition-colors disabled:opacity-50">Continue</button>
          </>
        );
      case 2: // Selfie
        return (
          <>
            <h3 className="text-xl font-bold text-text-primary mb-4">2. Take a Selfie</h3>
            <div className="bg-background rounded-lg aspect-video flex items-center justify-center mb-4 border border-border overflow-hidden">
                {selfieTaken ? (
                    <div className="flex flex-col items-center">
                        <CheckCircleIcon className="w-20 h-20 text-green-400"/>
                        <p className="mt-2 font-semibold">Selfie Captured!</p>
                    </div>
                ) : stream ? (
                    <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover"></video>
                ) : (
                    <div className="text-center p-4">
                        <CameraIcon className="w-12 h-12 text-text-secondary mx-auto mb-2"/>
                        <p className="text-text-secondary text-sm">Enable your camera to take a selfie.</p>
                        {cameraError && <p className="text-xs text-red-400 mt-2">{cameraError}</p>}
                    </div>
                )}
            </div>
            {!selfieTaken && !stream && <button onClick={startCamera} className="w-full bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded-lg mb-2">Enable Camera</button>}
            {stream && <button onClick={takeSelfie} className="w-full bg-secondary hover:bg-primary text-white font-bold py-2 px-4 rounded-lg mb-2">Take Selfie</button>}
            <button onClick={() => setStep(3)} disabled={!selfieTaken} className="w-full bg-secondary hover:bg-primary text-white font-bold py-3 px-4 rounded-lg transition-colors disabled:opacity-50">Continue</button>
          </>
        );
      case 3: // Address Proof
        return (
            <>
              <h3 className="text-xl font-bold text-text-primary mb-4">3. Upload Proof of Address</h3>
              <p className="text-sm text-text-secondary mb-4">Please upload a utility bill or bank statement from the last 3 months.</p>
              <div className="flex gap-4 mb-6">
                <FileInput id="address-proof" label="Upload Document" file={addressProof} setFile={setAddressProof} />
              </div>
              <button onClick={() => setStep(4)} disabled={!addressProof} className="w-full bg-secondary hover:bg-primary text-white font-bold py-3 px-4 rounded-lg transition-colors disabled:opacity-50">Continue</button>
            </>
        );
      case 4: // Review
        return (
            <>
              <h3 className="text-xl font-bold text-text-primary mb-4">4. Review and Submit</h3>
              <ul className="space-y-3 mb-6 text-sm">
                <li className="flex justify-between items-center bg-background p-3 rounded-lg"><span className="text-text-secondary">Government ID (Front)</span> <span className="font-semibold text-green-400 flex items-center gap-1"><CheckCircleIcon className="w-4 h-4"/>Uploaded</span></li>
                <li className="flex justify-between items-center bg-background p-3 rounded-lg"><span className="text-text-secondary">Government ID (Back)</span> <span className="font-semibold text-green-400 flex items-center gap-1"><CheckCircleIcon className="w-4 h-4"/>Uploaded</span></li>
                <li className="flex justify-between items-center bg-background p-3 rounded-lg"><span className="text-text-secondary">Selfie</span> <span className="font-semibold text-green-400 flex items-center gap-1"><CheckCircleIcon className="w-4 h-4"/>Captured</span></li>
                <li className="flex justify-between items-center bg-background p-3 rounded-lg"><span className="text-text-secondary">Proof of Address</span> <span className="font-semibold text-green-400 flex items-center gap-1"><CheckCircleIcon className="w-4 h-4"/>Uploaded</span></li>
              </ul>
              <button onClick={handleSubmit} className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-lg transition-colors">Submit for Review</button>
            </>
        );
      case 5: // Submitted
        return (
            <div className="text-center p-8">
                <CheckCircleIcon className="w-20 h-20 text-green-400 mx-auto mb-4"/>
                <h3 className="text-2xl font-bold text-text-primary">Submission Complete</h3>
                <p className="text-text-secondary mt-2">Your documents have been submitted for review. We will notify you once the process is complete.</p>
            </div>
        );
      default:
        return null;
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4" aria-modal="true" role="dialog">
      <div className="bg-card rounded-lg border border-border shadow-2xl w-full max-w-lg m-4 relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-text-secondary hover:text-text-primary z-10">
          <XIcon className="w-6 h-6" />
        </button>
        <div className="p-6">
          {renderStep()}
        </div>
      </div>
    </div>
  );
};

export default VerificationModal;
