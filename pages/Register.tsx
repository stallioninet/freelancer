import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext.js';
import type { UserRole } from '../types.js';
import Alert from '../components/Alert.js';

const Register: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('client');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const auth = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }
    setError(null);
    setIsLoading(true);
    try {
      await auth?.register(name, email, password, role);
      navigate('/');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full flex items-center justify-center min-h-screen">
      <div className="w-full max-w-md bg-card p-8 rounded-lg border border-border shadow-lg">
        <h2 className="text-3xl font-bold text-center text-secondary mb-6">Create Account</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-text-secondary">Full Name</label>
            <input id="name" type="text" value={name} onChange={(e) => setName(e.target.value)} required className="mt-1 w-full bg-background border border-border rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-secondary text-text-primary" />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-text-secondary">Email Address</label>
            <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="mt-1 w-full bg-background border border-border rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-secondary text-text-primary" />
          </div>
          <div>
            <label htmlFor="password"className="block text-sm font-medium text-text-secondary">Password</label>
            <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={8} className="mt-1 w-full bg-background border border-border rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-secondary text-text-primary" />
          </div>
          <div>
            <span className="block text-sm font-medium text-text-secondary">I want to:</span>
            <div className="mt-2 grid grid-cols-1 gap-4">
                <label className={`p-3 border rounded-lg cursor-pointer text-center ${role === 'freelancer' ? 'border-secondary bg-secondary/10' : 'border-border'}`}>
                    <input type="radio" name="role" value="freelancer" checked={role === 'freelancer'} onChange={() => setRole('freelancer')} className="sr-only" />
                    Work as a Freelancer
                </label>
                <label className={`p-3 border rounded-lg cursor-pointer text-center ${role === 'client' ? 'border-secondary bg-secondary/10' : 'border-border'}`}>
                    <input type="radio" name="role" value="client" checked={role === 'client'} onChange={() => setRole('client')} className="sr-only" />
                    Hire for a project
                </label>
                <label className={`p-3 border rounded-lg cursor-pointer text-center ${role === 'recruiter' ? 'border-secondary bg-secondary/10' : 'border-border'}`}>
                    <input type="radio" name="role" value="recruiter" checked={role === 'recruiter'} onChange={() => setRole('recruiter')} className="sr-only" />
                    Work as a Recruiter
                </label>
            </div>
          </div>
          <Alert message={error} type="error" />
          <div>
            <button type="submit" disabled={isLoading} className="w-full flex justify-center bg-secondary hover:bg-primary text-white font-bold py-3 px-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
              {isLoading ? <div className="w-6 h-6 border-2 border-t-transparent border-white rounded-full animate-spin"></div> : 'Sign Up'}
            </button>
          </div>
        </form>
        <p className="mt-6 text-center text-text-secondary">
          Already have an account? <Link to="/login" className="font-medium text-secondary hover:underline">Log in</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;