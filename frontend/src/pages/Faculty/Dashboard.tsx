import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const FacultyDashboard: React.FC = () => {
  const navigate = useNavigate();

  const handleViewProblem = (problemId: number) => {
    // Navigate to problem details page
    navigate(`/faculty/problems/${problemId}`);
  };

  const handleEditProblem = (problemId: number) => {
    // Navigate to edit problem page
    navigate(`/faculty/problems/${problemId}/edit`);
  };

  return (
    <div className="container py-4">
      {/* Header */}
      <div className="mb-4">
        <h2 className="fw-bold mb-1">Welcome back, Faculty Member!</h2>
        <p className="text-muted mb-0">Manage your problem statements, review student submissions, and track project progress.</p>
      </div>

      {/* Stats */}
      <div className="row g-4 mb-4">
        <div className="col-6 col-md-3">
          <div className="card shadow-sm border-0 rounded-4 text-center h-100 bg-primary text-white">
            <div className="card-body py-4">
              <div className="mb-2">
                <span className="fs-2 text-white"><i className="bi bi-file-earmark-text"></i></span>
              </div>
              <h3 className="fw-bold mb-0 text-white">12</h3>
              <div className="text-white-50 small">Problem Statements</div>
            </div>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="card shadow-sm border-0 rounded-4 text-center h-100 bg-success text-white">
            <div className="card-body py-4">
              <div className="mb-2">
                <span className="fs-2 text-white"><i className="bi bi-people"></i></span>
              </div>
              <h3 className="fw-bold mb-0 text-white">45</h3>
              <div className="text-white-50 small">Active Students</div>
            </div>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="card shadow-sm border-0 rounded-4 text-center h-100 bg-warning text-white">
            <div className="card-body py-4">
              <div className="mb-2">
                <span className="fs-2 text-white"><i className="bi bi-graph-up"></i></span>
              </div>
              <h3 className="fw-bold mb-0 text-white">8</h3>
              <div className="text-white-50 small">Pending Reviews</div>
            </div>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="card shadow-sm border-0 rounded-4 text-center h-100 bg-info text-white">
            <div className="card-body py-4">
              <div className="mb-2">
                <span className="fs-2 text-white"><i className="bi bi-mortarboard"></i></span>
              </div>
              <h3 className="fw-bold mb-0 text-white">15</h3>
              <div className="text-white-50 small">Completed Projects</div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions & Recent Activity */}
      <div className="row g-4 mb-4">
        <div className="col-md-6">
          <div className="card shadow-sm border-0 rounded-4 h-100 bg-primary text-white">
            <div className="card-body">
              <h5 className="fw-semibold mb-3 text-white">Quick Actions</h5>
              <div className="d-grid gap-2">
                <Link to="/faculty/problems/create" className="btn btn-light btn-lg rounded-3">
                  <i className="bi bi-file-earmark-plus me-2"></i> Create Problem Statement
                </Link>
                <Link to="/faculty/students" className="btn btn-outline-light btn-lg rounded-3">
                  <i className="bi bi-people me-2"></i> Manage Students
                </Link>
                <Link to="/faculty/submissions" className="btn btn-outline-light btn-lg rounded-3">
                  <i className="bi bi-clipboard-check me-2"></i> Review Submissions
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card shadow-sm border-0 rounded-4 h-100 bg-success text-white">
            <div className="card-body">
              <h5 className="fw-semibold mb-3 text-white">Recent Activity</h5>
              <ul className="list-group list-group-flush bg-transparent">
                <li className="list-group-item px-0 d-flex justify-content-between align-items-start bg-transparent border-0">
                  <div>
                    <span className="badge bg-light text-dark me-2"><i className="bi bi-upload"></i></span>
                    <span className="fw-semibold text-white">New submission received</span>
                    <div className="text-white-50 small">Team Alpha submitted Phase 1 report</div>
                  </div>
                  <span className="text-white-50 small">2 hours ago</span>
                </li>
                <li className="list-group-item px-0 d-flex justify-content-between align-items-start bg-transparent border-0">
                  <div>
                    <span className="badge bg-light text-dark me-2"><i className="bi bi-people"></i></span>
                    <span className="fw-semibold text-white">Student team formed</span>
                    <div className="text-white-50 small">Team Beta registered for AI project</div>
                  </div>
                  <span className="text-white-50 small">1 day ago</span>
                </li>
                <li className="list-group-item px-0 d-flex justify-content-between align-items-start bg-transparent border-0">
                  <div>
                    <span className="badge bg-light text-dark me-2"><i className="bi bi-clipboard-check"></i></span>
                    <span className="fw-semibold text-white">Review completed</span>
                    <div className="text-white-50 small">Phase 2 review for Team Gamma</div>
                  </div>
                  <span className="text-white-50 small">3 days ago</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Problem Statements Table */}
      <div className="card shadow-sm border-0 rounded-4 mb-4 bg-dark text-white">
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="fw-semibold mb-0 text-white">Your Problem Statements</h5>
            <button className="btn btn-outline-light btn-sm rounded-3">View All</button>
          </div>
          <div className="table-responsive">
            <table className="table table-dark table-hover align-middle mb-0">
              <thead>
                <tr>
                  <th className="text-white">Title</th>
                  <th className="text-white">Department</th>
                  <th className="text-white">Students</th>
                  <th className="text-white">Status</th>
                  <th className="text-white">Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="text-white">AI-Powered Student Management System</td>
                  <td className="text-white">Computer Science</td>
                  <td className="text-white">4</td>
                  <td><span className="badge bg-success">Active</span></td>
                  <td>
                    <button 
                      className="btn btn-sm btn-outline-light me-2"
                      onClick={() => handleViewProblem(1)}
                    >
                      View
                    </button>
                    <button 
                      className="btn btn-sm btn-outline-light"
                      onClick={() => handleEditProblem(1)}
                    >
                      Edit
                    </button>
                  </td>
                </tr>
                <tr>
                  <td className="text-white">Smart Campus Navigation App</td>
                  <td className="text-white">Information Technology</td>
                  <td className="text-white">3</td>
                  <td><span className="badge bg-warning text-dark">In Progress</span></td>
                  <td>
                    <button 
                      className="btn btn-sm btn-outline-light me-2"
                      onClick={() => handleViewProblem(2)}
                    >
                      View
                    </button>
                    <button 
                      className="btn btn-sm btn-outline-light"
                      onClick={() => handleEditProblem(2)}
                    >
                      Edit
                    </button>
                  </td>
                </tr>
                <tr>
                  <td className="text-white">E-Learning Platform Enhancement</td>
                  <td className="text-white">Software Engineering</td>
                  <td className="text-white">5</td>
                  <td><span className="badge bg-info text-dark">Review</span></td>
                  <td>
                    <button 
                      className="btn btn-sm btn-outline-light me-2"
                      onClick={() => handleViewProblem(3)}
                    >
                      View
                    </button>
                    <button 
                      className="btn btn-sm btn-outline-light"
                      onClick={() => handleEditProblem(3)}
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FacultyDashboard; 