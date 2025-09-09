

import React, { useState, useContext, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MOCK_PROJECTS, MOCK_CLIENTS } from '../constants.js';
import { AuthContext } from '../contexts/AuthContext.js';
import type { Project, Bid, VerificationStatus } from '../types.js';
import Alert from '../components/Alert.js';
import NotFound from '../components/NotFound.js';
import StarRating from '../components/StarRating.js';
import {
    MapPinIcon,
    UsersIcon,
    ClipboardListIcon,
    CheckCircleIcon,
    XCircleIcon,
    ShieldCheckIcon,
    CreditCardIcon,
    DollarSignIcon,
    EmailIcon,
    UserCircleIcon,
    PhoneIcon
} from '../components/icons/index.js';

const VerificationItem: React.FC<{ label: string; status: VerificationStatus; icon: React.ElementType }> = ({ label, status, icon: Icon }) => {
    const isVerified = status === 'verified';
    const StatusIcon = isVerified ? CheckCircleIcon : XCircleIcon;
    const colorClass = isVerified ? 'text-green-400' : 'text-text-secondary opacity-50';
    const labelColorClass = isVerified ? 'text-text-primary' : 'text-text-secondary opacity-60';

    return (
        <li className={`flex items-center justify-between text-sm`}>
            <span className={`flex items-center gap-2 ${labelColorClass}`}>
                <Icon className="w-5 h-5"/>
                {label}
            </span>
            <StatusIcon className={`w-5 h-5 ${colorClass}`}/>
        </li>
    );
};

const ProjectDetails: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const { currentUser } = useContext(AuthContext) || {};
  
  const numericProjectId = Number(projectId);
  if (isNaN(numericProjectId)) {
    return <NotFound resource="Project" showGoHomeLink={true} />;
  }

  // In a real app, you'd fetch this data. Here we simulate it.
  const [project, setProject] = useState<Project | undefined>(
    MOCK_PROJECTS.find(p => p.id === numericProjectId)
  );
  
  const client = useMemo(() => {
    if (!project) return undefined;
    return MOCK_CLIENTS.find(c => c.id === project.clientId);
  }, [project]);

  const clientProjects = useMemo(() => {
    if (!client) return [];
    return MOCK_PROJECTS.filter(p => p.clientId === client.id);
  }, [client]);

  const completedProjects = useMemo(() => clientProjects.filter(p => p.status === 'Completed').length, [clientProjects]);
  const openProjects = useMemo(() => clientProjects.filter(p => ['Bidding', 'In Progress', 'In Review'].includes(p.status)).length, [clientProjects]);
  const contactedFreelancers = useMemo(() => new Set(clientProjects.map(p => p.freelancerId).filter(Boolean)).size, [clientProjects]);
  const cancelledProjects = 0; // No data for this, hardcoding

  const [bidAmount, setBidAmount] = useState('');
  const [proposal, setProposal] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isBidding, setIsBidding] = useState(false);

  const hasAlreadyBid = useMemo(() => {
    return project?.bids.some(b => b.freelancerId === currentUser?.id);
  }, [project, currentUser]);

  const handleBidSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setIsBidding(true);

    if (!bidAmount || !proposal) {
      setError('Please fill out both bid amount and proposal.');
      setIsBidding(false);
      return;
    }
     if (Number(bidAmount) <= 0) {
      setError('Bid amount must be a positive number.');
      setIsBidding(false);
      return;
    }
    if (!currentUser || currentUser.role !== 'freelancer') {
      setError('You must be logged in as a freelancer to bid.');
      setIsBidding(false);
      return;
    }
    if (!project) {
      setError('Project data not found.');
      setIsBidding(false);
      return;
    }
    
    // Simulate API call
    setTimeout(() => {
      const newBid: Bid = {
          id: Math.random(), // temporary id
          freelancerId: currentUser.id,
          freelancerName: currentUser.name,
          freelancerAvatar: currentUser.avatarUrl,
          amount: Number(bidAmount),
          proposal,
          timestamp: 'Just now'
      };

      // Simulate updating the project state
      setProject(prevProject => {
          if (!prevProject) return undefined;
          const updatedBids = [...prevProject.bids, newBid];
          return {
              ...prevProject,
              bids: updatedBids,
              bidCount: updatedBids.length,
          };
      });
      
      setBidAmount('');
      setProposal('');
      setSuccess('Your bid has been placed successfully!');
      setIsBidding(false);
      setTimeout(() => setSuccess(''), 5000);
    }, 1000);
  };

  if (!project) {
    return <NotFound resource="Project" showGoHomeLink={true} />;
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          {/* Project Info */}
          <div className="bg-card p-8 rounded-lg border border-border">
            <h2 className="text-3xl font-bold text-secondary mb-4">{project.title}</h2>
            <div className="flex items-center gap-4 text-text-secondary mb-6">
              <span>Category: <span className="font-semibold text-text-primary">{project.category}</span></span>
              <span>Budget: <span className="font-bold text-lg text-green-400">${project.budget}</span></span>
            </div>
            <p className="text-text-secondary whitespace-pre-wrap leading-relaxed mb-6">{project.description}</p>
            <h3 className="text-lg font-semibold mb-3 text-text-primary">Required Skills</h3>
            <div className="flex flex-wrap gap-2">
              {project.skills.map(skill => (
                <span key={skill} className="bg-gray-600 text-sm font-semibold px-3 py-1 rounded-full">{skill}</span>
              ))}
            </div>
            <div className="mt-6 pt-4 border-t border-border text-right">
              <span className="text-xs text-text-secondary font-mono">Project ID: {project.id}</span>
            </div>
          </div>

          {/* Place Bid Form */}
          {currentUser?.role === 'freelancer' && (
            <div className="mt-8 bg-card p-8 rounded-lg border border-border">
              <h3 className="text-2xl font-bold text-text-primary mb-4">Place a Bid</h3>
              {hasAlreadyBid ? (
                <Alert message="You have already placed a bid on this project." type="success" />
              ) : (
                <form onSubmit={handleBidSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="bidAmount" className="block text-sm font-medium text-text-secondary">
                      {project.type === 'hourly' ? 'Your Hourly Rate ($/hr)' : 'Your Bid Amount ($)'}
                    </label>
                    <input type="number" id="bidAmount" value={bidAmount} onChange={e => setBidAmount(e.target.value)} className="mt-1 w-full bg-background border border-border rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-secondary" required />
                  </div>
                  <div>
                    <label htmlFor="proposal" className="block text-sm font-medium text-text-secondary">Proposal</label>
                    <textarea id="proposal" rows={5} value={proposal} onChange={e => setProposal(e.target.value)} className="mt-1 w-full bg-background border border-border rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-secondary" placeholder="Describe why you're the best fit for this project..." required />
                  </div>
                  <Alert message={error} type="error" />
                  <Alert message={success} type="success" />
                  <button 
                    type="submit" 
                    disabled={isBidding}
                    className="bg-secondary hover:bg-primary text-white font-bold py-2 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center min-w-[120px] h-[40px]"
                  >
                    {isBidding ? (
                      <div className="w-5 h-5 border-2 border-t-transparent border-white rounded-full animate-spin"></div>
                    ) : (
                      'Submit Bid'
                    )}
                  </button>
                </form>
              )}
            </div>
          )}
        </div>

        {/* Right Sidebar */}
        <div className="lg:col-span-1 space-y-6">
            {/* Client Info Card */}
            {client && (
                <div className="bg-card p-6 rounded-lg border border-border">
                    <h3 className="text-xl font-bold text-text-primary mb-4">About the Client</h3>
                    
                    <div className="flex items-center gap-3 mb-4">
                        <img src={client.avatarUrl} alt={client.name} className="w-14 h-14 rounded-full"/>
                        <div>
                            <Link to={`/profile/${client.id}`} className="font-bold text-secondary hover:underline">{client.name}</Link>
                            <div className="flex items-center gap-1.5 mt-1">
                                <StarRating rating={client.avgRating} reviewCount={client.reviewsFromFreelancers.length} />
                                <span className={`text-sm ${client.reviewsFromFreelancers.length === 0 ? 'text-gray-500' : 'text-text-secondary'}`}>
                                    ({client.reviewsFromFreelancers.length} reviews)
                                </span>
                            </div>
                        </div>
                    </div>

                    <ul className="space-y-2 text-sm text-text-secondary border-t border-border pt-4">
                        <li className="flex items-center gap-2">
                            <MapPinIcon className="w-4 h-4" />
                            <span>{client.city}, {client.country.name} {client.country.flag}</span>
                        </li>
                    </ul>

                    <div className="mt-6">
                        <h4 className="text-lg font-semibold text-text-primary mb-3">Client Engagement</h4>
                        <ul className="space-y-3 text-sm text-text-secondary">
                            <li className="flex items-center justify-between"><span className="flex items-center gap-2"><UsersIcon className="w-4 h-4"/>Contacted freelancers</span> <span className="font-bold text-text-primary">{contactedFreelancers}</span></li>
                            <li className="flex items-center justify-between"><span className="flex items-center gap-2"><CheckCircleIcon className="w-4 h-4 text-green-400"/>Completed projects</span> <span className="font-bold text-text-primary">{completedProjects}</span></li>
                            <li className="flex items-center justify-between"><span className="flex items-center gap-2"><ClipboardListIcon className="w-4 h-4"/>Open projects</span> <span className="font-bold text-text-primary">{openProjects}</span></li>
                            <li className="flex items-center justify-between"><span className="flex items-center gap-2"><XCircleIcon className="w-4 h-4 text-red-400"/>Cancelled projects</span> <span className="font-bold text-text-primary">{cancelledProjects}</span></li>
                        </ul>
                    </div>
                    
                    <div className="mt-6">
                        <h4 className="text-lg font-semibold text-text-primary mb-3">Client Verification</h4>
                        <ul className="space-y-3">
                            <VerificationItem label="Identity verified" status={client.verifications.identity} icon={ShieldCheckIcon} />
                            <VerificationItem label="Payment verified" status={client.verifications.payment} icon={CreditCardIcon} />
                            <VerificationItem label="Deposit made" status={client.verifications.deposit} icon={DollarSignIcon} />
                            <VerificationItem label="Email verified" status={client.verifications.email} icon={EmailIcon} />
                            <VerificationItem label="Profile completed" status={client.verifications.profileCompleted} icon={UserCircleIcon} />
                            <VerificationItem label="Phone verified" status={client.verifications.phone} icon={PhoneIcon} />
                        </ul>
                    </div>
                </div>
            )}
            
            {/* Bids List */}
            <div className="bg-card p-6 rounded-lg border border-border">
                <h3 className="text-2xl font-bold text-text-primary mb-4">{project.bidCount} Bids</h3>
                <div className="space-y-4">
                    {project.bids.length > 0 ? project.bids.map(bid => (
                    <div key={bid.id} className="border-b border-border pb-4 last:border-b-0">
                        <div className="flex items-start gap-4">
                        <img src={bid.freelancerAvatar} alt={bid.freelancerName} className="w-12 h-12 rounded-full" />
                        <div>
                            <Link to={`/profile/${bid.freelancerId}`} className="font-bold text-secondary hover:underline">{bid.freelancerName}</Link>
                            <p className="text-sm text-text-secondary">{bid.timestamp}</p>
                            <p className="text-lg font-semibold text-green-400 mt-1">${bid.amount}</p>
                        </div>
                        </div>
                        <p className="mt-3 text-text-secondary text-sm">{bid.proposal}</p>
                    </div>
                    )) : <p className="text-text-secondary">No bids yet. Be the first to bid!</p>}
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;