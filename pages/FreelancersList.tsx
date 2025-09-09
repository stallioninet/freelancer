



import React, { useState, useMemo, useEffect } from 'react';
import { MOCK_FREELANCERS } from '../constants.js';
import FreelancerRow from '../components/FreelancerRow.js';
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

const FreelancersList: React.FC = () => {
  const [hourlyRate, setHourlyRate] = useState({ min: '', max: '' });
  const [minRating, setMinRating] = useState<number>(0);
  
  const [skillSearchTerm, setSkillSearchTerm] = useState('');
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  
  const [countrySearchTerm, setCountrySearchTerm] = useState('');
  const [selectedCountries, setSelectedCountries] = useState<string[]>([]);
  const [isCountryDropdownOpen, setIsCountryDropdownOpen] = useState(false);
  
  const [verifications, setVerifications] = useState({
    identity: false,
    payment: false,
    phone: false,
    email: false,
  });
  
  const [onlineOnly, setOnlineOnly] = useState(false);

  type SortOption = 'relevance' | 'rating-desc' | 'rate-desc' | 'rate-asc';
  const [sortOption, setSortOption] = useState<SortOption>('relevance');
  
  const [currentPage, setCurrentPage] = useState(1);
  const freelancersPerPage = 10; // Adjusted for row layout

  useEffect(() => {
    setCurrentPage(1);
  }, [hourlyRate, minRating, selectedSkills, selectedCountries, verifications, sortOption, onlineOnly]);

  const allSkills = useMemo(() => {
    const skillSet = new Set<string>();
    MOCK_FREELANCERS.forEach(freelancer => {
      freelancer.skills.forEach(skill => skillSet.add(skill));
    });
    return Array.from(skillSet).sort((a, b) => a.localeCompare(b));
  }, []);

  const allCountries = useMemo(() => {
    const countrySet = new Set<string>();
    MOCK_FREELANCERS.forEach(freelancer => {
        countrySet.add(freelancer.country.name);
    });
    return Array.from(countrySet).sort((a, b) => a.localeCompare(b));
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
  
  const filteredFreelancers = useMemo(() => {
    const minRate = hourlyRate.min !== '' ? parseFloat(hourlyRate.min) : null;
    const maxRate = hourlyRate.max !== '' ? parseFloat(hourlyRate.max) : null;

    return MOCK_FREELANCERS.filter(freelancer => {
      const rateMatch = (minRate === null || freelancer.hourlyRate >= minRate) &&
                        (maxRate === null || freelancer.hourlyRate <= maxRate);
      
      const ratingMatch = freelancer.rating >= minRating;

      const skillsMatch = selectedSkills.length === 0 || 
        selectedSkills.every(skill => freelancer.skills.includes(skill));
        
      const countryMatch = selectedCountries.length === 0 || selectedCountries.includes(freelancer.country.name);
      
      const verificationMatch = Object.entries(verifications).every(([key, value]) => {
          if (!value) return true;
          return freelancer.verifications[key as keyof typeof verifications] === 'verified';
      });
      
      const onlineMatch = !onlineOnly || freelancer.isOnline === true;

      return rateMatch && ratingMatch && skillsMatch && countryMatch && verificationMatch && onlineMatch;
    });
  }, [hourlyRate, minRating, selectedSkills, selectedCountries, verifications, onlineOnly]);
  
  const sortedFreelancers = useMemo(() => {
    const freelancersToSort = [...filteredFreelancers];
    switch (sortOption) {
        case 'rating-desc':
            return freelancersToSort.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
        case 'rate-desc':
            return freelancersToSort.sort((a, b) => b.hourlyRate - a.hourlyRate);
        case 'rate-asc':
            return freelancersToSort.sort((a, b) => a.hourlyRate - b.hourlyRate);
        case 'relevance':
        default:
            return freelancersToSort;
    }
  }, [filteredFreelancers, sortOption]);
  
  const totalPages = Math.ceil(sortedFreelancers.length / freelancersPerPage);
  const indexOfLastFreelancer = currentPage * freelancersPerPage;
  const indexOfFirstFreelancer = indexOfLastFreelancer - freelancersPerPage;
  const currentFreelancers = sortedFreelancers.slice(indexOfFirstFreelancer, indexOfLastFreelancer);

  const handleRateChange = (e: React.ChangeEvent<HTMLInputElement>, boundary: 'min' | 'max') => {
    const { value } = e.target;
    const numericValue = value.replace(/[^0-9]/g, '');
    setHourlyRate(prev => ({ ...prev, [boundary]: numericValue }));
  };
  
  const handleSkillChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name: skill, checked } = event.target;
    setSelectedSkills(prev => checked ? [...prev, skill] : prev.filter(s => s !== skill));
  };
  
  const handleVerificationChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = event.target;
    setVerifications(prev => ({ ...prev, [name]: checked }));
  };
  
  const addCountry = (country: string) => {
    setSelectedCountries(prev => [...prev, country]);
    setCountrySearchTerm('');
    setIsCountryDropdownOpen(false);
  };
  const removeCountry = (country: string) => {
    setSelectedCountries(prev => prev.filter(c => c !== country));
  };

  const verificationOptions = [
    { key: 'identity', label: 'Identity Verified' },
    { key: 'payment', label: 'Payment Verified' },
    { key: 'phone', label: 'Phone Verified' },
    { key: 'email', label: 'Email Verified' },
  ] as const;

  const ratingOptions = [
    { label: 'Any Rating', value: 0 },
    { label: '4.0 stars & up', value: 4.0 },
    { label: '4.5 stars & up', value: 4.5 },
    { label: '4.9 stars & up', value: 4.9 },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-text-primary">Find Freelancers</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filters Sidebar */}
        <aside className="lg:col-span-1">
          <div className="bg-card p-6 rounded-lg border border-border sticky top-8">
            <h3 className="text-lg font-bold text-text-primary border-b border-border pb-3 mb-4">Filters</h3>
            <div className="space-y-6">
              
              {/* Hourly Rate */}
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">Hourly Rate ($/hr)</label>
                <div className="flex items-center gap-2">
                    <input type="text" placeholder="Min" value={hourlyRate.min} onChange={(e) => handleRateChange(e, 'min')} className="w-full bg-background border border-border rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-secondary text-text-primary text-sm" />
                    <span className="text-text-secondary">-</span>
                    <input type="text" placeholder="Max" value={hourlyRate.max} onChange={(e) => handleRateChange(e, 'max')} className="w-full bg-background border border-border rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-secondary text-text-primary text-sm" />
                </div>
              </div>

              {/* Skills Filter */}
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">Skills</label>
                <input type="text" placeholder="Search skills..." value={skillSearchTerm} onChange={(e) => setSkillSearchTerm(e.target.value)} className="w-full bg-background border border-border rounded-lg py-2 px-3 mb-2 focus:outline-none focus:ring-2 focus:ring-secondary text-text-primary text-sm" />
                <div className="max-h-48 overflow-y-auto space-y-2 border border-border rounded-md p-2">
                  {visibleSkills.map(skill => (
                    <label key={skill} className="flex items-center text-text-secondary hover:text-text-primary cursor-pointer">
                      <input type="checkbox" name={skill} checked={selectedSkills.includes(skill)} onChange={handleSkillChange} className="h-4 w-4 rounded border-border bg-background text-secondary focus:ring-secondary" />
                      <span className="ml-2 text-sm">{skill}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Rating Filter */}
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">Rating</label>
                <div className="space-y-2">
                  {ratingOptions.map(option => (
                    <label key={option.value} className="flex items-center text-text-secondary hover:text-text-primary cursor-pointer">
                      <input type="radio" name="rating" value={option.value} checked={minRating === option.value} onChange={() => setMinRating(option.value)} className="h-4 w-4 border-border bg-background text-secondary focus:ring-secondary" />
                      <span className="ml-2 text-sm">{option.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Country Filter */}
              <div className="relative">
                <label className="block text-sm font-medium text-text-secondary mb-2">Country</label>
                {selectedCountries.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-2 p-2 border border-border rounded-md bg-background">
                        {selectedCountries.map(country => (
                            <div key={country} className="bg-secondary text-white text-xs font-semibold px-2 py-1 rounded-full flex items-center gap-1.5">
                                <span>{country}</span>
                                <button onClick={() => removeCountry(country)} className="hover:bg-primary rounded-full"><XIcon className="w-3 h-3" /></button>
                            </div>
                        ))}
                    </div>
                )}
                <input type="text" placeholder="Search and add countries..." value={countrySearchTerm} onChange={(e) => setCountrySearchTerm(e.target.value)} onFocus={() => setIsCountryDropdownOpen(true)} onBlur={() => setTimeout(() => setIsCountryDropdownOpen(false), 200)} className="w-full bg-background border border-border rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-secondary text-text-primary text-sm" />
                {isCountryDropdownOpen && (
                    <div className="absolute z-10 w-full mt-1 bg-card border border-border rounded-md shadow-lg max-h-48 overflow-y-auto">
                      {visibleCountries.length > 0 ? (
                        <ul className="py-1">
                          {visibleCountries.map(country => (
                            <li key={country}><button type="button" onClick={() => addCountry(country)} className="w-full text-left px-4 py-2 text-sm text-text-secondary hover:bg-border">{country}</button></li>
                          ))}
                        </ul>
                      ) : (<p className="px-4 py-2 text-sm text-text-secondary">{countrySearchTerm ? 'No countries found.' : 'No more to add.'}</p>)}
                    </div>
                )}
              </div>

              {/* Verifications */}
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">Verifications</label>
                <div className="space-y-2">
                  {verificationOptions.map(({ key, label }) => (
                    <label key={key} className="flex items-center text-text-secondary hover:text-text-primary cursor-pointer">
                        <input type="checkbox" name={key} checked={verifications[key]} onChange={handleVerificationChange} className="h-4 w-4 rounded border-border bg-background text-secondary focus:ring-secondary" />
                        <span className="ml-2 text-sm">{label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Online Status */}
              <div className="pt-4 border-t border-border">
                <ToggleSwitch 
                  checked={onlineOnly}
                  onChange={() => setOnlineOnly(!onlineOnly)}
                  label="Online Freelancers"
                />
              </div>

            </div>
          </div>
        </aside>

        {/* Freelancers List */}
        <main className="lg:col-span-3">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
              <h3 className="text-lg font-semibold text-text-primary whitespace-nowrap">
                  Top results - {sortedFreelancers.length} results
              </h3>
              <div className="w-full sm:w-auto">
                  <select
                      value={sortOption}
                      onChange={(e) => setSortOption(e.target.value as SortOption)}
                      className="w-full sm:w-auto bg-card border border-border rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-secondary text-text-primary text-sm"
                      aria-label="Sort freelancers by"
                  >
                      <option value="relevance">Sort by: Relevance</option>
                      <option value="rating-desc">Sort by: Rating (High to Low)</option>
                      <option value="rate-desc">Sort by: Rate (High to Low)</option>
                      <option value="rate-asc">Sort by: Rate (Low to High)</option>
                  </select>
              </div>
          </div>
          
          <div className="space-y-4">
            {currentFreelancers.length > 0 ? (
              currentFreelancers.map((freelancer) => (
                <FreelancerRow key={freelancer.id} freelancer={freelancer} />
              ))
            ) : (
              <div className="text-center py-16 bg-card border border-border rounded-lg">
                <h3 className="text-xl font-semibold text-text-primary">No Freelancers Found</h3>
                <p className="text-text-secondary mt-2">No freelancers match your criteria.</p>
              </div>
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

export default FreelancersList;