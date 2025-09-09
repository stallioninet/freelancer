import React from 'react';
import { Link } from 'react-router-dom';
import type { Freelancer } from '../types.js';
import StarRating from './StarRating.js';

interface FreelancerCardProps {
  freelancer: Freelancer;
}

const FreelancerCard: React.FC<FreelancerCardProps> = ({ freelancer }) => {
  return (
    <Link to={`/profile/${freelancer.id}`} className="block hover:no-underline">
      <div className="bg-card rounded-lg p-6 border border-border text-center hover:border-secondary transition-all duration-300 shadow-lg h-full flex flex-col">
        <img src={freelancer.avatarUrl} alt={freelancer.name} className="w-24 h-24 rounded-full mx-auto mb-4 border-2 border-secondary" />
        <h3 className="text-xl font-bold text-text-primary">{freelancer.name}</h3>
        
        <div className="flex justify-center items-center gap-1.5 mb-2">
          <StarRating rating={freelancer.rating} reviewCount={freelancer.reviews} />
          <span className={`text-sm mt-0.5 ${freelancer.reviews === 0 ? 'text-gray-500' : 'text-text-secondary'}`}>({freelancer.reviews} reviews)</span>
        </div>

        <p className="text-secondary mb-4 flex-grow">{freelancer.title}</p>
        
        <div className="flex flex-wrap justify-center gap-2 mb-4">
          {freelancer.skills.slice(0, 3).map((skill) => (
            <span key={skill} className="bg-gray-200 text-gray-700 dark:bg-gray-600 dark:text-text-primary text-xs font-semibold px-2.5 py-1 rounded-full">{skill}</span>
          ))}
          {freelancer.skills.length > 3 && (
             <span className="text-xs font-semibold py-1 text-text-secondary">+ {freelancer.skills.length - 3} more</span>
          )}
        </div>
        
        <div className="pt-4 border-t border-border">
          <div className="font-bold text-lg text-green-400">${freelancer.hourlyRate}/hr</div>
        </div>
      </div>
    </Link>
  );
};

export default FreelancerCard;