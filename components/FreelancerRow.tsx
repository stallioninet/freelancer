
import React, { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import type { Freelancer } from '../types';
import StarRating from './StarRating';
import { ShieldCheckIcon, CreditCardIcon, PhoneIcon, EmailIcon, BookmarkIcon, MessageCircleIcon } from './icons';
import { AuthContext } from '../contexts/AuthContext';
import { ChatContext } from '../contexts/ChatContext';

interface FreelancerRowProps {
  freelancer: Freelancer;
}

const VerificationIcon: React.FC<{ verified: boolean; icon: React.ElementType; label: string }> = ({ verified, icon: Icon, label }) => (
  <div title={label} className={`transition-opacity ${verified ? 'opacity-100' : 'opacity-25'}`}>
    <Icon className={`w-5 h-5 ${verified ? 'text-green-400' : 'text-text-secondary'}`} />
  </div>
);

const FreelancerRow: React.FC<FreelancerRowProps> = ({ freelancer }) => {
  const { currentUser } = useContext(AuthContext) || {};
  const chatContext = useContext(ChatContext);
  const [isSaved, setIsSaved] = useState(false);

  const isClient = currentUser?.role === 'client';

  const handleSaveClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsSaved(!isSaved);
  };

  const handleContactClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    chatContext?.openChat(freelancer.id);
  };

  const handleInviteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    // In a real app, this would open a modal to select a project
    alert(`An invitation to bid has been sent to ${freelancer.name}.`);
  };

  return (
    <div className="bg-card rounded-lg p-4 sm:p-6 border border-border hover:border-secondary transition-all duration-300 shadow-lg grid grid-cols-1 sm:grid-cols-12 items-center gap-y-4 sm:gap-x-6">
      {/* Left: Avatar and Name (sm:col-span-4) */}
      <div className="flex items-center gap-4 col-span-1 sm:col-span-4">
        <Link to={`/profile/${freelancer.id}`}>
          <img src={freelancer.avatarUrl} alt={freelancer.name} className="w-16 h-16 rounded-full border-2 border-secondary flex-shrink-0" />
        </Link>
        <div className="overflow-hidden">
          <Link to={`/profile/${freelancer.id}`} className="text-lg font-bold text-secondary hover:underline truncate block">{freelancer.name}</Link>
          <p className="text-text-primary truncate">{freelancer.title}</p>
          <p className="text-sm text-text-secondary">{freelancer.country.flag} {freelancer.country.name}</p>
        </div>
      </div>

      {/* Middle: Rating and Skills (sm:col-span-5) */}
      <div className="col-span-1 sm:col-span-5">
        <div className="flex items-center gap-1.5 mb-2">
          <StarRating rating={freelancer.rating} reviewCount={freelancer.reviews} />
          <span className={`text-sm mt-0.5 ${freelancer.reviews === 0 ? 'text-gray-500' : 'text-text-secondary'}`}>
            ({freelancer.reviews} reviews)
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {freelancer.skills.slice(0, 5).map((skill) => (
            <span key={skill} className="bg-gray-200 text-gray-700 dark:bg-gray-600 dark:text-text-primary text-xs font-semibold px-2 py-1 rounded-full">{skill}</span>
          ))}
          {freelancer.skills.length > 5 && (
             <span className="text-xs font-semibold py-1 text-text-secondary">+ {freelancer.skills.length - 5} more</span>
          )}
        </div>
      </div>

      {/* Right: Rate, Verifications, and Action (sm:col-span-3) */}
      <div className="col-span-1 sm:col-span-3 flex flex-col items-start sm:items-end gap-2 w-full">
        <div className="font-bold text-2xl text-green-400">${freelancer.hourlyRate}/hr</div>
        <div className="flex items-center gap-3">
            {/* FIX: Check if verification status is 'verified' to pass a boolean to the 'verified' prop. */}
            <VerificationIcon verified={freelancer.verifications.identity === 'verified'} icon={ShieldCheckIcon} label="Identity Verified" />
            <VerificationIcon verified={freelancer.verifications.payment === 'verified'} icon={CreditCardIcon} label="Payment Verified" />
            <VerificationIcon verified={freelancer.verifications.phone === 'verified'} icon={PhoneIcon} label="Phone Verified" />
            <VerificationIcon verified={freelancer.verifications.email === 'verified'} icon={EmailIcon} label="Email Verified" />
        </div>
        <div className="flex items-center flex-wrap justify-start sm:justify-end gap-2 mt-2 w-full">
            <button
                onClick={handleSaveClick}
                disabled={!isClient}
                className="p-2 rounded-full hover:bg-border transition-colors flex-shrink-0 disabled:opacity-50 disabled:cursor-not-allowed"
                aria-label={isSaved ? 'Remove from list' : 'Save to list'}
                title={!isClient ? "Log in as a client to save freelancers" : (isSaved ? 'Remove from list' : 'Save to list')}
            >
                <BookmarkIcon className={`w-5 h-5 transition-colors ${isSaved ? 'text-secondary fill-current' : 'text-text-secondary'}`} />
            </button>
            <button 
                onClick={handleContactClick}
                disabled={!isClient}
                className="bg-background hover:bg-border text-text-primary font-semibold py-2 px-4 rounded-lg text-sm transition-colors border border-border flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                title={!isClient ? "Log in as a client to contact freelancers" : "Contact"}
            >
                <MessageCircleIcon className="w-4 h-4" />
                Contact
            </button>
            <button 
                onClick={handleInviteClick}
                disabled={!isClient}
                className="bg-secondary px-4 py-2 rounded-lg hover:bg-primary transition-colors text-white font-semibold text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                title={!isClient ? "Log in as a client to invite freelancers" : "Invite to Bid"}
            >
                Invite to Bid
            </button>
        </div>
      </div>
    </div>
  );
};

export default FreelancerRow;