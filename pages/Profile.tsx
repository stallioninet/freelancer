

import React, { useContext, useMemo, useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext.js';
import { ChatContext } from '../contexts/ChatContext.js';
import { MOCK_USERS, MOCK_FREELANCERS, MOCK_CLIENTS, MOCK_PROJECTS, MOCK_RECRUITERS } from '../constants.js';
import type { User, Freelancer, Client, PortfolioItem, Experience, Education, Certification, Qualification, VerificationStatus, Recruiter } from '../types.js';
import NotFound from '../components/NotFound.js';
import StarRating from '../components/StarRating.js';
import EditProfileModal from '../components/modals/EditProfileModal.js';
import AddPortfolioItemModal from '../components/modals/AddPortfolioItemModal.js';
import AddExperienceModal from '../components/modals/AddExperienceModal.js';
import AddEducationModal from '../components/modals/AddEducationModal.js';
import AddCertificationModal from '../components/modals/AddCertificationModal.js';
import AddQualificationModal from '../components/modals/AddQualificationModal.js';
import RequestReferenceModal from '../components/modals/RequestReferenceModal.js';
import VerificationModal from '../components/modals/VerificationModal.js';
import PaymentVerificationModal from '../components/modals/PaymentVerificationModal.js';
import PhoneVerificationModal from '../components/modals/PhoneVerificationModal.js';
import EmailVerificationModal from '../components/modals/EmailVerificationModal.js';
import Alert from '../components/Alert.js';

// Icons
import {
    CameraIcon,
    EditIcon,
    MapPinIcon,
    ClockIcon,
    CalendarIcon,
    CheckCircleIcon,
    PlusIcon,
    BuildingIcon,
    GraduationCapIcon,
    AwardIcon,
    MessageSquareIcon,
    InfoIcon,
    DollarSignIcon,
    BriefcaseIcon,
    PhoneIcon,
    EmailIcon,
    MessageCircleIcon,
    XCircleIcon
} from '../components/icons/index.js';


const Profile: React.FC = () => {
  const { userId } = useParams<{ userId?: string }>();
  const { currentUser } = useContext(AuthContext) || {};
  
  const userToDisplay: User | undefined = userId
    ? MOCK_USERS.find(u => u.id === Number(userId))
    : currentUser;

  const freelancerDetails: Freelancer | undefined = useMemo(() => {
    if (userToDisplay?.role === 'freelancer') {
      return MOCK_FREELANCERS.find(f => f.id === userToDisplay.id);
    }
    return undefined;
  }, [userToDisplay]);

  const clientDetails: Client | undefined = useMemo(() => {
    if (userToDisplay?.role === 'client') {
      return MOCK_CLIENTS.find(c => c.id === userToDisplay.id);
    }
    return undefined;
  }, [userToDisplay]);

  const recruiterDetails: Recruiter | undefined = useMemo(() => {
    if (userToDisplay?.role === 'recruiter') {
      return MOCK_RECRUITERS.find(r => r.id === userToDisplay.id);
    }
    return undefined;
  }, [userToDisplay]);
  
  const [freelancerData, setFreelancerData] = useState<Freelancer | undefined>(freelancerDetails);
  const [clientData, setClientData] = useState<Client | undefined>(clientDetails);
  const [recruiterData, setRecruiterData] = useState<Recruiter | undefined>(recruiterDetails);
  
  const chatContext = useContext(ChatContext);
  const [isEditProfileModalOpen, setIsEditProfileModalOpen] = useState(false);
  const [isAddPortfolioModalOpen, setIsAddPortfolioModalOpen] = useState(false);
  const [isAddExperienceModalOpen, setIsAddExperienceModalOpen] = useState(false);
  const [isAddEducationModalOpen, setIsAddEducationModalOpen] = useState(false);
  const [isAddCertificationModalOpen, setIsAddCertificationModalOpen] = useState(false);
  const [isAddQualificationModalOpen, setIsAddQualificationModalOpen] = useState(false);
  const [isRequestReferenceModalOpen, setIsRequestReferenceModalOpen] = useState(false);
  const [isVerificationModalOpen, setIsVerificationModalOpen] = useState(false);
  const [isPaymentVerificationModalOpen, setIsPaymentVerificationModalOpen] = useState(false);
  const [isPhoneVerificationModalOpen, setIsPhoneVerificationModalOpen] = useState(false);
  const [isEmailVerificationModalOpen, setIsEmailVerificationModalOpen] = useState(false);
  const [verifyingItems, setVerifyingItems] = useState<string[]>([]);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  useEffect(() => {
    setFreelancerData(freelancerDetails);
    setClientData(clientDetails);
    setRecruiterData(recruiterDetails);
  }, [freelancerDetails, clientDetails, recruiterDetails]);


  const clientProjects = useMemo(() => {
    if (clientData) {
        return MOCK_PROJECTS.filter(p => p.clientId === clientData.id);
    }
    return [];
  }, [clientData]);

  const isOwnProfile = currentUser?.id === userToDisplay?.id;

  const showSuccessMessage = (message: string) => {
    setSuccessMessage(message);
    setTimeout(() => {
        setSuccessMessage(null);
    }, 3000);
  };

  const handleProfileSave = (updatedData: { name: string; title: string }) => {
    if (freelancerData) {
      setFreelancerData(prev => prev ? { ...prev, ...updatedData } : undefined);
    }
    if (clientData) {
        setClientData(prev => prev ? { ...prev, name: updatedData.name, tagline: updatedData.title } : undefined);
    }
    if (recruiterData) {
        setRecruiterData(prev => prev ? { ...prev, name: updatedData.name, company: updatedData.title } : undefined);
    }
  };

  const handleAddPortfolioItem = (newItem: Omit<PortfolioItem, 'id'>) => {
    if (freelancerData) {
      const portfolioItem: PortfolioItem = { ...newItem, id: Date.now() };
      setFreelancerData(prev => prev ? { ...prev, portfolio: [...prev.portfolio, portfolioItem] } : undefined);
    }
  };

  const handleAddExperience = (newItem: Experience) => {
    if (freelancerData) {
      setFreelancerData(prev => prev ? { ...prev, experience: [...prev.experience, newItem] } : undefined);
    }
  };

  const handleAddEducation = (newItem: Education) => {
    if (freelancerData) {
      setFreelancerData(prev => prev ? { ...prev, education: [...prev.education, newItem] } : undefined);
    }
  };

  const handleAddCertification = (newItem: Certification) => {
    if (freelancerData) {
      setFreelancerData(prev => prev ? { ...prev, certifications: [...prev.certifications, newItem] } : undefined);
    }
  };

  const handleAddQualification = (newItem: Qualification) => {
    if (freelancerData) {
      setFreelancerData(prev => prev ? { ...prev, qualifications: [...prev.qualifications, newItem] } : undefined);
    }
  };

  const handleRequestReference = (data: { name: string; email: string; message: string }) => {
    console.log("Sending reference request to:", data);
    // Simulate sending request
    showSuccessMessage(`Reference request sent to ${data.name}.`);
  };

  const handleIdentitySubmit = () => {
    setIsVerificationModalOpen(false);
     if (freelancerData) {
        setFreelancerData(prev => prev ? { ...prev, verifications: { ...prev.verifications, identity: 'pending' } } : undefined);
    } else if (clientData) {
        setClientData(prev => prev ? { ...prev, verifications: { ...prev.verifications, identity: 'pending' } } : undefined);
    }
    showSuccessMessage("Your identity documents have been submitted for review.");
  };

  const handlePaymentVerified = () => {
      const userType = freelancerData ? 'freelancer' : 'client';
      setIsPaymentVerificationModalOpen(false);

      if (userType === 'freelancer' && freelancerData) {
          setFreelancerData(prev => prev ? { 
              ...prev, 
              verifications: { ...prev.verifications, payment: 'verified' } 
          } : undefined);
      } else if (userType === 'client' && clientData) {
          setClientData(prev => prev ? {
              ...prev,
              verifications: { ...prev.verifications, payment: 'verified' }
          } : undefined);
      }
      showSuccessMessage(`Payment method verified successfully!`);
  };
  
  const handlePhoneVerified = () => {
      const userType = freelancerData ? 'freelancer' : 'client';
      setIsPhoneVerificationModalOpen(false);

      if (userType === 'freelancer' && freelancerData) {
          setFreelancerData(prev => prev ? { 
              ...prev, 
              verifications: { ...prev.verifications, phone: 'verified' } 
          } : undefined);
      } else if (userType === 'client' && clientData) {
          setClientData(prev => prev ? {
              ...prev,
              verifications: { ...prev.verifications, phone: 'verified' }
          } : undefined);
      }
      showSuccessMessage(`Phone number verified successfully!`);
  };

  const handleEmailVerified = () => {
      const userType = freelancerData ? 'freelancer' : 'client';
      setIsEmailVerificationModalOpen(false);

      if (userType === 'freelancer' && freelancerData) {
          setFreelancerData(prev => prev ? { 
              ...prev, 
              verifications: { ...prev.verifications, email: 'verified' } 
          } : undefined);
      } else if (userType === 'client' && clientData) {
          setClientData(prev => prev ? {
              ...prev,
              verifications: { ...prev.verifications, email: 'verified' }
          } : undefined);
      }
      showSuccessMessage(`Email verified successfully!`);
  };

  const handleVerification = (type: string) => {
    if (isOwnProfile) {
        if (type === 'identity') setIsVerificationModalOpen(true);
        else if (type === 'payment') setIsPaymentVerificationModalOpen(true);
        else if (type === 'phone') setIsPhoneVerificationModalOpen(true);
        else if (type === 'email') setIsEmailVerificationModalOpen(true);
        return;
    }
  };

  const handleSendMessage = () => {
    if (userToDisplay) {
        chatContext?.openChat(userToDisplay.id);
    }
  };

  const VerificationStatusDisplay: React.FC<{ type: string, status: VerificationStatus }> = ({ type, status }) => {
    let statusText: string;
    let statusClass: string;
    let Icon;
    
    switch (status) {
        case 'verified':
            statusText = 'Verified';
            statusClass = 'text-green-400';
            Icon = CheckCircleIcon;
            break;
        case 'pending':
            statusText = 'Pending Review';
            statusClass = 'text-yellow-400';
            Icon = ClockIcon;
            break;
        case 'rejected':
            statusText = 'Rejected';
            statusClass = 'text-red-400';
            Icon = XCircleIcon;
            break;
        default:
            statusText = 'Unverified';
            statusClass = 'text-text-secondary opacity-60';
            Icon = XCircleIcon;
    }

    return (
        <li className="flex items-center justify-between gap-2">
            <span className={`flex items-center gap-2 ${statusClass}`}>
                <Icon className="w-5 h-5" />
                <span className="capitalize">{type.replace(/([A-Z])/g, ' $1')} {statusText}</span>
            </span>
            {isOwnProfile && (status === 'unverified' || status === 'rejected') && (
                <button
                    onClick={() => handleVerification(type)}
                    className="text-xs bg-secondary hover:bg-primary text-white font-semibold py-1 px-2 rounded"
                >
                    Verify
                </button>
            )}
        </li>
    );
  };


  if (!userToDisplay) {
    return <NotFound resource="User Profile" showGoHomeLink={true} />;
  }

  const actionButtonClasses = "flex items-center gap-2 text-sm bg-gray-700/80 hover:bg-gray-600/80 text-white py-1 px-3 rounded-md transition-colors";

  if (freelancerData) {
    return (
      <>
        <div className="max-w-7xl mx-auto">
          {/* --- Cover Photo --- */}
          <div className="relative bg-card rounded-t-lg h-48 md:h-64 border border-border border-b-0">
            <img src={freelancerData.coverPhotoUrl} alt="Cover" className="w-full h-full object-cover rounded-t-lg" />
            {isOwnProfile && (
                <button className={`${actionButtonClasses} absolute bottom-4 right-4`}>
                    <CameraIcon className="w-4 h-4" />
                    <span>Upload cover photo</span>
                </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* --- Left Sidebar --- */}
            <div className="md:col-span-4 lg:col-span-3">
              <div className="bg-card p-6 rounded-b-lg md:rounded-lg border border-border -mt-16 md:mt-0 relative">
                {/* Avatar */}
                <div className="relative w-32 h-32 md:w-40 md:h-40 mx-auto -mt-16 md:-mt-24 border-4 border-background rounded-full">
                    <img src={freelancerData.avatarUrl} alt={freelancerData.name} className="w-full h-full rounded-full object-cover" />
                    {isOwnProfile && (
                        <button className="absolute bottom-1 right-1 bg-secondary hover:bg-primary p-2 rounded-full text-white">
                            <CameraIcon className="w-5 h-5" />
                        </button>
                    )}
                </div>
                {/* User Info */}
                <div className="text-center mt-4">
                  <h1 className="text-2xl font-bold text-text-primary">{freelancerData.name}</h1>
                  <p className="text-secondary">{freelancerData.title}</p>
                   <div className="mt-4 flex justify-center gap-2">
                      {isOwnProfile ? (
                        <button onClick={() => setIsEditProfileModalOpen(true)} className="flex-grow flex items-center justify-center gap-2 bg-secondary hover:bg-primary text-white font-bold py-2 px-4 rounded-lg transition-colors text-sm">
                            <EditIcon className="w-4 h-4"/>
                            Edit Profile
                        </button>
                      ) : (
                        <button onClick={handleSendMessage} className="flex-grow flex items-center justify-center gap-2 bg-secondary hover:bg-primary text-white font-bold py-2 px-4 rounded-lg transition-colors text-sm">
                            <MessageCircleIcon className="w-4 h-4"/>
                            Message
                        </button>
                      )}
                  </div>
                </div>
                
                {/* Stats */}
                <ul className="mt-6 space-y-3 text-sm text-text-secondary">
                  <li className="flex items-center gap-3"><MapPinIcon className="w-5 h-5 text-secondary"/> <span>{freelancerData.country.flag} {freelancerData.country.name}</span></li>
                  <li className="flex items-center gap-3"><ClockIcon className="w-5 h-5 text-secondary"/> <span>{freelancerData.localTime}</span></li>
                  <li className="flex items-center gap-3"><CalendarIcon className="w-5 h-5 text-secondary"/> <span>Joined {freelancerData.joinedDate}</span></li>
                </ul>

                {/* Verifications */}
                <div className="mt-6 pt-6 border-t border-border">
                    <h3 className="text-sm font-semibold uppercase text-text-secondary tracking-wider">Verifications</h3>
                    <ul className="mt-3 space-y-2 text-sm">
                       {Object.entries(freelancerData.verifications).map(([type, status]) => (
                            <VerificationStatusDisplay key={type} type={type} status={status} />
                        ))}
                    </ul>
                </div>
              </div>
            </div>

            {/* --- Right Main Content --- */}
            <div className="md:col-span-8 lg:col-span-9 space-y-8">
                <div className="sticky top-4 z-10"><Alert message={successMessage} type="success" /></div>
                {/* Portfolio */}
                <div className="bg-card p-6 rounded-lg border border-border">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-xl font-bold text-text-primary">Portfolio</h3>
                        {isOwnProfile && <button onClick={() => setIsAddPortfolioModalOpen(true)} className={actionButtonClasses}><PlusIcon className="w-4 h-4"/> Add Item</button>}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {freelancerData.portfolio.map(item => (
                            <div key={item.id} className="group relative rounded-lg overflow-hidden">
                                <img src={item.imageUrl} alt={item.title} className="w-full h-40 object-cover" />
                                <div className="absolute inset-0 bg-black/70 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                    <p className="text-white text-center font-semibold p-2">{item.title}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Reviews */}
                <div className="bg-card p-6 rounded-lg border border-border">
                    <h3 className="text-xl font-bold text-text-primary mb-4">Client Reviews ({freelancerData.reviews})</h3>
                    <div className="space-y-6">
                        {freelancerData.clientReviews.map(review => (
                            <div key={review.id} className="flex items-start gap-4">
                                <img src={review.clientAvatar} alt={review.clientName} className="w-12 h-12 rounded-full"/>
                                <div>
                                    <div className="flex items-center gap-2">
                                        <h4 className="font-bold text-text-primary">{review.clientName}</h4>
                                        <StarRating rating={review.rating} />
                                    </div>
                                    <p className="text-sm text-text-secondary italic mt-1">"{review.comment}"</p>
                                    <p className="text-xs text-text-secondary opacity-70 mt-2">{review.date}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Experience */}
                <div className="bg-card p-6 rounded-lg border border-border">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-xl font-bold text-text-primary">Experience</h3>
                        {isOwnProfile && <button onClick={() => setIsAddExperienceModalOpen(true)} className={actionButtonClasses}><PlusIcon className="w-4 h-4"/> Add experience</button>}
                    </div>
                    <ul className="space-y-6">
                        {freelancerData.experience.map((exp, i) => (
                            <li key={i} className="flex gap-4">
                                <div className="pt-1"><BuildingIcon className="w-6 h-6 text-secondary"/></div>
                                <div>
                                    <h4 className="font-bold text-text-primary">{exp.title}</h4>
                                    <p className="text-text-secondary">{exp.company} | {exp.period}</p>
                                    <p className="text-sm text-text-secondary mt-1">{exp.description}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Education */}
                <div className="bg-card p-6 rounded-lg border border-border">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-xl font-bold text-text-primary">Education</h3>
                        {isOwnProfile && <button onClick={() => setIsAddEducationModalOpen(true)} className={actionButtonClasses}><PlusIcon className="w-4 h-4"/> Add education</button>}
                    </div>
                    <div className="space-y-4">
                        {freelancerData.education.map((edu, i) => (
                            <div key={i} className="flex gap-4">
                                <div className="pt-1"><GraduationCapIcon className="w-6 h-6 text-secondary"/></div>
                                <div>
                                    <h4 className="font-bold text-text-primary">{edu.degree}</h4>
                                    <p className="text-text-secondary">{edu.institution} | {edu.period}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Certifications & Qualifications */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="bg-card p-6 rounded-lg border border-border">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-xl font-bold text-text-primary">Certifications</h3>
                            {isOwnProfile && <button onClick={() => setIsAddCertificationModalOpen(true)} className={actionButtonClasses}><PlusIcon className="w-4 h-4"/> Add certification</button>}
                        </div>
                        <ul className="space-y-3">
                            {freelancerData.certifications.map((cert, i) => (
                                <li key={i} className="flex gap-3">
                                    <AwardIcon className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5"/>
                                    <div>
                                        <p className="font-semibold text-text-primary">{cert.name}</p>
                                        <p className="text-sm text-text-secondary">{cert.issuer} - {cert.year}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="bg-card p-6 rounded-lg border border-border">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-xl font-bold text-text-primary">Qualifications</h3>
                            {isOwnProfile && <button onClick={() => setIsAddQualificationModalOpen(true)} className={actionButtonClasses}><PlusIcon className="w-4 h-4"/> Add qualification</button>}
                        </div>
                        <ul className="space-y-3">
                            {freelancerData.qualifications.map((qual, i) => (
                                <li key={i} className="flex gap-3 items-center">
                                    <CheckCircleIcon className="w-5 h-5 text-secondary flex-shrink-0"/>
                                    <p className="text-text-primary">{qual.name}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* References */}
                <div className="bg-card p-6 rounded-lg border border-border">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-xl font-bold text-text-primary">References</h3>
                        {isOwnProfile && <button onClick={() => setIsRequestReferenceModalOpen(true)} className={actionButtonClasses}><PlusIcon className="w-4 h-4"/> Request reference</button>}
                    </div>
                    <div className="space-y-6">
                        {freelancerData.references.map((ref, i) => (
                            <div key={i} className="flex gap-4">
                                <div className="pt-1"><MessageSquareIcon className="w-6 h-6 text-secondary"/></div>
                                <div>
                                    <p className="text-text-secondary italic">"{ref.comment}"</p>
                                    <p className="text-sm text-text-primary font-semibold mt-2 text-right">- {ref.name}, {ref.relationship}</p>
                                </div>
                            </div>
                        ))}
                         {freelancerData.references.length === 0 && <p className="text-text-secondary text-center py-4">No references yet.</p>}
                    </div>
                </div>
            </div>
          </div>
        </div>

        {isOwnProfile && freelancerData && (
            <>
                <EditProfileModal
                    isOpen={isEditProfileModalOpen}
                    onClose={() => setIsEditProfileModalOpen(false)}
                    user={{ name: freelancerData.name, title: freelancerData.title }}
                    onSave={handleProfileSave}
                />
                <AddPortfolioItemModal
                    isOpen={isAddPortfolioModalOpen}
                    onClose={() => setIsAddPortfolioModalOpen(false)}
                    onSave={handleAddPortfolioItem}
                />
                <AddExperienceModal
                    isOpen={isAddExperienceModalOpen}
                    onClose={() => setIsAddExperienceModalOpen(false)}
                    onSave={handleAddExperience}
                />
                <AddEducationModal
                    isOpen={isAddEducationModalOpen}
                    onClose={() => setIsAddEducationModalOpen(false)}
                    onSave={handleAddEducation}
                />
                <AddCertificationModal
                    isOpen={isAddCertificationModalOpen}
                    onClose={() => setIsAddCertificationModalOpen(false)}
                    onSave={handleAddCertification}
                />
                <AddQualificationModal
                    isOpen={isAddQualificationModalOpen}
                    onClose={() => setIsAddQualificationModalOpen(false)}
                    onSave={handleAddQualification}
                />
                 <RequestReferenceModal
                    isOpen={isRequestReferenceModalOpen}
                    onClose={() => setIsRequestReferenceModalOpen(false)}
                    onSend={handleRequestReference}
                />
                <VerificationModal
                    isOpen={isVerificationModalOpen}
                    onClose={() => setIsVerificationModalOpen(false)}
                    onComplete={handleIdentitySubmit}
                />
                <PaymentVerificationModal
                    isOpen={isPaymentVerificationModalOpen}
                    onClose={() => setIsPaymentVerificationModalOpen(false)}
                    onComplete={handlePaymentVerified}
                />
                <PhoneVerificationModal
                    isOpen={isPhoneVerificationModalOpen}
                    onClose={() => setIsPhoneVerificationModalOpen(false)}
                    onComplete={handlePhoneVerified}
                />
                 <EmailVerificationModal
                    isOpen={isEmailVerificationModalOpen}
                    onClose={() => setIsEmailVerificationModalOpen(false)}
                    onComplete={handleEmailVerified}
                    email={userToDisplay.email}
                />
            </>
        )}
      </>
    );
  }

  if (clientData) {
    return (
        <>
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                {/* --- Left Sidebar (Client Card) --- */}
                <div className="md:col-span-4 lg:col-span-3">
                    <div className="bg-card p-6 rounded-lg border border-border">
                    {/* Avatar & Info */}
                    <div className="text-center">
                        <img src={clientData.avatarUrl} alt={clientData.name} className="w-32 h-32 rounded-full object-cover mx-auto border-4 border-background mb-4" />
                        <h1 className="text-2xl font-bold text-text-primary">{clientData.name}</h1>
                        <p className="text-secondary font-semibold">{clientData.companyName}</p>
                        <p className="text-sm text-text-secondary mt-1">{clientData.tagline}</p>
                         <div className="mt-4 flex justify-center gap-2">
                            {isOwnProfile ? (
                                <button onClick={() => setIsEditProfileModalOpen(true)} className="flex-grow flex items-center justify-center gap-2 bg-secondary hover:bg-primary text-white font-bold py-2 px-4 rounded-lg transition-colors text-sm">
                                    <EditIcon className="w-4 h-4"/>
                                    Edit Profile
                                </button>
                            ) : (
                                <button onClick={handleSendMessage} className="flex-grow flex items-center justify-center gap-2 bg-secondary hover:bg-primary text-white font-bold py-2 px-4 rounded-lg transition-colors text-sm">
                                    <MessageCircleIcon className="w-4 h-4"/>
                                    Message
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Location / Date */}
                    <ul className="mt-6 space-y-3 text-sm text-text-secondary border-t border-border pt-6">
                        <li className="flex items-center gap-3"><MapPinIcon className="w-5 h-5 text-secondary"/> <span>{clientData.country.flag} {clientData.country.name}</span></li>
                        <li className="flex items-center gap-3"><CalendarIcon className="w-5 h-5 text-secondary"/> <span>Joined {clientData.joinedDate}</span></li>
                    </ul>
                    
                    {/* Stats */}
                    <div className="mt-6 pt-6 border-t border-border">
                        <h3 className="text-sm font-semibold uppercase text-text-secondary tracking-wider mb-3">Client Stats</h3>
                        <ul className="space-y-3 text-sm">
                            <li className="flex items-center justify-between"><span className="flex items-center gap-2 text-text-secondary"><BriefcaseIcon className="w-5 h-5"/> Projects Posted</span> <span className="font-bold text-text-primary">{clientData.projectsPosted}</span></li>
                            <li className="flex items-center justify-between"><span className="flex items-center gap-2 text-text-secondary"><DollarSignIcon className="w-5 h-5"/> Total Spent</span> <span className="font-bold text-text-primary">${clientData.totalSpent.toLocaleString()}</span></li>
                            <li className="flex items-center justify-between"><span className="flex items-center gap-2 text-text-secondary"><StarRating rating={clientData.avgRating}/> Rating</span> <span className="font-bold text-text-primary">{clientData.avgRating}/5</span></li>
                        </ul>
                    </div>

                    {/* Verifications */}
                    <div className="mt-6 pt-6 border-t border-border">
                        <h3 className="text-sm font-semibold uppercase text-text-secondary tracking-wider">Verifications</h3>
                        <ul className="mt-3 space-y-2 text-sm">
                            {Object.entries(clientData.verifications).map(([type, status]) => (
                                <VerificationStatusDisplay key={type} type={type} status={status} />
                            ))}
                        </ul>
                    </div>
                    </div>
                </div>

                {/* --- Right Main Content --- */}
                <div className="md:col-span-8 lg:col-span-9 space-y-8">
                     <div className="sticky top-4 z-10"><Alert message={successMessage} type="success" /></div>
                    {/* About */}
                    <div className="bg-card p-6 rounded-lg border border-border">
                        <div className="flex items-center gap-3 mb-4">
                            <InfoIcon className="w-6 h-6 text-secondary"/>
                            <h3 className="text-xl font-bold text-text-primary">About {clientData.companyName}</h3>
                        </div>
                        <p className="text-text-secondary leading-relaxed">{clientData.about}</p>
                    </div>

                    {/* Open Projects */}
                    <div className="bg-card p-6 rounded-lg border border-border">
                        <div className="flex items-center gap-3 mb-4">
                            <BriefcaseIcon className="w-6 h-6 text-secondary"/>
                            <h3 className="text-xl font-bold text-text-primary">Open Projects ({clientProjects.length})</h3>
                        </div>
                        <div className="space-y-4">
                            {clientProjects.map(project => (
                                <Link to={`/project/${project.id}`} key={project.id} className="block p-4 bg-background rounded-lg border border-border hover:border-secondary transition-colors">
                                    <div className="flex justify-between items-start">
                                        <h4 className="font-bold text-secondary">{project.title}</h4>
                                        <span className="font-bold text-lg text-green-400">${project.budget}</span>
                                    </div>
                                    <p className="text-sm text-text-secondary line-clamp-2 mt-1">{project.description}</p>
                                </Link>
                            ))}
                            {clientProjects.length === 0 && <p className="text-text-secondary">This client has no open projects right now.</p>}
                        </div>
                    </div>
                    
                    {/* Reviews from Freelancers */}
                    <div className="bg-card p-6 rounded-lg border border-border">
                        <div className="flex items-center gap-3 mb-4">
                            <MessageSquareIcon className="w-6 h-6 text-secondary"/>
                            <h3 className="text-xl font-bold text-text-primary">Reviews from Freelancers</h3>
                        </div>
                        <div className="space-y-6">
                            {clientData.reviewsFromFreelancers.map(review => (
                                <div key={review.id} className="flex items-start gap-4">
                                    <img src={review.freelancerAvatar} alt={review.freelancerName} className="w-12 h-12 rounded-full"/>
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <h4 className="font-bold text-text-primary">{review.freelancerName}</h4>
                                            <StarRating rating={review.rating} />
                                        </div>
                                        <p className="text-sm text-text-secondary italic mt-1">"{review.comment}"</p>
                                        <p className="text-xs text-text-secondary opacity-70 mt-2">{review.date}</p>
                                    </div>
                                </div>
                            ))}
                            {clientData.reviewsFromFreelancers.length === 0 && <p className="text-text-secondary">This client has not received any reviews yet.</p>}
                        </div>
                    </div>
                </div>
                </div>
            </div>

            {isOwnProfile && userToDisplay && (
                <>
                    <EditProfileModal
                        isOpen={isEditProfileModalOpen}
                        onClose={() => setIsEditProfileModalOpen(false)}
                        user={{ name: clientData.name, title: clientData.tagline }}
                        onSave={handleProfileSave}
                        isClient={true}
                    />
                    <PaymentVerificationModal
                        isOpen={isPaymentVerificationModalOpen}
                        onClose={() => setIsPaymentVerificationModalOpen(false)}
                        onComplete={handlePaymentVerified}
                    />
                    <PhoneVerificationModal
                        isOpen={isPhoneVerificationModalOpen}
                        onClose={() => setIsPhoneVerificationModalOpen(false)}
                        onComplete={handlePhoneVerified}
                    />
                    <EmailVerificationModal
                        isOpen={isEmailVerificationModalOpen}
                        onClose={() => setIsEmailVerificationModalOpen(false)}
                        onComplete={handleEmailVerified}
                        email={userToDisplay.email}
                    />
                </>
            )}
      </>
    );
  }

  if (recruiterData) {
    return (
      <>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-4 lg:col-span-3">
              <div className="bg-card p-6 rounded-lg border border-border">
                <div className="text-center">
                  <img src={recruiterData.avatarUrl} alt={recruiterData.name} className="w-32 h-32 rounded-full object-cover mx-auto border-4 border-background mb-4" />
                  <h1 className="text-2xl font-bold text-text-primary">{recruiterData.name}</h1>
                  <p className="text-secondary font-semibold">{recruiterData.company}</p>
                  <div className="mt-4 flex flex-wrap justify-center gap-2">
                    {recruiterData.specialties.map(spec => (
                      <span key={spec} className="bg-gray-200 text-gray-700 dark:bg-gray-600 dark:text-text-primary text-xs font-semibold px-2.5 py-1 rounded-full">{spec}</span>
                    ))}
                  </div>
                  <div className="mt-4 flex justify-center gap-2">
                    {isOwnProfile ? (
                      <button onClick={() => setIsEditProfileModalOpen(true)} className="flex-grow flex items-center justify-center gap-2 bg-secondary hover:bg-primary text-white font-bold py-2 px-4 rounded-lg transition-colors text-sm">
                        <EditIcon className="w-4 h-4" />
                        Edit Profile
                      </button>
                    ) : (
                      <button onClick={handleSendMessage} className="flex-grow flex items-center justify-center gap-2 bg-secondary hover:bg-primary text-white font-bold py-2 px-4 rounded-lg transition-colors text-sm">
                        <MessageCircleIcon className="w-4 h-4" />
                        Contact
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
            <div className="md:col-span-8 lg:col-span-9 space-y-8">
              <div className="bg-card p-6 rounded-lg border border-border">
                <h3 className="text-xl font-bold text-text-primary mb-4">Recruiter Overview</h3>
                <p className="text-text-secondary">
                  As a professional recruiter at {recruiterData.company}, {recruiterData.name} specializes in sourcing top talent for clients in various industries.
                </p>
              </div>
            </div>
          </div>
        </div>
        {isOwnProfile && (
            <EditProfileModal
                isOpen={isEditProfileModalOpen}
                onClose={() => setIsEditProfileModalOpen(false)}
                user={{ name: recruiterData.name, title: recruiterData.company }}
                onSave={handleProfileSave}
                isClient={true} // Re-use client modal with "Tagline" label becoming "Company"
            />
        )}
      </>
    );
  }

  return <NotFound resource="User Profile" showGoHomeLink={true} />;
};

export default Profile;