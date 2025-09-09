


export interface Bid {
  id: number;
  freelancerId: number;
  freelancerName: string;
  freelancerAvatar: string;
  amount: number;
  proposal: string;
  timestamp: string;
}

export interface Project {
  id: number;
  clientId: number;
  title: string;
  description: string;
  budget: number;
  skills: string[];
  bids: Bid[];
  bidCount: number;
  category: string;
  type: 'fixed-price' | 'hourly';
  status: 'Bidding' | 'In Progress' | 'In Review' | 'Completed';
  recruiterStatus?: 'Sourcing' | 'Client Review' | 'Interviewing' | 'Offer' | 'Hired';
  freelancerId?: number;
  isFeatured?: boolean;
  isSealed?: boolean;
  isNDA?: boolean;
  isUrgent?: boolean;
  isRecruiter?: boolean;
  hasIpAgreement?: boolean;
  postedAt: string;
}

export interface PortfolioItem {
  id: number;
  title: string;
  imageUrl: string;
}

export interface ClientReview {
  id: number;
  clientName: string;
  clientAvatar: string;
  rating: number;
  comment: string;
  date: string;
}

export interface ReviewFromFreelancer {
  id: number;
  freelancerName: string;
  freelancerAvatar: string;
  rating: number;
  comment: string;
  date: string;
}

export type VerificationStatus = 'unverified' | 'pending' | 'verified' | 'rejected';


export interface Client {
  id: number;
  name: string;
  companyName: string;
  tagline: string;
  avatarUrl: string;
  country: { name: string; flag: string };
  city: string;
  joinedDate: string;
  verifications: {
    payment: VerificationStatus;
    phone: VerificationStatus;
    email: VerificationStatus;
    identity: VerificationStatus;
    deposit: VerificationStatus;
    profileCompleted: VerificationStatus;
  };
  projectsPosted: number;
  totalSpent: number;
  avgRating: number;
  reviewsFromFreelancers: ReviewFromFreelancer[];
  about: string;
  assignedRecruiterId?: number;
}

export interface Experience {
  title: string;
  company: string;
  period: string;
  description: string;
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
}

export interface Certification {
  name: string;
  issuer: string;
  year: number;
}

export interface Qualification {
  name: string;
}

export interface Reference {
    name: string;
    relationship: string;
    comment: string;
}

export interface Freelancer {
  id: number;
  name: string;
  title: string;
  skills: string[];
  rating: number;
  reviews: number;
  hourlyRate: number;
  avatarUrl: string;
  coverPhotoUrl: string;
  country: { name: string; flag: string };
  joinedDate: string;
  localTime: string;
  verifications: {
    identity: VerificationStatus;
    payment: VerificationStatus;
    phone: VerificationStatus;
    email: VerificationStatus;
  };
  portfolio: PortfolioItem[];
  clientReviews: ClientReview[];
  experience: Experience[];
  education: Education[];
  certifications: Certification[];
  qualifications: Qualification[];
  references: Reference[];
  isOnline?: boolean;
  withdrawalsOnHold?: boolean;
}

export interface Recruiter {
  id: number;
  name: string;
  company: string;
  specialties: string[];
  avatarUrl: string;
  assignedClientIds: number[];
  successfulHires: number;
  avgTimeToHireDays: number;
}

export interface AiGeneratedProject {
  title: string;
  description: string;
  skills: string[];
  budgetCategory: 'Small ($100 - $500)' | 'Medium ($500 - $2000)' | 'Large ($2000+)';
}

export type UserRole = 'client' | 'freelancer' | 'admin' | 'recruiter';

export interface User {
  id: number;
  name: string;
  email: string;
  password?: string; // Should not be stored long-term
  role: UserRole;
  avatarUrl: string;
  title?: string;
}

export interface Message {
  id: number;
  senderId: number;
  text: string;
  timestamp: string;
}

export interface Conversation {
  id: string; // e.g., "1-101"
  participantIds: [number, number];
  messages: Message[];
  status: 'active' | 'pending' | 'blocked';
  archived: boolean;
  muted: boolean;
}

// For use in context, to avoid repeated lookups
export interface EnrichedConversation extends Omit<Conversation, 'participantIds'> {
    otherParticipant: User;
}

export type CandidatePipelineStatus = 'Sourced' | 'Submitted to Client' | 'Client Reviewing' | 'Interviewing' | 'Offer Sent' | 'Hired' | 'Rejected';

export interface CandidatePipelineEntry {
  id: number;
  projectId: number;
  freelancerId: number;
  status: CandidatePipelineStatus;
  submittedAt: string;
  notes?: string;
}