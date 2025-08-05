import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Clock,
  ChevronRight,
  Loader2 // Spinner icon from lucide-react
} from 'lucide-react';

interface DashboardProps {
  userEmail: string | null;
}

const Dashboard = ({ userEmail }: DashboardProps) => {
  const [matchedJobs, setMatchedJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchMatchedJobs = async () => {
      if (!userEmail) return;
      setLoading(true);

      try {
        const response = await fetch('https://q3459il2ui.execute-api.us-east-1.amazonaws.com/comparing_embeddings', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ email: userEmail })
        });

        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(`Failed to fetch: ${response.status} - ${errorText}`);
        }

        const data = await response.json();
        console.log("Matched jobs response:", data);

        const matches = data.matches || [];

        if (matches.length > 0) {
          setMatchedJobs(matches);
          setLoading(false); //Stop loading only if matches found
        } else {
          setTimeout(fetchMatchedJobs, 5000); // Retry after 5 seconds
        }

      } catch (error) {
        console.error("Error fetching matched jobs:", error);
        // Retry on failure
        setTimeout(fetchMatchedJobs, 5000);
      }
    };

  fetchMatchedJobs();
}, [userEmail]);


  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 py-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 font-heading">My Dashboard</h1>
          </div>
        </div>

        {/* Recent Job Matches */}
        <div className="bg-white rounded-xl shadow-sm p-5">
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-lg font-semibold text-gray-900">Recent Job Matches</h2>
            <Link to="/search" className="text-sm text-primary-600 hover:text-primary-700 flex items-center">
              View All Jobs
              <ChevronRight className="ml-1 h-3 w-3" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Position</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Company</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Match</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Posted</th>
                  <th className="px-4 py-2 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {loading ? (
                  <tr>
                    <td colSpan={6} className="text-center py-8">
                      <div className="flex justify-center items-center text-gray-500">
                        <Loader2 className="h-5 w-5 animate-spin mr-2" />
                        Fetching matched jobs...
                      </div>
                    </td>
                  </tr>
                ) : (
                  matchedJobs.map((job, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-4 py-3 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{job.title}</div>
                        <div className="text-sm text-gray-500">Full-time</div>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{job.company_name}</div>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <div className="flex items-center text-sm text-gray-500">
                          <MapPin className="h-3 w-3 mr-1" />
                          {job.location}
                        </div>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <div className="flex items-center">
                          <div
                            className={`inline-flex text-xs font-medium rounded-full px-2 py-0.5 ${
                              parseInt(job.match_score) >= 90
                                ? 'bg-green-100 text-green-800'
                                : parseInt(job.match_score) >= 80
                                ? 'bg-blue-100 text-blue-800'
                                : 'bg-yellow-100 text-yellow-800'
                            }`}
                          >
                            {job.match_score}
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <div className="flex items-center text-sm text-gray-500">
                          <Clock className="h-3 w-3 mr-1" />
                          Recently
                        </div>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap text-right text-sm">
                        <a
                          href={job.apply_link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary-600 hover:text-primary-900 mr-3"
                        >
                          View
                        </a>
                        <a
                          href={job.apply_link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary-600 hover:text-primary-900"
                        >
                          Apply
                        </a>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
