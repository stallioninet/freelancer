
import React, { createContext, useState, useEffect, useCallback } from 'react';
import { MOCK_USERS, MOCK_FREELANCERS, MOCK_CLIENTS, MOCK_RECRUITERS } from '../constants.js';
import type { User, UserRole, Freelancer, Client, Recruiter } from '../types.js';

/**
 * @typedef {object} AuthContextType
 * @property {User | null} currentUser - The currently authenticated user object, or null if not logged in.
 * @property {boolean} isLoading - True while checking for an existing session, false otherwise.
 * @property {(email: string, pass: string) => Promise<User>} login - Function to authenticate a user.
 * @property {() => void} logout - Function to log out the current user.
 * @property {(name: string, email: string, pass: string, role: UserRole) => Promise<User>} register - Function to register a new user.
 */
interface AuthContextType {
  currentUser: User | null;
  isLoading: boolean;
  login: (email: string, pass: string) => Promise<User>;
  logout: () => void;
  register: (name: string, email: string, pass: string, role: UserRole) => Promise<User>;
}

/**
 * @type {React.Context<AuthContextType | null>}
 * @description Context for managing user authentication state throughout the application.
 */
export const AuthContext = createContext<AuthContextType | null>(null);

/**
 * @component AuthProvider
 * @description Provides authentication state and methods to its children. It handles login, logout, registration,
 * and session persistence using localStorage.
 * @param {object} props
 * @param {React.ReactNode} props.children - The child components that need access to the auth context.
 * @returns {React.ReactElement} The provider component.
 */
export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for a logged-in user in localStorage on initial load
    try {
      const storedUser = localStorage.getItem('currentUser');
      if (storedUser) {
        setCurrentUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Failed to parse user from localStorage", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const login = useCallback(async (email: string, pass: string): Promise<User> => {
    // Simulate API delay
    await new Promise(res => setTimeout(res, 500));
    const user = MOCK_USERS.find(u => u.email === email && u.password === pass);
    if (user) {
      const { password, ...userToStore } = user;
      setCurrentUser(userToStore);
      localStorage.setItem('currentUser', JSON.stringify(userToStore));
      return userToStore;
    } else {
      throw new Error("Invalid email or password");
    }
  }, []);

  const logout = useCallback(() => {
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
  }, []);

  const register = useCallback(async (name: string, email: string, pass: string, role: UserRole): Promise<User> => {
     await new Promise(res => setTimeout(res, 500));
     if (MOCK_USERS.some(u => u.email === email)) {
        throw new Error("An account with this email already exists.");
     }
     
     if (role === 'admin') {
        throw new Error("Cannot register as an administrator.");
     }

     const newId = Date.now(); // Use timestamp for a more unique ID in mock env
     const avatarUrl = `https://picsum.photos/seed/${name.split(' ')[0]}/100/100`;
     const joinedDate = new Date().toLocaleString('default', { month: 'long', year: 'numeric' });

     const newUser: User = {
        id: newId,
        name,
        email,
        password: pass, // In a real app, hash this!
        role,
        avatarUrl
     };

     if (role === 'freelancer') {
        const newFreelancerProfile: Freelancer = {
            id: newId,
            name,
            title: "New Freelancer",
            skills: [],
            rating: 0,
            reviews: 0,
            hourlyRate: 0,
            avatarUrl,
            coverPhotoUrl: `https://picsum.photos/seed/cover-${newId}/1200/400`,
            country: { name: "Earth", flag: "🌍" },
            joinedDate,
            localTime: "N/A",
            verifications: { identity: 'unverified', payment: 'unverified', phone: 'unverified', email: 'verified' },
            portfolio: [],
            clientReviews: [],
            experience: [],
            education: [],
            certifications: [],
            qualifications: [],
            references: [],
        };
        MOCK_FREELANCERS.push(newFreelancerProfile);
     } else if (role === 'client') {
        const newClientProfile: Client = {
            id: newId,
            name,
            companyName: `${name}'s Company`,
            tagline: "Ready to build something great!",
            avatarUrl,
            country: { name: "Earth", flag: "🌍" },
            city: "Global",
            joinedDate,
            verifications: { payment: 'unverified', phone: 'unverified', email: 'verified', identity: 'unverified', deposit: 'unverified', profileCompleted: 'unverified' },
            projectsPosted: 0,
            totalSpent: 0,
            avgRating: 0,
            reviewsFromFreelancers: [],
            about: `About ${name}`,
        };
        MOCK_CLIENTS.push(newClientProfile);
     } else if (role === 'recruiter') {
        const newRecruiterProfile: Recruiter = {
            id: newId,
            name,
            company: `${name.split(' ')[0]}'s Talent Agency`,
            specialties: [],
            avatarUrl,
            assignedClientIds: [],
            successfulHires: 0,
            avgTimeToHireDays: 0,
        };
        MOCK_RECRUITERS.push(newRecruiterProfile);
     }
     
     MOCK_USERS.push(newUser); // Simulate saving to DB
     
     const { password, ...userToStore } = newUser;
     setCurrentUser(userToStore);
     localStorage.setItem('currentUser', JSON.stringify(userToStore));
     return userToStore;
  }, []);

  const value = { currentUser, isLoading, login, logout, register };

  return (
    <AuthContext.Provider value={value}>
      {!isLoading && children}
    </AuthContext.Provider>
  );
};