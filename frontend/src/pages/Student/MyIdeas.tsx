import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import apiService from '../../services/api';
import { StudentIdea } from '../../types';
import { 
  PlusIcon, 
  ClockIcon, 
  CheckCircleIcon, 
  XCircleIcon,
  EyeIcon,
  PencilIcon
} from '@heroicons/react/24/outline';

const MyIdeas: React.FC = () => {
  const { user } = useAuth();
  const [ideas, setIdeas] = useState<StudentIdea[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchIdeas = async () => {
      try {
        const response = await apiService.getStudentIdeas();
        if (response.data) {
          setIdeas(response.data);
        }
      } catch (error) {
        console.error('Error fetching ideas:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchIdeas();
  }, []);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending_review':
        return <ClockIcon className="h-5 w-5 text-yellow-500" />;
      case 'approved':
        return <CheckCircleIcon className="h-5 w-5 text-green-500" />;
      case 'rejected':
        return <XCircleIcon className="h-5 w-5 text-red-500" />;
      default:
        return <ClockIcon className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending_review':
        return 'bg-yellow-100 text-yellow-800';
      case 'approved':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending_review':
        return 'Pending Review';
      case 'approved':
        return 'Approved';
      case 'rejected':
        return 'Rejected';
      default:
        return 'Unknown';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">My Project Ideas</h1>
            <p className="mt-2 text-gray-600">
              View and manage your submitted project ideas.
            </p>
          </div>
          <Link
            to="/ideas/create"
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <PlusIcon className="h-5 w-5 mr-2" />
            Submit New Idea
          </Link>
        </div>
      </div>

      {/* Ideas List */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">
            Submitted Ideas ({ideas.length})
          </h3>
        </div>
        
        {ideas.length === 0 ? (
          <div className="p-6 text-center">
            <EyeIcon className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No ideas submitted</h3>
            <p className="mt-1 text-sm text-gray-500">
              You haven't submitted any project ideas yet.
            </p>
            <div className="mt-6">
              <Link
                to="/ideas/create"
                className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                <PlusIcon className="h-5 w-5 mr-2" />
                Submit Your First Idea
              </Link>
            </div>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {ideas.map((idea) => (
              <div key={idea.id} className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h4 className="text-lg font-medium text-gray-900">
                        {idea.title}
                      </h4>
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(idea.status)}
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(idea.status)}`}>
                          {getStatusText(idea.status)}
                        </span>
                      </div>
                    </div>
                    
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                      {idea.abstract || idea.description || 'No description available.'}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-3">
                      {idea.domain_tags?.slice(0, 3).map((tag, index) => (
                        <span
                          key={index}
                          className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                        >
                          {tag}
                        </span>
                      ))}
                      {idea.tech_tags?.slice(0, 3).map((tag, index) => (
                        <span
                          key={index}
                          className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800"
                        >
                          {tag}
                        </span>
                      ))}
                      {(idea.domain_tags?.length || 0) + (idea.tech_tags?.length || 0) > 6 && (
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
                          +{((idea.domain_tags?.length || 0) + (idea.tech_tags?.length || 0)) - 6} more
                        </span>
                      )}
                    </div>

                    {/* Review Comments */}
                    {idea.review_comments && Object.keys(idea.review_comments).length > 0 && (
                      <div className="mt-3 p-3 bg-gray-50 rounded-md">
                        <h5 className="text-sm font-medium text-gray-900 mb-2">Review Comments:</h5>
                        <div className="text-sm text-gray-600">
                          {Object.entries(idea.review_comments).map(([reviewerId, comment]: [string, any]) => (
                            <div key={reviewerId} className="mb-2">
                              <span className="font-medium">Reviewer {reviewerId}:</span> {comment.comment}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Final Decision */}
                    {idea.final_decision && (
                      <div className="mt-3 p-3 bg-blue-50 rounded-md">
                        <h5 className="text-sm font-medium text-blue-900 mb-1">Final Decision:</h5>
                        <p className="text-sm text-blue-800">
                          {idea.final_decision} - {idea.final_decision_at && new Date(idea.final_decision_at).toLocaleDateString()}
                        </p>
                        {idea.rejection_reason && (
                          <p className="text-sm text-blue-700 mt-1">
                            Reason: {idea.rejection_reason}
                          </p>
                        )}
                      </div>
                    )}

                    <div className="mt-3 text-xs text-gray-500">
                      Submitted on {new Date(idea.created_at).toLocaleDateString()}
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 ml-4">
                    <Link
                      to={`/ideas/${idea.id}`}
                      className="p-2 text-gray-400 hover:text-gray-600"
                    >
                      <EyeIcon className="h-5 w-5" />
                    </Link>
                    {idea.status === 'pending_review' && (
                      <Link
                        to={`/ideas/${idea.id}/edit`}
                        className="p-2 text-gray-400 hover:text-gray-600"
                      >
                        <PencilIcon className="h-5 w-5" />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyIdeas; 