import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import apiService from '../../services/api';
import { Team, TeamMember } from '../../types';
import { 
  UserGroupIcon, 
  AcademicCapIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon
} from '@heroicons/react/24/outline';

const Teams: React.FC = () => {
  const { user } = useAuth();
  const [teams, setTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTeams = async () => {
      try {
        const response = await apiService.getTeams();
        if (response.data) {
          setTeams(response.data);
        }
      } catch (error) {
        console.error('Error fetching teams:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTeams();
  }, []);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <CheckCircleIcon className="h-5 w-5 text-green-500" />;
      case 'completed':
        return <AcademicCapIcon className="h-5 w-5 text-blue-500" />;
      case 'inactive':
        return <XCircleIcon className="h-5 w-5 text-red-500" />;
      default:
        return <ClockIcon className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'completed':
        return 'bg-blue-100 text-blue-800';
      case 'inactive':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active':
        return 'Active';
      case 'completed':
        return 'Completed';
      case 'inactive':
        return 'Inactive';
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
        <h1 className="text-2xl font-bold text-gray-900">My Teams</h1>
        <p className="mt-2 text-gray-600">
          View your team assignments and project progress.
        </p>
      </div>

      {/* Teams List */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">
            Team Assignments ({teams.length})
          </h3>
        </div>
        
        {teams.length === 0 ? (
          <div className="p-6 text-center">
            <UserGroupIcon className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No team assignments</h3>
            <p className="mt-1 text-sm text-gray-500">
              You haven't been assigned to any teams yet. Faculty will create teams and add you as members.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {teams.map((team) => (
              <div key={team.id} className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h4 className="text-lg font-medium text-gray-900">
                        {team.name}
                      </h4>
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(team.status)}
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(team.status)}`}>
                          {getStatusText(team.status)}
                        </span>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      <div className="text-sm text-gray-500">
                        <span className="font-medium">Team Size:</span> {team.current_members}/{team.max_members} members
                      </div>
                      <div className="text-sm text-gray-500">
                        <span className="font-medium">Problem ID:</span> {team.problem_id}
                      </div>
                      <div className="text-sm text-gray-500">
                        <span className="font-medium">Faculty ID:</span> {team.faculty_id}
                      </div>
                    </div>

                    {/* Team Members (placeholder) */}
                    <div className="mt-4">
                      <h5 className="text-sm font-medium text-gray-900 mb-2">Team Members:</h5>
                      <div className="text-sm text-gray-500">
                        Team member details will be displayed here when available.
                      </div>
                    </div>

                    <div className="mt-4 text-xs text-gray-500">
                      Created on {team.created_at && new Date(team.created_at).toLocaleDateString()}
                    </div>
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

export default Teams; 