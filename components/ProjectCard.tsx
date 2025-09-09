
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Project, Client } from '../types.js';
import StarRating from './StarRating.js';
import { StarIcon, FireIcon, ShieldCheckIcon, BriefcaseIcon, BookmarkIcon } from './icons/index.js';

const ProjectBadge: React.FC<{ icon: React.ElementType, text: string, color: string }> = ({ icon: Icon, text, color }) => (
  <div className={`flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full border ${color}`}>
    <Icon className="w-3.5 h-3.5" />
    <span>{text}</span>
  </div>
);

// FIX: Added missing interface for component props.
interface ProjectCardProps {
  project: Project;
  client: Client;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, client }) => {
  const [isBookmarked, setIsBookmarked] = useState(false);
  const reviewCount = client.reviewsFromFreelancers.length;

  const handleBookmarkClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsBookmarked(!isBookmarked);
  };

  return (
    <Link to={`/project/${project.id}`} className="block hover:no-underline">
        <div className="bg-card rounded-lg p-6 border border-border hover:border-secondary transition-all duration-300 shadow-lg flex flex-col gap-4">
          <div className="flex flex-col md:flex-row md:justify-between gap-6">
            {/* Main content area */}
            <div className="flex-grow">
                <div className="flex flex-wrap gap-2 mb-3">
                  {project.isFeatured && <ProjectBadge icon={StarIcon} text="Featured" color="bg-yellow-100 text-yellow-800 border-yellow-200 dark:border-yellow-500/30 dark:bg-yellow-500/20 dark:text-yellow-300" />}
                  {project.isUrgent && <ProjectBadge icon={FireIcon} text="Urgent" color="bg-red-100 text-red-800 border-red-200 dark:border-red-500/30 dark:bg-red-500/20 dark:text-red-300" />}
                  {project.isSealed && <ProjectBadge icon={ShieldCheckIcon} text="Sealed" color="bg-gray-100 text-gray-800 border-gray-200 dark:border-gray-500/30 dark:bg-gray-500/20 dark:text-gray-300" />}
                  {project.isNDA && <ProjectBadge icon={ShieldCheckIcon} text="NDA" color="bg-gray-100 text-gray-800 border-gray-200 dark:border-gray-500/30 dark:bg-gray-500/20 dark:text-gray-300" />}
                  {project.hasIpAgreement && <ProjectBadge icon={ShieldCheckIcon} text="IP Agreement" color="bg-gray-100 text-gray-800 border-gray-200 dark:border-gray-500/30 dark:bg-gray-500/20 dark:text-gray-300" />}
                  {project.isRecruiter && <ProjectBadge icon={BriefcaseIcon} text="Recruiter" color="bg-indigo-100 text-indigo-800 border-indigo-200 dark:border-indigo-500/30 dark:bg-indigo-500/20 dark:text-indigo-300" />}
                </div>
                <h3 className="text-xl font-bold text-secondary mb-2">{project.title}</h3>
                <p className="text-text-secondary mb-4 line-clamp-2">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.skills.slice(0, 5).map((skill) => (
                    <span key={skill} className="bg-gray-200 text-gray-700 dark:bg-gray-600 dark:text-text-primary text-xs font-semibold px-2.5 py-1 rounded-full">{skill}</span>
                  ))}
                  {project.skills.length > 5 && <span className="text-xs font-semibold py-1 text-text-secondary">+ {project.skills.length - 5} more</span>}
                </div>
            </div>
            
            {/* Stats area */}
            <div className="flex-shrink-0 flex flex-row md:flex-col items-end justify-between md:justify-center gap-2 text-right md:border-l md:border-border md:pl-6">
                <span className="font-bold text-xl text-green-400">${project.budget}</span>
                <span className="text-text-secondary">{project.bidCount} bids</span>
            </div>
          </div>

          <div className="pt-4 border-t border-border flex justify-between items-center text-sm text-text-secondary">
              <div className="flex items-center gap-4 flex-wrap">
                  <div className="flex items-center gap-1.5" title={`Client rating: ${client.avgRating} out of 5`}>
                      <StarRating rating={client.avgRating} reviewCount={reviewCount} />
                      <span className={reviewCount === 0 ? 'text-gray-500' : ''}>({reviewCount} reviews)</span>
                  </div>
                  <span>Posted {project.postedAt}</span>
              </div>
              <button 
                  onClick={handleBookmarkClick}
                  className="p-2 rounded-full hover:bg-border transition-colors flex-shrink-0"
                  aria-label={isBookmarked ? 'Remove bookmark' : 'Add bookmark'}
              >
                  <BookmarkIcon className={`w-5 h-5 transition-colors ${isBookmarked ? 'text-secondary fill-current' : 'text-text-secondary'}`} />
              </button>
          </div>
        </div>
    </Link>
  );
};

export default ProjectCard;