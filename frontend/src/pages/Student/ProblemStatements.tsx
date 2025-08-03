import React, { useState, useEffect } from 'react';
import { HeartIcon, EyeIcon, TagIcon, UserGroupIcon, MagnifyingGlassIcon, FunnelIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';
import apiService from '../../services/api';
import { ProblemStatement, Department } from '../../types';

const ProblemStatements: React.FC = () => {
  const [problems, setProblems] = useState<ProblemStatement[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filters, setFilters] = useState({
    department_ids: [] as number[],
    domain_tags: [] as string[],
    tech_tags: [] as string[],
    difficulty: '',
    search: ''
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [problemsRes, departmentsRes] = await Promise.all([
          apiService.getProblemStatements({ status: 'approved' }),
          apiService.getDepartments()
        ]);

        if (problemsRes.data) {
          setProblems(problemsRes.data);
        }
        if (departmentsRes.data) {
          setDepartments(departmentsRes.data);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleLike = async (problemId: number) => {
    try {
      await apiService.likeProblemStatement(problemId);
      setProblems(prev => prev.map(p => 
        p.id === problemId 
          ? { ...p, likes_count: p.likes_count + 1 }
          : p
      ));
    } catch (error) {
      console.error('Error liking problem:', error);
    }
  };

  const handleUnlike = async (problemId: number) => {
    try {
      await apiService.unlikeProblemStatement(problemId);
      setProblems(prev => prev.map(p => 
        p.id === problemId 
          ? { ...p, likes_count: Math.max(0, p.likes_count - 1) }
          : p
      ));
    } catch (error) {
      console.error('Error unliking problem:', error);
    }
  };

  const filteredProblems = problems.filter(problem => {
    if (filters.search && !problem.title.toLowerCase().includes(filters.search.toLowerCase())) {
      return false;
    }
    if (filters.department_ids.length > 0 && !filters.department_ids.some(id => problem.department_ids.includes(id))) {
      return false;
    }
    if (filters.difficulty && problem.difficulty !== filters.difficulty) {
      return false;
    }
    return true;
  });

  const getDifficultyBadgeClass = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy':
        return 'bg-success bg-opacity-10 text-success border border-success';
      case 'Medium':
        return 'bg-warning bg-opacity-10 text-warning border border-warning';
      case 'Hard':
        return 'bg-danger bg-opacity-10 text-danger border border-danger';
      default:
        return 'bg-secondary bg-opacity-10 text-secondary border border-secondary';
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '400px' }}>
        <div className="text-center">
          <div className="spinner-border text-primary" role="status" style={{ width: '2rem', height: '2rem' }}>
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3 text-muted">Loading problem statements...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid py-4 bg-white">
      {/* Header Section */}
      <div className="row mb-4">
        <div className="col-12">
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h2 className="fw-bold text-dark mb-1">Problem Statements</h2>
              <p className="text-muted mb-0">Browse and like problem statements that interest you</p>
            </div>
            <div className="d-flex align-items-center gap-3">
              <div className="text-end">
                <div className="h4 mb-0 fw-bold text-primary">{filteredProblems.length}</div>
                <small className="text-muted">Available Problems</small>
              </div>
              <div className="d-flex gap-2">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`btn btn-sm ${viewMode === 'grid' ? 'btn-primary' : 'btn-outline-primary'}`}
                >
                  <i className="bi bi-grid me-1"></i>
                  Grid
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`btn btn-sm ${viewMode === 'list' ? 'btn-primary' : 'btn-outline-primary'}`}
                >
                  <i className="bi bi-list me-1"></i>
                  List
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters Section */}
      <div className="row mb-4">
        <div className="col-12">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-light border-0 py-2">
              <div className="d-flex align-items-center">
                <h6 className="mb-0 fw-semibold">Filters</h6>
              </div>
            </div>
            <div className="card-body p-3">
              <div className="row g-2">
                {/* Search Input */}
                <div className="col-lg-4 col-md-6">
                  <label className="form-label fw-semibold small mb-1">Search</label>
                  <div className="input-group input-group-sm">
                    <span className="input-group-text bg-light">
                      <MagnifyingGlassIcon className="h-3 w-3 text-muted" />
                    </span>
                    <input
                      type="text"
                      value={filters.search}
                      onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
                      placeholder="Search by title or description..."
                      className="form-control"
                    />
                  </div>
                </div>

                {/* Department Filter */}
                <div className="col-lg-3 col-md-6">
                  <label className="form-label fw-semibold small mb-1">Department</label>
                  <select
                    value={filters.department_ids[0] || ''}
                    onChange={(e) => setFilters(prev => ({ 
                      ...prev, 
                      department_ids: e.target.value ? [parseInt(e.target.value)] : [] 
                    }))}
                    className="form-select form-select-sm"
                  >
                    <option value="">All Departments</option>
                    {departments.map(dept => (
                      <option key={dept.id} value={dept.id}>
                        {dept.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Difficulty Filter */}
                <div className="col-lg-3 col-md-6">
                  <label className="form-label fw-semibold small mb-1">Difficulty</label>
                  <select
                    value={filters.difficulty}
                    onChange={(e) => setFilters(prev => ({ ...prev, difficulty: e.target.value }))}
                    className="form-select form-select-sm"
                  >
                    <option value="">All Difficulties</option>
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                  </select>
                </div>

                {/* Clear Filters Button */}
                <div className="col-lg-2 col-md-6">
                  <label className="form-label fw-semibold small mb-1">&nbsp;</label>
                  <button
                    onClick={() => setFilters({
                      department_ids: [],
                      domain_tags: [],
                      tech_tags: [],
                      difficulty: '',
                      search: ''
                    })}
                    className="btn btn-outline-secondary btn-sm w-100"
                  >
                    <XMarkIcon className="h-3 w-3 me-1" />
                    Clear
                  </button>
                </div>
              </div>

              {/* Active Filters Display */}
              {(filters.search || filters.department_ids.length > 0 || filters.difficulty) && (
                <div className="mt-3 pt-2 border-top">
                  <div className="d-flex align-items-center mb-2">
                    <small className="text-muted me-2">Active filters:</small>
                  </div>
                  <div className="d-flex flex-wrap gap-1">
                    {filters.search && (
                      <span className="badge bg-primary bg-opacity-10 text-primary border border-primary small">
                        Search: "{filters.search}"
                        <button
                          onClick={() => setFilters(prev => ({ ...prev, search: '' }))}
                          className="btn btn-link text-decoration-none p-0 ms-1"
                          style={{ fontSize: '0.625rem' }}
                        >
                          <i className="bi bi-x"></i>
                        </button>
                      </span>
                    )}
                    {filters.department_ids.length > 0 && (
                      <span className="badge bg-info bg-opacity-10 text-info border border-info small">
                        Department: {departments.find(d => d.id === filters.department_ids[0])?.name}
                        <button
                          onClick={() => setFilters(prev => ({ ...prev, department_ids: [] }))}
                          className="btn btn-link text-decoration-none p-0 ms-1"
                          style={{ fontSize: '0.625rem' }}
                        >
                          <i className="bi bi-x"></i>
                        </button>
                      </span>
                    )}
                    {filters.difficulty && (
                      <span className="badge bg-warning bg-opacity-10 text-warning border border-warning small">
                        Difficulty: {filters.difficulty}
                        <button
                          onClick={() => setFilters(prev => ({ ...prev, difficulty: '' }))}
                          className="btn btn-link text-decoration-none p-0 ms-1"
                          style={{ fontSize: '0.625rem' }}
                        >
                          <i className="bi bi-x"></i>
                        </button>
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Problem Statements Display */}
      {viewMode === 'grid' ? (
        <div className="row g-4">
          {filteredProblems.map((problem) => (
            <div key={problem.id} className="col-lg-6 col-xl-4">
              <div className="card h-100 border-0 shadow-sm hover-shadow transition-all">
                <div className="card-body p-4">
                  {/* Header */}
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <h5 className="card-title fw-bold text-dark mb-0 line-clamp-2">
                      {problem.title}
                    </h5>
                    <button
                      onClick={() => handleLike(problem.id)}
                      className="btn btn-link text-decoration-none p-1 ms-2 flex-shrink-0"
                      title="Like this problem"
                    >
                      <HeartIcon className="h-4 w-4 text-muted hover-text-danger" />
                    </button>
                  </div>

                  {/* Description */}
                  <p className="card-text text-muted mb-3 line-clamp-3">
                    {problem.description || problem.abstract || 'No description available.'}
                  </p>

                  {/* Tags */}
                  <div className="mb-3">
                    <div className="d-flex flex-wrap gap-2">
                      {problem.tech_tags?.slice(0, 3).map((tag, index) => (
                        <span
                          key={index}
                          className="badge bg-primary bg-opacity-10 text-primary border border-primary"
                        >
                          <TagIcon className="h-3 w-3 me-1" />
                          {tag}
                        </span>
                      ))}
                      {problem.tech_tags && problem.tech_tags.length > 3 && (
                        <span className="badge bg-secondary bg-opacity-10 text-secondary border border-secondary">
                          +{problem.tech_tags.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Stats Row */}
                  <div className="row g-2 mb-3">
                    <div className="col-6">
                      <div className="d-flex align-items-center text-muted">
                        <UserGroupIcon className="h-3 w-4 me-1" />
                        <small className="fw-medium">
                          {problem.current_teams}/{problem.max_teams} teams
                        </small>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="d-flex align-items-center text-muted">
                        <HeartIcon className="h-3 w-4 me-1" />
                        <small className="fw-medium">
                          {problem.likes_count} likes
                        </small>
                      </div>
                    </div>
                  </div>

                  {/* Difficulty and Team Size */}
                  <div className="d-flex justify-content-between align-items-center">
                    <span className={`badge ${getDifficultyBadgeClass(problem.difficulty || 'Not specified')}`}>
                      {problem.difficulty || 'Not specified'}
                    </span>
                    <small className="text-muted">
                      <i className="bi bi-people me-1" style={{ fontSize: '0.75rem' }}></i>
                      {problem.team_size_min}-{problem.team_size_max} members
                    </small>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="card-footer bg-transparent border-0 pt-0">
                  <div className="d-flex justify-content-between align-items-center">
                    <small className="text-muted">
                      <i className="bi bi-calendar3 me-1" style={{ fontSize: '0.75rem' }}></i>
                      Posted recently
                    </small>
                    <button className="btn btn-sm btn-outline-primary">
                      <i className="bi bi-eye me-1" style={{ fontSize: '0.75rem' }}></i>
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="row">
          <div className="col-12">
            {filteredProblems.map((problem) => (
              <div key={problem.id} className="card border-0 shadow-sm mb-3 hover-shadow transition-all">
                <div className="card-body p-4">
                  <div className="row align-items-center">
                    <div className="col-md-8">
                      <div className="d-flex align-items-start justify-content-between mb-2">
                        <h5 className="card-title fw-bold text-dark mb-0">
                          {problem.title}
                        </h5>
                        <button
                          onClick={() => handleLike(problem.id)}
                          className="btn btn-link text-decoration-none p-1 ms-2 flex-shrink-0"
                          title="Like this problem"
                        >
                          <HeartIcon className="h-4 w-4 text-muted hover-text-danger" />
                        </button>
                      </div>
                      <p className="card-text text-muted mb-3">
                        {problem.description || problem.abstract || 'No description available.'}
                      </p>
                      <div className="d-flex flex-wrap gap-2 mb-3">
                        {problem.tech_tags?.slice(0, 5).map((tag, index) => (
                          <span
                            key={index}
                            className="badge bg-primary bg-opacity-10 text-primary border border-primary"
                          >
                            <TagIcon className="h-3 w-3 me-1" />
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="d-flex flex-column gap-2">
                        <div className="d-flex align-items-center justify-content-between">
                          <span className="text-muted">Difficulty:</span>
                          <span className={`badge ${getDifficultyBadgeClass(problem.difficulty || 'Not specified')}`}>
                            {problem.difficulty || 'Not specified'}
                          </span>
                        </div>
                        <div className="d-flex align-items-center justify-content-between">
                          <span className="text-muted">Teams:</span>
                          <span className="fw-medium">{problem.current_teams}/{problem.max_teams}</span>
                        </div>
                        <div className="d-flex align-items-center justify-content-between">
                          <span className="text-muted">Likes:</span>
                          <span className="fw-medium">{problem.likes_count}</span>
                        </div>
                        <div className="d-flex align-items-center justify-content-between">
                          <span className="text-muted">Team Size:</span>
                          <span className="fw-medium">{problem.team_size_min}-{problem.team_size_max}</span>
                        </div>
                        <button className="btn btn-outline-primary btn-sm mt-2">
                          <i className="bi bi-eye me-1"></i>
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {filteredProblems.length === 0 && (
        <div className="row">
          <div className="col-12">
            <div className="card border-0 shadow-sm">
              <div className="card-body text-center py-5">
                <div className="mb-4">
                  <i className="bi bi-search text-muted" style={{ fontSize: '3rem' }}></i>
                </div>
                <h4 className="fw-bold text-dark mb-2">No problems found</h4>
                <p className="text-muted mb-4">
                  Try adjusting your filters or check back later for new problem statements.
                </p>
                <button
                  onClick={() => setFilters({
                    department_ids: [],
                    domain_tags: [],
                    tech_tags: [],
                    difficulty: '',
                    search: ''
                  })}
                  className="btn btn-primary"
                >
                  <i className="bi bi-arrow-clockwise me-2" style={{ fontSize: '0.875rem' }}></i>
                  Clear All Filters
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Results Summary */}
      {filteredProblems.length > 0 && (
        <div className="row mt-4">
          <div className="col-12">
            <div className="d-flex justify-content-between align-items-center">
              <p className="text-muted mb-0">
                Showing <strong>{filteredProblems.length}</strong> of <strong>{problems.length}</strong> problems
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProblemStatements; 