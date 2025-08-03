import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import apiService from '../../services/api';
import { ProblemStatement, StudentIdea, Team } from '../../types';

const StudentDashboard: React.FC = () => {
  const { user } = useAuth();
  const [likedProblems, setLikedProblems] = useState<ProblemStatement[]>([]);
  const [myIdeas, setMyIdeas] = useState<StudentIdea[]>([]);
  const [myTeams, setMyTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // Fetch liked problems, ideas, and teams
        // This would need backend endpoints to be implemented
        setLoading(false);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const stats = [
    {
      name: 'Liked Problems',
      value: likedProblems.length,
      icon: 'bi-heart-fill',
      color: 'text-danger',
      bgColor: 'bg-danger',
      href: '/problems'
    },
    {
      name: 'My Ideas',
      value: myIdeas.length,
      icon: 'bi-file-earmark-text',
      color: 'text-primary',
      bgColor: 'bg-primary',
      href: '/ideas'
    },
    {
      name: 'My Teams',
      value: myTeams.length,
      icon: 'bi-people-fill',
      color: 'text-success',
      bgColor: 'bg-success',
      href: '/teams'
    },
    {
      name: 'Active Submissions',
      value: 0, // Would be calculated from submissions
      icon: 'bi-mortarboard-fill',
      color: 'text-info',
      bgColor: 'bg-info',
      href: '/submissions'
    }
  ];

  const quickActions = [
    {
      name: 'Browse Problems',
      description: 'Find and like problem statements',
      href: '/problems',
      icon: 'bi-eye-fill',
      color: 'text-primary',
      bgColor: 'bg-primary'
    },
    {
      name: 'Submit New Idea',
      description: 'Propose your own project idea',
      href: '/ideas/create',
      icon: 'bi-plus-circle-fill',
      color: 'text-success',
      bgColor: 'bg-success'
    },
    {
      name: 'View Teams',
      description: 'Check your team assignments',
      href: '/teams',
      icon: 'bi-people-fill',
      color: 'text-info',
      bgColor: 'bg-info'
    },
    {
      name: 'Recent Activity',
      description: 'See your latest updates',
      href: '/activity',
      icon: 'bi-clock-fill',
      color: 'text-warning',
      bgColor: 'bg-warning'
    }
  ];

  if (loading) {
    return (
      <div className="container py-4">
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3 text-muted">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-4">
      {/* Header */}
      <div className="mb-4">
        <h2 className="fw-bold mb-1">Welcome back, {user?.name || 'Student'}!</h2>
        <p className="text-muted mb-0">Track your project progress, manage teams, and explore problem statements.</p>
      </div>

      {/* Stats */}
      <div className="row g-4 mb-4">
        {stats.map((stat, index) => (
          <div key={index} className="col-6 col-md-3">
            <div className={`card shadow-sm border-0 rounded-4 text-center h-100 ${stat.bgColor} text-white`}>
              <div className="card-body py-4">
                <div className="mb-2">
                  <i className={`bi ${stat.icon} fs-2 text-white`}></i>
                </div>
                <h3 className="fw-bold mb-0 text-white">{stat.value}</h3>
                <div className="text-white-50 small">{stat.name}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions & Recent Activity */}
      <div className="row g-4 mb-4">
        <div className="col-md-6">
          <div className="card shadow-sm border-0 rounded-4 h-100">
            <div className="card-body">
              <h5 className="fw-semibold mb-3">Quick Actions</h5>
              <div className="d-grid gap-2">
                {quickActions.map((action, index) => (
                  <Link 
                    key={index}
                    to={action.href} 
                    className={`btn ${action.bgColor} text-white btn-lg rounded-3`}
                  >
                    <i className={`bi ${action.icon} me-2`}></i>
                    {action.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card shadow-sm border-0 rounded-4 h-100 bg-light">
            <div className="card-body">
              <h5 className="fw-semibold mb-3">Recent Activity</h5>
              <ul className="list-group list-group-flush">
                <li className="list-group-item px-0 d-flex justify-content-between align-items-start border-0">
                  <div>
                    <span className="badge bg-success me-2"><i className="bi bi-check-circle"></i></span>
                    <span className="fw-semibold">Idea submitted successfully</span>
                    <div className="text-muted small">Your AI project idea was submitted</div>
                  </div>
                  <span className="text-muted small">2 hours ago</span>
                </li>
                <li className="list-group-item px-0 d-flex justify-content-between align-items-start border-0">
                  <div>
                    <span className="badge bg-info me-2"><i className="bi bi-people"></i></span>
                    <span className="fw-semibold">Team assignment</span>
                    <div className="text-muted small">You were assigned to Team Alpha</div>
                  </div>
                  <span className="text-muted small">1 day ago</span>
                </li>
                <li className="list-group-item px-0 d-flex justify-content-between align-items-start border-0">
                  <div>
                    <span className="badge bg-warning me-2"><i className="bi bi-clock"></i></span>
                    <span className="fw-semibold">Deadline reminder</span>
                    <div className="text-muted small">Phase 1 submission due in 3 days</div>
                  </div>
                  <span className="text-muted small">3 days ago</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Liked Problems */}
      <div className="card shadow-sm border-0 rounded-4 mb-4">
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="fw-semibold mb-0">Your Liked Problems</h5>
            <Link to="/problems" className="btn btn-outline-primary btn-sm rounded-3">View All</Link>
          </div>
          {likedProblems.length === 0 ? (
            <div className="text-center py-4">
              <i className="bi bi-heart text-muted fs-1"></i>
              <p className="text-muted mt-2">No liked problems yet</p>
              <Link to="/problems" className="btn btn-primary">Browse Problems</Link>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Department</th>
                    <th>Liked Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {likedProblems.map((problem) => (
                    <tr key={problem.id}>
                      <td>{problem.title}</td>
                      <td>{problem.department}</td>
                      <td>{new Date(problem.created_at).toLocaleDateString()}</td>
                      <td>
                        <Link to={`/problems/${problem.id}`} className="btn btn-sm btn-outline-primary me-2">
                          View
                        </Link>
                        <button className="btn btn-sm btn-outline-danger">
                          <i className="bi bi-heart-fill"></i>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* My Teams */}
      <div className="card shadow-sm border-0 rounded-4">
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="fw-semibold mb-0">My Teams</h5>
            <Link to="/teams" className="btn btn-outline-primary btn-sm rounded-3">View All</Link>
          </div>
          {myTeams.length === 0 ? (
            <div className="text-center py-4">
              <i className="bi bi-people text-muted fs-1"></i>
              <p className="text-muted mt-2">No team assignments yet</p>
              <Link to="/teams" className="btn btn-primary">View Teams</Link>
            </div>
          ) : (
            <div className="row g-3">
              {myTeams.map((team) => (
                <div key={team.id} className="col-md-6 col-lg-4">
                  <div className="card border-0 shadow-sm h-100">
                    <div className="card-body">
                      <h6 className="fw-semibold">{team.name}</h6>
                      <p className="text-muted small mb-2">{team.project_title}</p>
                      <div className="d-flex justify-content-between align-items-center">
                        <span className="badge bg-primary">{team.members.length} members</span>
                        <span className={`badge ${team.status === 'active' ? 'bg-success' : 'bg-warning'}`}>
                          {team.status}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard; 