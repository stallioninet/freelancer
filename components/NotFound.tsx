
import React from 'react';
import { Link } from 'react-router-dom';

interface NotFoundProps {
  resource?: string;
  message?: string;
  showGoHomeLink?: boolean;
}

const NotFound: React.FC<NotFoundProps> = ({ 
  resource = 'Page', 
  message,
  showGoHomeLink = false
}) => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center p-8">
      <h2 className="text-6xl font-bold text-secondary mb-2">404</h2>
      <p className="text-2xl font-semibold text-text-primary mb-4">{resource} Not Found</p>
      <p className="text-text-secondary max-w-md">
        {message || `Sorry, we couldn't find the ${resource.toLowerCase()} you are looking for. It might have been removed or the link is incorrect.`}
      </p>
      {showGoHomeLink && (
        <Link 
          to="/" 
          className="mt-6 bg-secondary hover:bg-primary text-white font-bold py-2 px-6 rounded-lg transition-colors"
        >
          Go to Dashboard
        </Link>
      )}
    </div>
  );
};

export default NotFound;