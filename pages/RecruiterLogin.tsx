
import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
import Alert from '../components/Alert';
import { RecruiterIcon } from '../components/icons';

const RecruiterLogin: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const auth = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);
    try {
      const user = await auth?.login(email, password);
      if (user?.role === 'recruiter') {
        navigate('/recruiter/dashboard');
      } else {
        auth?.logout();
        setError("Access Denied. This login is for recruiters only.");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-800">
      <div className="w-full max-w-sm bg-card p-8 rounded-lg border border-border shadow-2xl">
        <div className="text-center mb-8">
          <RecruiterIcon className="w-16 h-16 mx-auto text-secondary mb-4" />
          <h2 className="text-3xl font-bold text-center text-secondary">Recruiter Portal</h2>
          <p className="text-text-secondary">Access your dashboard</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-text-secondary">Email Address</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="mt-1 w-full bg-background border border-border rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-secondary text-text-primary"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-text-secondary">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="mt-1 w-full bg-background border border-border rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-secondary text-text-primary"
            />
          </div>
          <Alert message={error} type="error" />
          <div>
            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex justify-center bg-secondary hover:bg-primary text-white font-bold py-3 px-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? <div className="w-6 h-6 border-2 border-t-transparent border-white rounded-full animate-spin"></div> : 'Login'}
            </button>
          </div>
        </form>
         <p className="mt-6 text-center text-sm text-text-secondary">
          Not a recruiter? <Link to="/login" className="font-medium text-secondary hover:underline">Login here</Link>.
        </p>
        <p className="mt-4 text-center text-xs text-text-secondary opacity-70">
          This is a demo template. The login functionality is for demonstration purposes only.
        </p>
      </div>
    </div>
  );
};

export default RecruiterLogin;