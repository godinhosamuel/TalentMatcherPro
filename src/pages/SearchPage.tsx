import { useState, useEffect } from 'react';
import {
  Search,
  Sliders,
  X,
  ChevronDown,
  Briefcase,
  MapPin,
  Clock,
  Building2,
  DollarSign,
  Users,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

// ✅ API Endpoint
const API_URL = 'https://n49rx64onl.execute-api.us-east-1.amazonaws.com/FindJobLambda';

// ✅ Interfaces
interface JobPosting {
  title: string;
  company: string;
  location?: string;
  type?: string;
  experience?: string;
  salary?: string;
  [key: string]: any;
}

interface FilterTagProps {
  label: string;
  onRemove: () => void;
}

interface FilterSectionProps {
  title: string;
  children: React.ReactNode;
}

interface ErrorMessageBoxProps {
  message: string;
}

// ✅ Helper functions to extract unique values from job data
const getUniqueLocations = (jobs: JobPosting[]) => {
  const locations = jobs.map(job => {
    const jobData = job._source || job;
    return jobData.job_location || jobData.job_city || 'Remote';
  }).filter(Boolean);
  return [...new Set(locations)].sort();
};

// const getUniqueJobTypes = (jobs: JobPosting[]) => {
//   const types = jobs.map(job => {
//     const jobData = job._source || job;
//     return jobData.type || 'Full-time';
//   }).filter(Boolean);
//   return [...new Set(types)].sort();
// };

// const getUniqueCompanies = (jobs: JobPosting[]) => {
//   const companies = jobs.map(job => {
//     const jobData = job._source || job;
//     return jobData.company_name || 'Unknown';
//   }).filter(Boolean);
//   return [...new Set(companies)].sort();
// };

const getSalaryRanges = () => {
  return ['$0 - $50k', '$50k - $70k', '$70k - $100k', '$100k - $130k', '$130k - $160k', '$160k+'];
};

// ✅ Filter Tag Component
const FilterTag = ({ label, onRemove }: FilterTagProps) => (
  <span className="flex items-center text-xs font-medium bg-primary-100 text-primary-800 rounded-full px-2.5 py-1">
    {label}
    <button onClick={onRemove} className="ml-1 text-primary-600 hover:text-primary-800">
      <X className="h-3 w-3" />
    </button>
  </span>
);

// ✅ Filter Section Component
const FilterSection = ({ title, children }: FilterSectionProps) => {
  const [isOpen, setIsOpen] = useState(true);
  return (
    <div className="border-b border-gray-200 pb-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex justify-between items-center w-full py-4 text-sm font-medium text-gray-900"
      >
        <span>{title}</span>
        <ChevronDown
          className={`h-5 w-5 text-gray-400 transform transition-transform duration-200 ${isOpen ? '' : '-rotate-90'}`}
        />
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96' : 'max-h-0'}`}>
        {children}
      </div>
    </div>
  );
};

// ✅ Error Message Box Component
const ErrorMessageBox = ({ message }: ErrorMessageBoxProps) => (
  <div className="flex items-center p-4 bg-red-50 border-l-4 border-red-400 text-red-700 rounded-xl shadow-sm mb-4">
    <AlertTriangle className="h-6 w-6 mr-3" />
    <div>
      <h4 className="font-semibold">API Error</h4>
      <p className="text-sm">{message}</p>
    </div>
  </div>
);

// ✅ Pagination Component
interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  totalJobs: number;
  jobsPerPage: number;
}

const PaginationComponent = ({ currentPage, totalPages, onPageChange, totalJobs, jobsPerPage }: PaginationProps) => {
  const startJob = (currentPage - 1) * jobsPerPage + 1;
  const endJob = Math.min(currentPage * jobsPerPage, totalJobs);

  const getPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 7;
    
    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 4) {
        for (let i = 1; i <= 5; i++) pages.push(i);
        pages.push('...');
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 3) {
        pages.push(1);
        pages.push('...');
        for (let i = totalPages - 4; i <= totalPages; i++) pages.push(i);
      } else {
        pages.push(1);
        pages.push('...');
        for (let i = currentPage - 1; i <= currentPage + 1; i++) pages.push(i);
        pages.push('...');
        pages.push(totalPages);
      }
    }
    return pages;
  };

  if (totalPages <= 1) return null;

  return (
    <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6 rounded-xl shadow-sm">
      <div className="flex-1 flex justify-between sm:hidden">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Previous
        </button>
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Next
        </button>
      </div>
      <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-gray-700">
            Showing <span className="font-medium">{startJob}</span> to <span className="font-medium">{endJob}</span> of{' '}
            <span className="font-medium">{totalJobs}</span> results
          </p>
        </div>
        <div>
          <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
            <button
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            
            {getPageNumbers().map((page, index) => (
              page === '...' ? (
                <span key={index} className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700">
                  ...
                </span>
              ) : (
                <button
                  key={index}
                  onClick={() => onPageChange(page as number)}
                  className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${
                    currentPage === page
                      ? 'z-10 bg-primary-50 border-primary-500 text-primary-600'
                      : 'bg-white border-gray-300 text-gray-500 hover:bg-gray-50'
                  }`}
                >
                  {page}
                </button>
              )
            ))}
            
            <button
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </nav>
        </div>
      </div>
    </div>
  );
};

const SearchPage = () => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filtersOpen, setFiltersOpen] = useState(false);
  // const [selectedCompanies, setSelectedCompanies] = useState<string[]>([]);
  const [selectedLocations, setSelectedLocations] = useState<string[]>([]);
  // const [selectedJobTypes, setSelectedJobTypes] = useState<string[]>([]);
  const [selectedSalaryRanges, setSelectedSalaryRanges] = useState<string[]>([]);
  // const [remoteOnly, setRemoteOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<string>('relevance');
  const [jobs, setJobs] = useState<JobPosting[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [jobsPerPage] = useState<number>(25); // Show 25 jobs per page

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchJobs(searchQuery);
    }, 500);
    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery]);

  // Load some initial jobs when component mounts
  useEffect(() => {
    fetchJobs(''); // Search for ALL jobs initially to show some results
  }, []);

  const fetchJobs = async (query: string) => {
    if (!API_URL || API_URL.trim() === '') {
      console.error('API_URL is not configured.');
      setIsLoading(false);
      setError('API URL is not set.');
      return;
    }

    // For empty queries, we'll fetch all jobs (match_all query)
    // Don't return early for empty queries

    setIsLoading(true);
    setError(null);
    setJobs([]);

    const MAX_RETRIES = 5;
    const initialDelay = 1000;

    for (let i = 0; i < MAX_RETRIES; i++) {
      try {
        const payload = { 
          query: query,
          size: 100        // Simple request for 100 results
        };
        const response = await fetch(API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status} - ${response.statusText}`);
        }

        const data = await response.json();
        console.log('=== FULL API RESPONSE ===');
        console.log('Lambda Response:', data);
        console.log('Response keys:', Object.keys(data));
        console.log('Number of jobs returned:', data.jobs ? data.jobs.length : 0);
        console.log('Total available jobs (if provided):', data.total || data.totalHits || data.count || 'Not provided');
        console.log('Has pagination info:', data.pagination || data.hasMore || data.nextPage || 'None found');
        console.log('Jobs array:', data.jobs);
        console.log('=== END API RESPONSE ===');
        setJobs(data.jobs || []);
        setIsLoading(false);
        return;
      } catch (e: any) {
        if (i < MAX_RETRIES - 1) {
          const delay = initialDelay * Math.pow(2, i);
          await new Promise((resolve) => setTimeout(resolve, delay));
        } else {
          console.error('Failed to fetch jobs:', e);
          setError(`Error fetching job postings: ${e.message}`);
          setIsLoading(false);
        }
      }
    }
  };

  // Helper function to categorize salary into ranges
  const categorizeSalary = (salary: string | number | null | undefined): string => {
    if (!salary) return 'Not disclosed';
    
    let salaryNum = 0;
    if (typeof salary === 'string') {
      // Extract number from salary string
      const match = salary.match(/[\d,]+/);
      if (match) {
        salaryNum = parseInt(match[0].replace(/,/g, ''));
      }
    } else {
      salaryNum = salary;
    }
    
    if (salaryNum === 0) return 'Not disclosed';
    if (salaryNum < 50000) return '$0 - $50k';
    if (salaryNum < 70000) return '$50k - $70k';
    if (salaryNum < 100000) return '$70k - $100k';
    if (salaryNum < 130000) return '$100k - $130k';
    if (salaryNum < 160000) return '$130k - $160k';
    return '$160k+';
  };

  // Helper function to extract salary number for sorting
  const extractSalaryNumber = (salary: string | number | null | undefined): number => {
    if (!salary) return 0;
    
    if (typeof salary === 'number') return salary;
    
    if (typeof salary === 'string') {
      // Extract number from salary string
      const match = salary.match(/[\d,]+/);
      if (match) {
        return parseInt(match[0].replace(/,/g, ''));
      }
    }
    
    return 0;
  };

  // Filter jobs locally based on filters
  const filteredJobs = jobs
    .filter((job) => {
      const jobData = job._source || job;
      
      // Location filter
      if (selectedLocations.length > 0) {
        const location = jobData.job_location || jobData.job_city || 'Remote';
        if (!selectedLocations.includes(location)) return false;
      }
      
      // Salary Range filter
      if (selectedSalaryRanges.length > 0) {
        const salaryRange = categorizeSalary(jobData.salary);
        if (!selectedSalaryRanges.includes(salaryRange)) return false;
      }
      
      return true;
    });

  // Sort filtered jobs based on selected sort option
  const sortedJobs = [...filteredJobs].sort((a, b) => {
    const jobA = a._source || a;
    const jobB = b._source || b;
    
    switch (sortBy) {
      case 'salary-high':
        const salaryA = extractSalaryNumber(jobA.salary);
        const salaryB = extractSalaryNumber(jobB.salary);
        return salaryB - salaryA; // High to low
        
      case 'salary-low':
        const salaryA2 = extractSalaryNumber(jobA.salary);
        const salaryB2 = extractSalaryNumber(jobB.salary);
        return salaryA2 - salaryB2; // Low to high
        
      case 'company':
        const companyA = (jobA.company_name || 'Unknown').toLowerCase();
        const companyB = (jobB.company_name || 'Unknown').toLowerCase();
        return companyA.localeCompare(companyB);
        
      case 'title':
        const titleA = (jobA.job_title || 'Untitled').toLowerCase();
        const titleB = (jobB.job_title || 'Untitled').toLowerCase();
        return titleA.localeCompare(titleB);
        
      case 'relevance':
      default:
        // For relevance, we'll keep the original order (as returned by search API)
        return 0;
    }
  });

  // Pagination calculations
  const totalJobs = sortedJobs.length;
  const totalPages = Math.ceil(totalJobs / jobsPerPage);
  const startIndex = (currentPage - 1) * jobsPerPage;
  const endIndex = startIndex + jobsPerPage;
  const currentJobs = sortedJobs.slice(startIndex, endIndex);

  // Reset page when filters or sort change
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedLocations, selectedSalaryRanges, searchQuery, sortBy]);

  // Toggle Handlers
  // const toggleCompany = (company: string) =>
  //   selectedCompanies.includes(company)
  //     ? setSelectedCompanies(selectedCompanies.filter((c) => c !== company))
  //     : setSelectedCompanies([...selectedCompanies, company]);

  const toggleLocation = (location: string) =>
    selectedLocations.includes(location)
      ? setSelectedLocations(selectedLocations.filter((l) => l !== location))
      : setSelectedLocations([...selectedLocations, location]);

  // const toggleJobType = (type: string) =>
  //   selectedJobTypes.includes(type)
  //     ? setSelectedJobTypes(selectedJobTypes.filter((t) => t !== type))
  //     : setSelectedJobTypes([...selectedJobTypes, type]);

  const toggleSalaryRange = (range: string) =>
    selectedSalaryRanges.includes(range)
      ? setSelectedSalaryRanges(selectedSalaryRanges.filter((r) => r !== range))
      : setSelectedSalaryRanges([...selectedSalaryRanges, range]);

  const clearAllFilters = () => {
    setSelectedLocations([]);
    setSelectedSalaryRanges([]);
    setSearchQuery('');
    fetchJobs(''); // Search for all jobs to show some results
  };

  // Generate dynamic filter options from current job data
  const availableLocations = getUniqueLocations(jobs);
  // const availableJobTypes = getUniqueJobTypes(jobs);
  // const availableCompanies = getUniqueCompanies(jobs);
  const availableSalaryRanges = getSalaryRanges();

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-primary-700 text-white py-10 px-4 sm:px-6 lg:px-8 rounded-xl mb-8 shadow-lg">
          <h1 className="text-3xl font-bold font-heading">Find Your Perfect Job</h1>
          <p className="mt-2 text-white/80 max-w-3xl">
            Discover job opportunities that match your skills and experience. Our AI analyzes your resume to find the best matches.
          </p>

          {/* Search and Filters Button */}
          <div className="mt-6 flex flex-col md:flex-row gap-4">
            <div className="relative flex-grow">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="block w-full pl-10 pr-3 py-3 border border-transparent rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-400 bg-white text-gray-900"
                placeholder="Search for job titles, companies, or keywords..."
              />
            </div>

            <button
              onClick={() => setFiltersOpen(!filtersOpen)}
              className="md:w-auto w-full inline-flex items-center justify-center px-6 py-3 border border-transparent rounded-lg text-white bg-primary-600 hover:bg-primary-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-400"
            >
              <Sliders className="h-5 w-5 mr-2" />
              Filters
            </button>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Panel - Desktop */}
          <div className="hidden lg:block lg:col-span-1 space-y-6 w-full">
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
                {(selectedLocations.length > 0 ||
                  selectedSalaryRanges.length > 0) && (
                  <button onClick={clearAllFilters} className="text-sm text-primary-600 hover:text-primary-700">
                    Clear All
                  </button>
                )}
              </div>

              {/* Company Filter */}
              {/* <FilterSection title="Companies">
                <div className="space-y-2 mt-2 max-h-48 overflow-y-auto">
                  {availableCompanies.slice(0, 15).map((company) => (
                    <div key={company} className="flex items-center">
                      <input
                        type="checkbox"
                        id={`company-${company}`}
                        checked={selectedCompanies.includes(company)}
                        onChange={() => toggleCompany(company)}
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 rounded"
                      />
                      <label htmlFor={`company-${company}`} className="ml-2 text-sm text-gray-700">
                        {company}
                      </label>
                    </div>
                  ))}
                  {availableCompanies.length > 15 && (
                    <p className="text-xs text-gray-500 mt-2">Showing top 15 companies</p>
                  )}
                </div>
              </FilterSection> */}

              {/* Job Type Filter */}
              {/* <FilterSection title="Job Type">
                <div className="space-y-2 mt-2">
                  {availableJobTypes.map((type) => (
                    <div key={type} className="flex items-center">
                      <input
                        type="checkbox"
                        id={`type-${type}`}
                        checked={selectedJobTypes.includes(type)}
                        onChange={() => toggleJobType(type)}
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 rounded"
                      />
                      <label htmlFor={`type-${type}`} className="ml-2 text-sm text-gray-700">
                        {type}
                      </label>
                    </div>
                  ))}
                </div>
              </FilterSection> */}

              {/* Location Filter */}
              <FilterSection title="Location">
                <div className="space-y-2 mt-2 max-h-48 overflow-y-auto">
                  {availableLocations.map((location) => (
                    <div key={location} className="flex items-center">
                      <input
                        type="checkbox"
                        id={`location-${location}`}
                        checked={selectedLocations.includes(location)}
                        onChange={() => toggleLocation(location)}
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 rounded"
                      />
                      <label htmlFor={`location-${location}`} className="ml-2 text-sm text-gray-700">
                        {location}
                      </label>
                    </div>
                  ))}
                </div>
              </FilterSection>

              {/* Salary Range Filter */}
              <FilterSection title="Salary Range">
                <div className="space-y-2 mt-2">
                  {availableSalaryRanges.map((range) => (
                    <div key={range} className="flex items-center">
                      <input
                        type="checkbox"
                        id={`salary-${range}`}
                        checked={selectedSalaryRanges.includes(range)}
                        onChange={() => toggleSalaryRange(range)}
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 rounded"
                      />
                      <label htmlFor={`salary-${range}`} className="ml-2 text-sm text-gray-700">
                        {range}
                      </label>
                    </div>
                  ))}
                </div>
              </FilterSection>

              {/* Remote Only Toggle */}
              {/* <FilterSection title="Remote Only">
                <div className="flex items-center px-2">
                  <input
                    type="checkbox"
                    id="desktop-remote-only"
                    checked={remoteOnly}
                    onChange={(e) => setRemoteOnly(e.target.checked)}
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 rounded"
                  />
                  <label htmlFor="desktop-remote-only" className="ml-2 text-sm text-gray-700">
                    Remote jobs only
                  </label>
                </div>
              </FilterSection> */}

              {/* Minimum Match Percentage */}
              {/* <FilterSection title="Minimum Match Percentage">
                <div className="mt-2 px-2">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={minMatch}
                    onChange={(e) => setMinMatch(parseInt(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-full appearance-none cursor-pointer"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>0%</span>
                    <span>50%</span>
                    <span>100%</span>
                  </div>
                </div>
              </FilterSection> */}

              {/* Remote Only Toggle */}
              {/* <FilterSection title="Remote Only">
                <div className="flex items-center px-2">
                  <input
                    type="checkbox"
                    id="desktop-remote-only"
                    checked={remoteOnly}
                    onChange={(e) => setRemoteOnly(e.target.checked)}
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 rounded"
                  />
                  <label htmlFor="desktop-remote-only" className="ml-2 text-sm text-gray-700">
                    Remote jobs only
                  </label>
                </div>
              </FilterSection> */}
            </div>
          </div>

          {/* Mobile Filters Modal */}
          {filtersOpen && (
            <div className="fixed inset-0 z-50 overflow-hidden lg:hidden">
              <div className="absolute inset-0 bg-gray-500 bg-opacity-75 transition-opacity" onClick={() => setFiltersOpen(false)}></div>

              <div className="fixed inset-y-0 right-0 max-w-full flex">
                <div className="relative w-screen max-w-md">
                  <div className="h-full flex flex-col bg-white shadow-xl overflow-y-auto">
                    <div className="flex justify-between items-center px-4 py-5 border-b border-gray-200">
                      <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
                      <button
                        onClick={() => setFiltersOpen(false)}
                        className="p-2 rounded-md text-gray-500 hover:text-gray-700 focus:outline-none"
                      >
                        <X className="h-6 w-6" />
                      </button>
                    </div>

                    <div className="flex-1 px-4 py-6 space-y-6">
                      {/* Remote Only Toggle */}
                      {/* <div>
                        <div className="flex items-center">
                          <input
                            type="checkbox"
                            id="mobile-remote-only"
                            checked={remoteOnly}
                            onChange={(e) => setRemoteOnly(e.target.checked)}
                            className="h-4 w-4 text-primary-600 focus:ring-primary-500 rounded"
                          />
                          <label htmlFor="mobile-remote-only" className="ml-2 text-sm text-gray-700">
                            Remote jobs only
                          </label>
                        </div>
                      </div> */}

                      {/* Company Filter */}
                      {/* <FilterSection title="Companies">
                        <div className="space-y-2 mt-2 max-h-64 overflow-auto">
                          {availableCompanies.slice(0, 15).map((company) => (
                            <div key={company} className="flex items-center">
                              <input
                                type="checkbox"
                                id={`m-company-${company}`}
                                checked={selectedCompanies.includes(company)}
                                onChange={() => toggleCompany(company)}
                                className="h-4 w-4 text-primary-600 focus:ring-primary-500 rounded"
                              />
                              <label htmlFor={`m-company-${company}`} className="ml-2 text-sm text-gray-700">
                                {company}
                              </label>
                            </div>
                          ))}
                        </div>
                      </FilterSection> */}

                      {/* Job Type Filter */}
                      {/* <FilterSection title="Job Type">
                        <div className="space-y-2 mt-2 max-h-64 overflow-auto">
                          {availableJobTypes.map((type) => (
                            <div key={type} className="flex items-center">
                              <input
                                type="checkbox"
                                id={`m-type-${type}`}
                                checked={selectedJobTypes.includes(type)}
                                onChange={() => toggleJobType(type)}
                                className="h-4 w-4 text-primary-600 focus:ring-primary-500 rounded"
                              />
                              <label htmlFor={`m-type-${type}`} className="ml-2 text-sm text-gray-700">
                                {type}
                              </label>
                            </div>
                          ))}
                        </div>
                      </FilterSection> */}

                      {/* Location Filter */}
                      <FilterSection title="Location">
                        <div className="space-y-2 mt-2 max-h-64 overflow-auto">
                          {availableLocations.map((location) => (
                            <div key={location} className="flex items-center">
                              <input
                                type="checkbox"
                                id={`m-location-${location}`}
                                checked={selectedLocations.includes(location)}
                                onChange={() => toggleLocation(location)}
                                className="h-4 w-4 text-primary-600 focus:ring-primary-500 rounded"
                              />
                              <label htmlFor={`m-location-${location}`} className="ml-2 text-sm text-gray-700">
                                {location}
                              </label>
                            </div>
                          ))}
                        </div>
                      </FilterSection>

                      {/* Salary Range Filter */}
                      <FilterSection title="Salary Range">
                        <div className="space-y-2 mt-2 max-h-64 overflow-auto">
                          {availableSalaryRanges.map((range) => (
                            <div key={range} className="flex items-center">
                              <input
                                type="checkbox"
                                id={`m-salary-${range}`}
                                checked={selectedSalaryRanges.includes(range)}
                                onChange={() => toggleSalaryRange(range)}
                                className="h-4 w-4 text-primary-600 focus:ring-primary-500 rounded"
                              />
                              <label htmlFor={`m-salary-${range}`} className="ml-2 text-sm text-gray-700">
                                {range}
                              </label>
                            </div>
                          ))}
                        </div>
                      </FilterSection>

                      <div className="pt-4 border-t border-gray-200 flex justify-end">
                        <button
                          onClick={() => {
                            clearAllFilters();
                            setFiltersOpen(false);
                          }}
                          className="inline-flex justify-center rounded-md border border-transparent bg-primary-600 px-6 py-2 text-sm font-semibold text-white shadow-sm hover:bg-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-600 focus:ring-offset-2"
                        >
                          Clear All
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Jobs / Results Panel */}
          <div className="lg:col-span-3 w-full">
            {/* Active Filters Tags */}
            {(selectedLocations.length > 0 ||
              selectedSalaryRanges.length > 0) && (
              <div className="bg-white p-4 rounded-lg shadow-sm mb-6">
                <div className="flex flex-wrap gap-2 items-center">
                  {selectedLocations.map((location) => (
                    <FilterTag key={location} label={location} onRemove={() => toggleLocation(location)} />
                  ))}
                  {selectedSalaryRanges.map((range) => (
                    <FilterTag key={range} label={range} onRemove={() => toggleSalaryRange(range)} />
                  ))}

                  <button
                    onClick={clearAllFilters}
                    className="text-xs text-primary-600 hover:text-primary-800 font-medium bg-primary-50 px-2.5 py-1 rounded-full ml-auto"
                  >
                    Clear All
                  </button>
                </div>
              </div>
            )}

            {/* Pagination - Top */}
            {!isLoading && !error && totalJobs > 0 && (
              <PaginationComponent
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
                totalJobs={totalJobs}
                jobsPerPage={jobsPerPage}
              />
            )}

            {/* Results Count and Sorting */}
            <div className="flex justify-between items-center mb-4 mt-4">
              <div className="text-sm text-gray-600">
                {isLoading ? (
                  <span>Loading jobs...</span>
                ) : error ? (
                  <span className="text-red-500">Error: {error}</span>
                ) : (
                  <span>
                    Showing <span className="font-medium">{totalJobs}</span> job
                    {totalJobs !== 1 ? 's' : ''} total
                  </span>
                )}
              </div>

              <div className="flex items-center">
                <span className="text-sm text-gray-600 mr-2">Sort by:</span>
                <select 
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="py-1 pl-3 pr-8 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                >
                  <option value="relevance">Best Match</option>
                  <option value="salary-high">Salary (High to Low)</option>
                  <option value="salary-low">Salary (Low to High)</option>
                  <option value="company">Company Name (A-Z)</option>
                  <option value="title">Job Title (A-Z)</option>
                </select>
              </div>
            </div>

            {/* Loading Spinner */}
            {isLoading && (
              <div className="flex justify-center items-center py-20">
                <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-primary-500"></div>
              </div>
            )}

            {/* Error Box */}
            {error && <ErrorMessageBox message={error} />}

            {/* No Jobs Found */}
            {!isLoading && !error && totalJobs === 0 && (
              <div className="text-center p-8 bg-white rounded-xl shadow-sm">
                <h3 className="text-xl font-semibold">No jobs found</h3>
                <p className="mt-2 text-gray-500">Try adjusting your search query or filters.</p>
              </div>
            )}

            {/* Job Cards */}
            {!isLoading &&
              !error &&
              currentJobs.length > 0 &&
              currentJobs.map((job, index) => {
                console.log('Rendering job:', job);

                const jobData = job._source || job;
                const jobId = job._id || jobData.job_id || `${jobData.job_title}-${index}`;

                const jobTitle = jobData.job_title || 'Untitled';
                const jobCompanyName = jobData.company_name || 'Unknown Company';
                const jobDescription = jobData.description || 'No description provided.';
                const jobLocation = jobData.job_location || jobData.job_city || 'N/A';
                const jobSalary = jobData.salary ? `$${jobData.salary}` : 'Not disclosed';
                const jobApplyLink = jobData.job_apply_link || '#';
                const jobType = jobData.type || 'Full-time';
                const isRemote = jobLocation?.toLowerCase().includes('remote');
                const isUrgent = Math.random() > 0.8;
                const postedDate = '1 day ago';
                const companySize = '50-200 employees';

                return (
                  <div
                    key={jobId}
                    onClick={() => console.log(`Job card clicked: ${jobId}`)}
                    className="block cursor-pointer mb-4"
                  >
                    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 p-6 border border-gray-100">
                      <div className="flex flex-col gap-4">
                        {/* Header */}
                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start">
                          <div className="flex-1">
                            <div className="flex items-start justify-between">
                              <div>
                                <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                                  {jobTitle}
                                  {isUrgent && (
                                    <span className="ml-2 text-xs font-medium text-red-700 bg-red-50 py-0.5 px-2 rounded-full">
                                      Urgent
                                    </span>
                                  )}
                                  {isRemote && (
                                    <span className="ml-2 text-xs font-medium text-blue-700 bg-blue-50 py-0.5 px-2 rounded-full">
                                      Remote
                                    </span>
                                  )}
                                </h3>
                                <div className="mt-1 flex items-center text-sm text-gray-600">
                                  <Building2 className="h-4 w-4 mr-1 text-gray-400" />
                                  {jobCompanyName}
                                  <span className="mx-2">•</span>
                                  <Users className="h-4 w-4 mr-1 text-gray-400" />
                                  {companySize}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Job Details */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          <div>
                            <p className="text-xs text-gray-500">Location</p>
                            <div className="flex items-center text-sm text-gray-700">
                              <MapPin className="h-4 w-4 mr-1 text-gray-400" />
                              {jobLocation}
                            </div>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Job Type</p>
                            <div className="flex items-center text-sm text-gray-700">
                              <Briefcase className="h-4 w-4 mr-1 text-gray-400" />
                              {jobType}
                            </div>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Salary</p>
                            <div className="flex items-center text-sm text-gray-700">
                              <DollarSign className="h-4 w-4 mr-1 text-gray-400" />
                              {jobSalary}
                            </div>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Posted</p>
                            <div className="flex items-center text-sm text-gray-700">
                              <Clock className="h-4 w-4 mr-1 text-gray-400" />
                              {postedDate}
                            </div>
                          </div>
                        </div>

                        {/* Description */}
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Description</p>
                          <p className="text-sm text-gray-700 line-clamp-3">{jobDescription}</p>
                        </div>

                        {/* Apply Button */}
                        {jobApplyLink !== '#' && (
                          <div className="mt-2">
                            <a
                              href={jobApplyLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-block mt-2 text-sm text-white bg-primary-600 hover:bg-primary-700 font-medium px-4 py-2 rounded-lg"
                            >
                              Apply Now
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}

            {/* Pagination - Bottom */}
            {!isLoading && !error && totalJobs > 0 && (
              <div className="mt-8">
                <PaginationComponent
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                  totalJobs={totalJobs}
                  jobsPerPage={jobsPerPage}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchPage;
