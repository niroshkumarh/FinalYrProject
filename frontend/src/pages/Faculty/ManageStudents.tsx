import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const ManageStudents: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  // Mock data for students
  const students = [
    {
      id: 1,
      name: 'John Smith',
      email: 'john.smith@student.edu',
      department: 'Computer Science',
      team: 'Team Alpha',
      project: 'AI-Powered Student Management System',
      status: 'active',
      progress: 75
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      email: 'sarah.johnson@student.edu',
      department: 'Information Technology',
      team: 'Team Beta',
      project: 'Smart Campus Navigation App',
      status: 'active',
      progress: 60
    },
    {
      id: 3,
      name: 'Michael Brown',
      email: 'michael.brown@student.edu',
      department: 'Software Engineering',
      team: 'Team Gamma',
      project: 'E-Learning Platform Enhancement',
      status: 'inactive',
      progress: 90
    },
    {
      id: 4,
      name: 'Emily Davis',
      email: 'emily.davis@student.edu',
      department: 'Computer Science',
      team: 'Team Delta',
      project: 'IoT Smart Home System',
      status: 'active',
      progress: 45
    }
  ];

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.team.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || student.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <span className="badge bg-success">Active</span>;
      case 'inactive':
        return <span className="badge bg-secondary">Inactive</span>;
      default:
        return <span className="badge bg-warning text-dark">Pending</span>;
    }
  };

  const getProgressColor = (progress: number) => {
    if (progress >= 80) return 'success';
    if (progress >= 60) return 'info';
    if (progress >= 40) return 'warning';
    return 'danger';
  };

  return (
    <div className="container py-4">
      {/* Header */}
      <div className="mb-4">
        <h2 className="fw-bold mb-1">Manage Students</h2>
        <p className="text-muted mb-0">View and manage student teams and their project progress.</p>
      </div>

      {/* Stats */}
      <div className="row g-4 mb-4">
        <div className="col-md-3">
          <div className="card shadow-sm border-0 rounded-4 text-center h-100 bg-primary text-white">
            <div className="card-body py-4">
              <div className="mb-2">
                <span className="fs-2 text-white"><i className="bi bi-people"></i></span>
              </div>
              <h3 className="fw-bold mb-0 text-white">{students.length}</h3>
              <div className="text-white-50 small">Total Students</div>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card shadow-sm border-0 rounded-4 text-center h-100 bg-success text-white">
            <div className="card-body py-4">
              <div className="mb-2">
                <span className="fs-2 text-white"><i className="bi bi-check-circle"></i></span>
              </div>
              <h3 className="fw-bold mb-0 text-white">{students.filter(s => s.status === 'active').length}</h3>
              <div className="text-white-50 small">Active Students</div>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card shadow-sm border-0 rounded-4 text-center h-100 bg-info text-white">
            <div className="card-body py-4">
              <div className="mb-2">
                <span className="fs-2 text-white"><i className="bi bi-diagram-3"></i></span>
              </div>
              <h3 className="fw-bold mb-0 text-white">{new Set(students.map(s => s.team)).size}</h3>
              <div className="text-white-50 small">Active Teams</div>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card shadow-sm border-0 rounded-4 text-center h-100 bg-warning text-white">
            <div className="card-body py-4">
              <div className="mb-2">
                <span className="fs-2 text-white"><i className="bi bi-graph-up"></i></span>
              </div>
              <h3 className="fw-bold mb-0 text-white">{Math.round(students.reduce((acc, s) => acc + s.progress, 0) / students.length)}%</h3>
              <div className="text-white-50 small">Avg Progress</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="card shadow-sm border-0 rounded-4 mb-4">
        <div className="card-body">
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label fw-semibold">Search Students</label>
              <input
                type="text"
                className="form-control"
                placeholder="Search by name, email, or team..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="col-md-3">
              <label className="form-label fw-semibold">Status Filter</label>
              <select
                className="form-select"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
            <div className="col-md-3 d-flex align-items-end">
              <button className="btn btn-primary w-100">
                <i className="bi bi-funnel me-2"></i>Apply Filters
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Students Table */}
      <div className="card shadow-sm border-0 rounded-4">
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="fw-semibold mb-0">Student Teams</h5>
            <button className="btn btn-outline-primary btn-sm rounded-3">
              <i className="bi bi-download me-2"></i>Export Data
            </button>
          </div>
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th>Student</th>
                  <th>Department</th>
                  <th>Team</th>
                  <th>Project</th>
                  <th>Status</th>
                  <th>Progress</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map(student => (
                  <tr key={student.id}>
                    <td>
                      <div className="d-flex align-items-center">
                        <div className="avatar-sm bg-primary rounded-circle d-flex align-items-center justify-content-center me-3">
                          <span className="text-white fw-semibold">
                            {student.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <div>
                          <div className="fw-semibold">{student.name}</div>
                          <div className="text-muted small">{student.email}</div>
                        </div>
                      </div>
                    </td>
                    <td>{student.department}</td>
                    <td>
                      <span className="badge bg-info text-dark">{student.team}</span>
                    </td>
                    <td>
                      <div className="text-truncate" style={{ maxWidth: '200px' }}>
                        {student.project}
                      </div>
                    </td>
                    <td>{getStatusBadge(student.status)}</td>
                    <td>
                      <div className="d-flex align-items-center">
                        <div className="progress flex-grow-1 me-2" style={{ height: '8px' }}>
                          <div
                            className={`progress-bar bg-${getProgressColor(student.progress)}`}
                            style={{ width: `${student.progress}%` }}
                          ></div>
                        </div>
                        <span className="small fw-semibold">{student.progress}%</span>
                      </div>
                    </td>
                    <td>
                      <div className="btn-group" role="group">
                        <button className="btn btn-sm btn-outline-primary">
                          <i className="bi bi-eye"></i>
                        </button>
                        <button className="btn btn-sm btn-outline-secondary">
                          <i className="bi bi-chat"></i>
                        </button>
                        <button className="btn btn-sm btn-outline-info">
                          <i className="bi bi-graph-up"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageStudents; 