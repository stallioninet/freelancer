


import React, { useState, useMemo, useEffect } from 'react';
import { MOCK_PROJECTS, MOCK_CLIENTS } from '../constants.js';
import ProjectCard from '../components/ProjectCard.js';
import Alert from '../components/Alert.js';
import type { Project, Client } from '../types.js';
import { XIcon } from '../components/icons/XIcon.js';
import ToggleSwitch from '../components/ToggleSwitch.js';

const Pagination: React.FC<{
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}> = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;

  const handlePrev = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  const pageNumbers = [];
  const maxPagesToShow = 5;
  const halfPagesToShow = Math.floor(maxPagesToShow / 2);

  if (totalPages <= maxPagesToShow) {
    for (let i = 1; i <= totalPages; i++) {
      pageNumbers.push(i);
    }
  } else {
    pageNumbers.push(1);
    let startPage = Math.max(2, currentPage - halfPagesToShow);
    let endPage = Math.min(totalPages - 1, currentPage + halfPagesToShow);
    
    if (currentPage - 1 <= halfPagesToShow) {
        endPage = maxPagesToShow - 1;
    }
    
    if (totalPages - currentPage <= halfPagesToShow) {
        startPage = totalPages - maxPagesToShow + 2;
    }

    if (startPage > 2) {
      pageNumbers.push('...');
    }
    
    for (let i = startPage; i <= endPage; i++) {
      pageNumbers.push(i);
    }

    if (endPage < totalPages - 1) {
      pageNumbers.push('...');
    }

    pageNumbers.push(totalPages);
  }


  return (
    <div className="flex justify-center items-center gap-2 mt-8" aria-label="Pagination">
      <button
        onClick={handlePrev}
        disabled={currentPage === 1}
        className="px-4 py-2 bg-card border border-border rounded-lg text-sm font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-border"
        aria-label="Go to previous page"
      >
        Previous
      </button>
      {pageNumbers.map((num, index) => (
        <React.Fragment key={index}>
          {num === '...' ? (
            <span className="px-4 py-2 text-sm text-text-secondary">...</span>
          ) : (
            <button
              onClick={() => onPageChange(num as number)}
              className={`w-10 h-10 rounded-lg text-sm font-semibold transition-colors ${
                currentPage === num
                  ? 'bg-secondary text-white'
                  : 'bg-card border border-border hover:bg-border'
              }`}
              aria-current={currentPage === num ? 'page' : undefined}
              aria-label={`Go to page ${num}`}
            >
              {num}
            </button>
          )}
        </React.Fragment>
      ))}
      <button
        onClick={handleNext}
        disabled={currentPage === totalPages}
        className="px-4 py-2 bg-card border border-border rounded-lg text-sm font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-border"
        aria-label="Go to next page"
      >
        Next
      </button>
    </div>
  );
};

const ProjectsList: React.FC = () => {
  const [fixedPriceBudget, setFixedPriceBudget] = useState({ min: '', max: '' });
  const [hourlyRateBudget, setHourlyRateBudget] = useState({ min: '', max: '' });
  const [projectTypeFilter, setProjectTypeFilter] = useState<'All' | 'fixed-price' | 'hourly'>('All');
  const [notification, setNotification] = useState<string | null>(null);

  const [skillSearchTerm, setSkillSearchTerm] = useState('');
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [countrySearchTerm, setCountrySearchTerm] = useState('');
  const [selectedCountries, setSelectedCountries] = useState<string[]>([]);
  const [isCountryDropdownOpen, setIsCountryDropdownOpen] = useState(false);

  type SortOption = 'relevance' | 'newest' | 'budget-desc' | 'budget-asc' | 'bids-desc' | 'bids-asc';
  const [sortOption, setSortOption] = useState<SortOption>('relevance');
  const [alertsEnabled, setAlertsEnabled] = useState(false);
  
  const [currentPage, setCurrentPage] = useState(1);
  const projectsPerPage = 12;

  const [listingTypes, setListingTypes] = useState({
    featured: false,
    sealed: false,
    nda: false,
    urgent: false,
    recruiter: false,
    ipAgreement: false,
  });
  
  useEffect(() => {
    setCurrentPage(1);
  }, [fixedPriceBudget, hourlyRateBudget, projectTypeFilter, selectedSkills, listingTypes, selectedCountries, sortOption]);

  const handleListingTypeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = event.target;
    setListingTypes(prev => ({ ...prev, [name]: checked }));
  };

  const handleSkillChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name: skill, checked } = event.target;
    setSelectedSkills(prev => {
      if (checked) {
        return [...prev, skill];
      } else {
        return prev.filter(s => s !== skill);
      }
    });
  };
  
  const addCountry = (country: string) => {
    setSelectedCountries(prev => [...prev, country]);
    setCountrySearchTerm('');
    setIsCountryDropdownOpen(false);
  };

  const removeCountry = (country: string) => {
    setSelectedCountries(prev => prev.filter(c => c !== country));
  };

  const handleBudgetChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    type: 'fixed' | 'hourly',
    boundary: 'min' | 'max'
  ) => {
    const { value } = e.target;
    const numericValue = value.replace(/[^0-9]/g, '');
    if (type === 'fixed') {
      setFixedPriceBudget(prev => ({ ...prev, [boundary]: numericValue }));
    } else {
      setHourlyRateBudget(prev => ({ ...prev, [boundary]: numericValue }));
    }
  };

  const listingTypeOptions = [
    { key: 'featured', label: 'Featured', projectKey: 'isFeatured' },
    { key: 'sealed', label: 'Sealed', projectKey: 'isSealed' },
    { key: 'nda', label: 'NDA', projectKey: 'isNDA' },
    { key: 'urgent', label: 'Urgent', projectKey: 'isUrgent' },
    { key: 'recruiter', label: 'Recruiter', projectKey: 'isRecruiter' },
    { key: 'ipAgreement', label: 'IP Agreement', projectKey: 'hasIpAgreement' },
  ] as const;

  const allSkills = useMemo(() => {
    const skillSet = new Set<string>();
    MOCK_PROJECTS.forEach(project => {
      project.skills.forEach(skill => skillSet.add(skill));
    });
    return Array.from(skillSet).sort((a, b) => a.localeCompare(b));
  }, []);

  const allCountries = useMemo(() => {
    const countrySet = new Set<string>();
    MOCK_CLIENTS.forEach(client => {
        countrySet.add(client.country.name);
    });
    return Array.from(countrySet).sort((a, b) => a.localeCompare(b));
  }, []);

  const clientCountryMap = useMemo(() => {
    const map = new Map<number, string>();
    MOCK_CLIENTS.forEach(client => {
        map.set(client.id, client.country.name);
    });
    return map;
  }, []);

  const clientMap = useMemo(() => {
    const map = new Map<number, Client>();
    MOCK_CLIENTS.forEach(client => map.set(client.id, client));
    return map;
  }, []);
  
  const visibleSkills = useMemo(() => {
    return allSkills.filter(skill =>
      skill.toLowerCase().includes(skillSearchTerm.toLowerCase())
    );
  }, [allSkills, skillSearchTerm]);
  
  const visibleCountries = useMemo(() => {
    return allCountries.filter(country =>
      country.toLowerCase().includes(countrySearchTerm.toLowerCase()) &&
      !selectedCountries.includes(country)
    );
  }, [allCountries, countrySearchTerm, selectedCountries]);

  const projectTypes: ('All' | 'fixed-price' | 'hourly')[] = ['All', 'fixed-price', 'hourly'];

  const filteredProjects = useMemo(() => {
    const minFixed = fixedPriceBudget.min !== '' ? parseFloat(fixedPriceBudget.min) : null;
    const maxFixed = fixedPriceBudget.max !== '' ? parseFloat(fixedPriceBudget.max) : null;
    const minHourly = hourlyRateBudget.min !== '' ? parseFloat(hourlyRateBudget.min) : null;
    const maxHourly = hourlyRateBudget.max !== '' ? parseFloat(hourlyRateBudget.max) : null;

    return MOCK_PROJECTS.filter(project => {
      const typeMatch = projectTypeFilter === 'All' || project.type === projectTypeFilter;
      
      const skillsMatch = selectedSkills.length === 0 || 
        selectedSkills.some(selectedSkill => 
          project.skills.some(projectSkill => 
            projectSkill === selectedSkill
          )
        );
      
      const listingTypeMatch = Object.entries(listingTypes)
        .every(([key, value]) => {
          if (!value) return true; // if filter is not checked, it's a match
          const projectKey = listingTypeOptions.find(opt => opt.key === key)?.projectKey;
          return projectKey ? project[projectKey] === true : true;
        });
      
      const clientCountry = clientCountryMap.get(project.clientId);
      const countryMatch = selectedCountries.length === 0 || (clientCountry && selectedCountries.includes(clientCountry));

      let budgetMatch = true;
      if (project.type === 'fixed-price') {
          if (minFixed !== null && project.budget < minFixed) budgetMatch = false;
          if (maxFixed !== null && project.budget > maxFixed) budgetMatch = false;
      } else if (project.type === 'hourly') {
          // Assuming project.budget is the hourly rate for hourly projects
          if (minHourly !== null && project.budget < minHourly) budgetMatch = false;
          if (maxHourly !== null && project.budget > maxHourly) budgetMatch = false;
      }

      return budgetMatch && typeMatch && skillsMatch && listingTypeMatch && countryMatch;
    });
  }, [fixedPriceBudget, hourlyRateBudget, projectTypeFilter, selectedSkills, listingTypes, selectedCountries, clientCountryMap]);
  
  const sortedProjects = useMemo(() => {
    const projectsToSort = [...filteredProjects]; // Create a mutable copy
    switch (sortOption) {
        case 'newest':
            // Assuming higher ID is newer. In a real app, we'd use a timestamp.
            return projectsToSort.sort((a, b) => b.id - a.id);
        case 'budget-desc':
            return projectsToSort.sort((a, b) => b.budget - a.budget);
        case 'budget-asc':
            return projectsToSort.sort((a, b) => a.budget - b.budget);
        case 'bids-desc':
            return projectsToSort.sort((a, b) => b.bidCount - a.bidCount);
        case 'bids-asc':
            return projectsToSort.sort((a, b) => a.bidCount - b.bidCount);
        case 'relevance':
        default:
            return projectsToSort;
    }
  }, [filteredProjects, sortOption]);

  const totalPages = Math.ceil(sortedProjects.length / projectsPerPage);
  const indexOfLastProject = currentPage * projectsPerPage;
  const indexOfFirstProject = indexOfLastProject - projectsPerPage;
  const currentProjects = sortedProjects.slice(indexOfFirstProject, indexOfLastProject);

  const handleAlertsToggle = () => {
    const newAlertsState = !alertsEnabled;
    setAlertsEnabled(newAlertsState);
    if (newAlertsState) {
        setNotification('Search saved! You will be notified when new projects matching your criteria are posted.');
    } else {
        setNotification('Alerts for this search have been disabled.');
    }
    setTimeout(() => {
        setNotification(null);
    }, 5000);
  };

  return (
    <div>
        <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold text-text-primary">Browse Projects</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Filters Sidebar */}
            <aside className="lg:col-span-1">
                <div className="bg-card p-6 rounded-lg border border-border sticky top-8">
                    <h3 className="text-lg font-bold text-text-primary border-b border-border pb-3 mb-4">Filters</h3>
                    <div className="space-y-6">
                        {/* Skills Filter */}
                        <div>
                            <label className="block text-sm font-medium text-text-secondary mb-2">Skills</label>
                            <input
                                type="text"
                                placeholder="Search skills..."
                                value={skillSearchTerm}
                                onChange={(e) => setSkillSearchTerm(e.target.value)}
                                className="w-full bg-background border border-border rounded-lg py-2 px-3 mb-2 focus:outline-none focus:ring-2 focus:ring-secondary text-text-primary text-sm"
                            />
                            <div className="max-h-48 overflow-y-auto space-y-2 border border-border rounded-md p-2">
                                {visibleSkills.map((skill) => (
                                    <label key={skill} className="flex items-center text-text-secondary hover:text-text-primary cursor-pointer">
                                        <input
                                            type="checkbox"
                                            name={skill}
                                            checked={selectedSkills.includes(skill)}
                                            onChange={handleSkillChange}
                                            className="h-4 w-4 rounded border-border bg-background text-secondary focus:ring-secondary"
                                        />
                                        <span className="ml-2 text-sm">{skill}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Project Type */}
                        <div>
                            <label className="block text-sm font-medium text-text-secondary mb-2">Project Type</label>
                            <div className="flex bg-background rounded-lg p-1 border border-border">
                                {projectTypes.map(type => (
                                    <button
                                        key={type}
                                        onClick={() => setProjectTypeFilter(type)}
                                        className={`flex-1 capitalize px-3 py-1.5 rounded-md text-sm font-semibold transition-colors ${
                                            projectTypeFilter === type
                                            ? 'bg-secondary text-white'
                                            : 'text-text-secondary hover:bg-border'
                                        }`}
                                    >
                                        {type.replace('-', ' ')}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Client Country */}
                        <div className="relative">
                            <label className="block text-sm font-medium text-text-secondary mb-2">Client's Country</label>
                            
                            {selectedCountries.length > 0 && (
                                <div className="flex flex-wrap gap-2 mb-2 p-2 border border-border rounded-md bg-background">
                                    {selectedCountries.map(country => (
                                        <div key={country} className="bg-secondary text-white text-xs font-semibold px-2 py-1 rounded-full flex items-center gap-1.5">
                                            <span>{country}</span>
                                            <button onClick={() => removeCountry(country)} className="hover:bg-primary rounded-full">
                                                <XIcon className="w-3 h-3" />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}

                            <input
                                type="text"
                                placeholder="Search and add countries..."
                                value={countrySearchTerm}
                                onChange={(e) => setCountrySearchTerm(e.target.value)}
                                onFocus={() => setIsCountryDropdownOpen(true)}
                                onBlur={() => setTimeout(() => setIsCountryDropdownOpen(false), 200)}
                                className="w-full bg-background border border-border rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-secondary text-text-primary text-sm"
                            />

                            {isCountryDropdownOpen && (
                                <div className="absolute z-10 w-full mt-1 bg-card border border-border rounded-md shadow-lg max-h-48 overflow-y-auto">
                                    {visibleCountries.length > 0 ? (
                                        <ul className="py-1">
                                            {visibleCountries.map((country) => (
                                                <li key={country}>
                                                    <button
                                                        type="button"
                                                        onClick={() => addCountry(country)}
                                                        className="w-full text-left px-4 py-2 text-sm text-text-secondary hover:bg-border"
                                                    >
                                                        {country}
                                                    </button>
                                                </li>
                                            ))}
                                        </ul>
                                    ) : (
                                        <p className="px-4 py-2 text-sm text-text-secondary">{countrySearchTerm ? 'No matching countries found.' : 'No more countries to add.'}</p>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Budget Filter */}
                        <div>
                            <label className="block text-sm font-medium text-text-secondary mb-2">Budget</label>
                            {(projectTypeFilter === 'All' || projectTypeFilter === 'fixed-price') && (
                                <div className="mb-4">
                                    <p className="text-xs text-text-primary mb-1">Fixed Price ($)</p>
                                    <div className="flex items-center gap-2">
                                        <input
                                            type="text"
                                            placeholder="Min"
                                            value={fixedPriceBudget.min}
                                            onChange={(e) => handleBudgetChange(e, 'fixed', 'min')}
                                            className="w-full bg-background border border-border rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-secondary text-text-primary text-sm"
                                        />
                                        <span className="text-text-secondary">-</span>
                                        <input
                                            type="text"
                                            placeholder="Max"
                                            value={fixedPriceBudget.max}
                                            onChange={(e) => handleBudgetChange(e, 'fixed', 'max')}
                                            className="w-full bg-background border border-border rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-secondary text-text-primary text-sm"
                                        />
                                    </div>
                                </div>
                            )}
                            {(projectTypeFilter === 'All' || projectTypeFilter === 'hourly') && (
                                <div>
                                    <p className="text-xs text-text-primary mb-1">Hourly Rate ($/hr)</p>
                                    <div className="flex items-center gap-2">
                                        <input
                                            type="text"
                                            placeholder="Min"
                                            value={hourlyRateBudget.min}
                                            onChange={(e) => handleBudgetChange(e, 'hourly', 'min')}
                                            className="w-full bg-background border border-border rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-secondary text-text-primary text-sm"
                                        />
                                        <span className="text-text-secondary">-</span>
                                        <input
                                            type="text"
                                            placeholder="Max"
                                            value={hourlyRateBudget.max}
                                            onChange={(e) => handleBudgetChange(e, 'hourly', 'max')}
                                            className="w-full bg-background border border-border rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-secondary text-text-primary text-sm"
                                        />
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Listing Type */}
                        <div>
                            <label className="block text-sm font-medium text-text-secondary mb-2">Listing Type</label>
                            <div className="space-y-2">
                                {listingTypeOptions.map(({ key, label }) => (
                                    <label key={key} className="flex items-center text-text-secondary hover:text-text-primary cursor-pointer">
                                        <input
                                            type="checkbox"
                                            name={key}
                                            checked={listingTypes[key]}
                                            onChange={handleListingTypeChange}
                                            className="h-4 w-4 rounded border-border bg-background text-secondary focus:ring-secondary"
                                        />
                                        <span className="ml-2 text-sm">{label}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Save Search Button */}
                        <div className="pt-4 border-t border-border">
                            <ToggleSwitch
                                checked={alertsEnabled}
                                onChange={handleAlertsToggle}
                                label="Receive alerts for this search"
                            />
                        </div>
                    </div>
                </div>
            </aside>

            {/* Projects List */}
            <main className="lg:col-span-3">
                <Alert message={notification} type="success" />

                 <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                    <h3 className="text-lg font-semibold text-text-primary whitespace-nowrap">
                        Top results - {sortedProjects.length} results
                    </h3>
                    <div className="w-full sm:w-auto">
                        <select
                            value={sortOption}
                            onChange={(e) => setSortOption(e.target.value as SortOption)}
                            className="w-full sm:w-auto bg-card border border-border rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-secondary text-text-primary text-sm"
                            aria-label="Sort projects by"
                        >
                            <option value="relevance">Sort by: Relevance</option>
                            <option value="newest">Sort by: Newest</option>
                            <option value="budget-desc">Sort by: Budget (High to Low)</option>
                            <option value="budget-asc">Sort by: Budget (Low to High)</option>
                            <option value="bids-desc">Sort by: Bids (Most)</option>
                            <option value="bids-asc">Sort by: Bids (Fewest)</option>
                        </select>
                    </div>
                </div>

                <div className="space-y-6">
                    {currentProjects.length > 0 ? (
                        currentProjects.map((project) => {
                            const client = clientMap.get(project.clientId);
                            if (!client) {
                                // In a real app, you might want to handle this case, 
                                // maybe with a loading skeleton or an error message.
                                // For this mock setup, we'll just skip rendering the card.
                                return null;
                            }
                            return <ProjectCard key={project.id} project={project} client={client} />;
                        })
                    ) : (
                        <p className="text-text-secondary col-span-full text-center py-8">No projects match your criteria.</p>
                    )}
                </div>

                <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={(page) => setCurrentPage(page)}
                />
            </main>
        </div>
    </div>
  );
};

export default ProjectsList;