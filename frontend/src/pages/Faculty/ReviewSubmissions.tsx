import React, { useState } from 'react';

const ReviewSubmissions: React.FC = () => {
  const [filterPhase, setFilterPhase] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  // Mock data for submissions
  const submissions = [
    {
      id: 1,
      team: 'Team Alpha',
      project: 'AI-Powered Student Management System',
      phase: 'Phase 1 - Requirements',
      submittedBy: 'John Smith',
      submittedAt: '2024-01-15 14:30',
      status: 'pending',
      score: null,
      fileSize: '2.5 MB',
      fileName: 'phase1_requirements.pdf'
    },
    {
      id: 2,
      team: 'Team Beta',
      project: 'Smart Campus Navigation App',
      phase: 'Phase 2 - Design',
      submittedBy: 'Sarah Johnson',
      submittedAt: '2024-01-14 09:15',
      status: 'reviewed',
      score: 85,
      fileSize: '1.8 MB',
      fileName: 'design_document.pdf'
    },
    {
      id: 3,
      team: 'Team Gamma',
      project: 'E-Learning Platform Enhancement',
      phase: 'Phase 1 - Requirements',
      submittedBy: 'Michael Brown',
      submittedAt: '2024-01-13 16:45',
      status: 'late',
      score: 70,
      fileSize: '3.2 MB',
      fileName: 'requirements_analysis.pdf'
    },
    {
      id: 4,
      team: 'Team Delta',
      project: 'IoT Smart Home System',
      phase: 'Phase 3 - Implementation',
      submittedBy: 'Emily Davis',
      submittedAt: '2024-01-12 11:20',
      status: 'pending',
      score: null,
      fileSize: '4.1 MB',
      fileName: 'implementation_report.pdf'
    }
  ];

  const filteredSubmissions = submissions.filter(submission => {
    const matchesPhase = filterPhase === 'all' || submission.phase.includes(filterPhase);
    const matchesStatus = filterStatus === 'all' || submission.status === filterStatus;
    return matchesPhase && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <span className="badge bg-warning text-dark">Pending Review</span>;
      case 'reviewed':
        return <span className="badge bg-success">Reviewed</span>;
      case 'late':
        return <span className="badge bg-danger">Late</span>;
      default:
        return <span className="badge bg-secondary">Unknown</span>;
    }
  };

  const getScoreColor = (score: number | null) => {
    if (score === null) return 'secondary';
    if (score >= 90) return 'success';
    if (score >= 80) return 'info';
    if (score >= 70) return 'warning';
    return 'danger';
  };

  return (
    <div className="container py-4">
      {/* Header */}
      <div className="mb-4">
        <h2 className="fw-bold mb-1">Review Submissions</h2>
        <p className="text-muted mb-0">Review and grade student project submissions across different phases.</p>
      </div>

      {/* Stats */}
      <div className="row g-4 mb-4">
        <div className="col-md-3">
          <div className="card shadow-sm border-0 rounded-4 text-center h-100 bg-primary text-white">
            <div className="card-body py-4">
              <div className="mb-2">
                <span className="fs-2 text-white"><i className="bi bi-file-earmark-text"></i></span>
              </div>
              <h3 className="fw-bold mb-0 text-white">{submissions.length}</h3>
              <div className="text-white-50 small">Total Submissions</div>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card shadow-sm border-0 rounded-4 text-center h-100 bg-warning text-white">
            <div className="card-body py-4">
              <div className="mb-2">
                <span className="fs-2 text-white"><i className="bi bi-clock"></i></span>
              </div>
              <h3 className="fw-bold mb-0 text-white">{submissions.filter(s => s.status === 'pending').length}</h3>
              <div className="text-white-50 small">Pending Review</div>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card shadow-sm border-0 rounded-4 text-center h-100 bg-success text-white">
            <div className="card-body py-4">
              <div className="mb-2">
                <span className="fs-2 text-white"><i className="bi bi-check-circle"></i></span>
              </div>
              <h3 className="fw-bold mb-0 text-white">{submissions.filter(s => s.status === 'reviewed').length}</h3>
              <div className="text-white-50 small">Reviewed</div>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card shadow-sm border-0 rounded-4 text-center h-100 bg-info text-white">
            <div className="card-body py-4">
              <div className="mb-2">
                <span className="fs-2 text-white"><i className="bi bi-graph-up"></i></span>
              </div>
              <h3 className="fw-bold mb-0 text-white">
                {Math.round(submissions.filter(s => s.score !== null).reduce((acc, s) => acc + (s.score || 0), 0) / submissions.filter(s => s.score !== null).length || 0)}%
              </h3>
              <div className="text-white-50 small">Avg Score</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="card shadow-sm border-0 rounded-4 mb-4">
        <div className="card-body">
          <div className="row g-3">
            <div className="col-md-4">
              <label className="form-label fw-semibold">Phase Filter</label>
              <select
                className="form-select"
                value={filterPhase}
                onChange={(e) => setFilterPhase(e.target.value)}
              >
                <option value="all">All Phases</option>
                <option value="Phase 1">Phase 1 - Requirements</option>
                <option value="Phase 2">Phase 2 - Design</option>
                <option value="Phase 3">Phase 3 - Implementation</option>
                <option value="Phase 4">Phase 4 - Testing</option>
              </select>
            </div>
            <div className="col-md-4">
              <label className="form-label fw-semibold">Status Filter</label>
              <select
                className="form-select"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <option value="all">All Status</option>
                <option value="pending">Pending Review</option>
                <option value="reviewed">Reviewed</option>
                <option value="late">Late</option>
              </select>
            </div>
            <div className="col-md-4 d-flex align-items-end">
              <button className="btn btn-primary w-100">
                <i className="bi bi-funnel me-2"></i>Apply Filters
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Submissions Table */}
      <div className="card shadow-sm border-0 rounded-4">
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="fw-semibold mb-0">Project Submissions</h5>
            <button className="btn btn-outline-primary btn-sm rounded-3">
              <i className="bi bi-download me-2"></i>Export Reviews
            </button>
          </div>
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th>Team & Project</th>
                  <th>Phase</th>
                  <th>Submitted By</th>
                  <th>Submitted At</th>
                  <th>File</th>
                  <th>Status</th>
                  <th>Score</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredSubmissions.map(submission => (
                  <tr key={submission.id}>
                    <td>
                      <div>
                        <div className="fw-semibold">{submission.team}</div>
                        <div className="text-muted small">{submission.project}</div>
                      </div>
                    </td>
                    <td>
                      <span className="badge bg-info text-dark">{submission.phase}</span>
                    </td>
                    <td>{submission.submittedBy}</td>
                    <td>
                      <div className="small">{submission.submittedAt}</div>
                    </td>
                    <td>
                      <div className="d-flex align-items-center">
                        <i className="bi bi-file-earmark-pdf text-danger me-2"></i>
                        <div>
                          <div className="small fw-semibold">{submission.fileName}</div>
                          <div className="text-muted small">{submission.fileSize}</div>
                        </div>
                      </div>
                    </td>
                    <td>{getStatusBadge(submission.status)}</td>
                    <td>
                      {submission.score !== null ? (
                        <span className={`badge bg-${getScoreColor(submission.score)}`}>
                          {submission.score}%
                        </span>
                      ) : (
                        <span className="badge bg-secondary">Not graded</span>
                      )}
                    </td>
                    <td>
                      <div className="btn-group" role="group">
                        <button className="btn btn-sm btn-outline-primary" title="View Submission">
                          <i className="bi bi-eye"></i>
                        </button>
                        <button className="btn btn-sm btn-outline-success" title="Grade Submission">
                          <i className="bi bi-check-circle"></i>
                        </button>
                        <button className="btn btn-sm btn-outline-info" title="Add Feedback">
                          <i className="bi bi-chat"></i>
                        </button>
                        <button className="btn btn-sm btn-outline-warning" title="Download">
                          <i className="bi bi-download"></i>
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

      {/* Quick Actions */}
      <div className="row g-4 mt-4">
        <div className="col-md-6">
          <div className="card shadow-sm border-0 rounded-4 bg-light">
            <div className="card-body">
              <h6 className="fw-semibold mb-3">Quick Actions</h6>
              <div className="d-grid gap-2">
                <button className="btn btn-outline-primary">
                  <i className="bi bi-clock me-2"></i>Review Pending Submissions
                </button>
                <button className="btn btn-outline-success">
                  <i className="bi bi-graph-up me-2"></i>Generate Progress Report
                </button>
                <button className="btn btn-outline-info">
                  <i className="bi bi-envelope me-2"></i>Send Feedback to Teams
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card shadow-sm border-0 rounded-4 bg-light">
            <div className="card-body">
              <h6 className="fw-semibold mb-3">Recent Activity</h6>
              <div className="list-group list-group-flush">
                <div className="list-group-item px-0 bg-transparent">
                  <div className="d-flex justify-content-between align-items-start">
                    <div>
                      <span className="badge bg-success me-2"><i className="bi bi-check"></i></span>
                      <span className="fw-semibold">Graded Team Alpha's Phase 1</span>
                      <div className="text-muted small">Score: 85% - 2 hours ago</div>
                    </div>
                  </div>
                </div>
                <div className="list-group-item px-0 bg-transparent">
                  <div className="d-flex justify-content-between align-items-start">
                    <div>
                      <span className="badge bg-warning text-dark me-2"><i className="bi bi-clock"></i></span>
                      <span className="fw-semibold">New submission from Team Delta</span>
                      <div className="text-muted small">Phase 3 - 1 day ago</div>
                    </div>
                  </div>
                </div>
                <div className="list-group-item px-0 bg-transparent">
                  <div className="d-flex justify-content-between align-items-start">
                    <div>
                      <span className="badge bg-info me-2"><i className="bi bi-chat"></i></span>
                      <span className="fw-semibold">Feedback sent to Team Gamma</span>
                      <div className="text-muted small">Phase 2 - 3 days ago</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewSubmissions; 