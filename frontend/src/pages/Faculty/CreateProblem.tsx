import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Department } from '../../types';
import toast from 'react-hot-toast';

const CreateProblem: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [departments, setDepartments] = useState<Department[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [autoSaveEnabled, setAutoSaveEnabled] = useState(true);
  const [formData, setFormData] = useState({
    title: '',
    abstract: '',
    description: '',
    objectives: '',
    deliverables: '',
    prerequisites: '',
    department_ids: [] as number[],
    domain_tags: [] as string[],
    sdg_tags: [] as string[],
    tech_tags: [] as string[],
    difficulty: '',
    team_size_min: 1,
    team_size_max: 5,
    max_teams: 1,
    estimated_duration: '',
    budget_range: '',
    attachments: [] as File[],
    contact_info: '',
    additional_notes: ''
  });

  const [newDomainTag, setNewDomainTag] = useState('');
  const [newSdgTag, setNewSdgTag] = useState('');
  const [newTechTag, setNewTechTag] = useState('');
  const [formErrors, setFormErrors] = useState<{[key: string]: string}>({});

  useEffect(() => {
    const mockDepartments: Department[] = [
      { id: 1, name: 'Computer Science', code: 'CS', created_at: '2024-01-01', updated_at: '2024-01-01' },
      { id: 2, name: 'Information Technology', code: 'IT', created_at: '2024-01-01', updated_at: '2024-01-01' },
      { id: 3, name: 'Software Engineering', code: 'SE', created_at: '2024-01-01', updated_at: '2024-01-01' },
      { id: 4, name: 'Data Science', code: 'DS', created_at: '2024-01-01', updated_at: '2024-01-01' },
      { id: 5, name: 'Cybersecurity', code: 'CY', created_at: '2024-01-01', updated_at: '2024-01-01' },
      { id: 6, name: 'Artificial Intelligence', code: 'AI', created_at: '2024-01-01', updated_at: '2024-01-01' },
      { id: 7, name: 'Machine Learning', code: 'ML', created_at: '2024-01-01', updated_at: '2024-01-01' },
      { id: 8, name: 'Web Development', code: 'WD', created_at: '2024-01-01', updated_at: '2024-01-01' }
    ];
    setDepartments(mockDepartments);
  }, []);

  // Auto-save functionality
  const autoSave = useCallback(async () => {
    if (!autoSaveEnabled || !formData.title.trim()) return;
    
    setSaving(true);
    try {
      const response = await fetch('/api/problems/draft', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
        },
        body: JSON.stringify(formData)
      });
      
      if (response.ok) {
        setLastSaved(new Date());
        toast.success('Draft auto-saved', { duration: 2000 });
      }
    } catch (error) {
      console.error('Auto-save failed:', error);
    } finally {
      setSaving(false);
    }
  }, [formData, autoSaveEnabled]);

  useEffect(() => {
    const timeoutId = setTimeout(autoSave, 30000); // Auto-save every 30 seconds
    return () => clearTimeout(timeoutId);
  }, [autoSave]);

  const saveDraft = async () => {
    setSaving(true);
    try {
      const response = await fetch('/api/problems/draft', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
        },
        body: JSON.stringify(formData)
      });
      
      if (response.ok) {
        setLastSaved(new Date());
        toast.success('Draft saved successfully!');
      } else {
        toast.error('Failed to save draft');
      }
    } catch (error) {
      console.error('Error saving draft:', error);
      toast.error('Network error while saving draft');
    } finally {
      setSaving(false);
    }
  };

  const submitProblem = async () => {
    setLoading(true);
    try {
      const formDataToSubmit = new FormData();
      
      Object.entries(formData).forEach(([key, value]) => {
        if (key === 'attachments') {
          formData.attachments.forEach((file, index) => {
            formDataToSubmit.append(`attachments[${index}]`, file);
          });
        } else if (Array.isArray(value)) {
          formDataToSubmit.append(key, JSON.stringify(value));
        } else {
          formDataToSubmit.append(key, String(value));
        }
      });

      const response = await fetch('/api/problems', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
        },
        body: formDataToSubmit
      });
      
      if (response.ok) {
        toast.success('Problem statement submitted successfully!');
        navigate('/faculty/dashboard');
      } else {
        const errorData = await response.json();
        toast.error(errorData.message || 'Failed to submit problem statement');
      }
    } catch (error) {
      console.error('Error submitting problem:', error);
      toast.error('Network error while submitting problem');
    } finally {
      setLoading(false);
    }
  };

  const validateForm = () => {
    const errors: {[key: string]: string} = {};
    
    if (!formData.title.trim()) {
      errors.title = 'Problem title is required';
    } else if (formData.title.length < 10) {
      errors.title = 'Title must be at least 10 characters long';
    }
    
    if (!formData.abstract.trim()) {
      errors.abstract = 'Abstract is required';
    } else if (formData.abstract.length < 50) {
      errors.abstract = 'Abstract must be at least 50 characters long';
    }
    
    if (!formData.description.trim()) {
      errors.description = 'Description is required';
    } else if (formData.description.length < 100) {
      errors.description = 'Description must be at least 100 characters long';
    }
    
    if (!formData.objectives.trim()) {
      errors.objectives = 'Objectives are required';
    }
    
    if (!formData.deliverables.trim()) {
      errors.deliverables = 'Deliverables are required';
    }
    
    if (formData.department_ids.length === 0) {
      errors.departments = 'Please select at least one department';
    }
    
    if (formData.team_size_min > formData.team_size_max) {
      errors.teamSize = 'Minimum team size cannot be greater than maximum team size';
    }
    
    if (formData.team_size_min < 1 || formData.team_size_max > 10) {
      errors.teamSize = 'Team size must be between 1 and 10 members';
    }
    
    if (!formData.difficulty) {
      errors.difficulty = 'Please select a difficulty level';
    }
    
    if (!formData.estimated_duration) {
      errors.estimated_duration = 'Please specify estimated duration';
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast.error('Please fix the errors before submitting');
      return;
    }
    
    await submitProblem();
  };

  const addDomainTag = () => {
    if (newDomainTag.trim() && !formData.domain_tags.includes(newDomainTag.trim())) {
      setFormData(prev => ({
        ...prev,
        domain_tags: [...prev.domain_tags, newDomainTag.trim()]
      }));
      setNewDomainTag('');
    }
  };

  const removeDomainTag = (tag: string) => {
    setFormData(prev => ({
      ...prev,
      domain_tags: prev.domain_tags.filter(t => t !== tag)
    }));
  };

  const addSdgTag = () => {
    if (newSdgTag.trim() && !formData.sdg_tags.includes(newSdgTag.trim())) {
      setFormData(prev => ({
        ...prev,
        sdg_tags: [...prev.sdg_tags, newSdgTag.trim()]
      }));
      setNewSdgTag('');
    }
  };

  const removeSdgTag = (tag: string) => {
    setFormData(prev => ({
      ...prev,
      sdg_tags: prev.sdg_tags.filter(t => t !== tag)
    }));
  };

  const addTechTag = () => {
    if (newTechTag.trim() && !formData.tech_tags.includes(newTechTag.trim())) {
      setFormData(prev => ({
        ...prev,
        tech_tags: [...prev.tech_tags, newTechTag.trim()]
      }));
      setNewTechTag('');
    }
  };

  const removeTechTag = (tag: string) => {
    setFormData(prev => ({
      ...prev,
      tech_tags: prev.tech_tags.filter(t => t !== tag)
    }));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const maxFileSize = 10 * 1024 * 1024; // 10MB
    const allowedTypes = ['pdf', 'doc', 'docx', 'txt', 'jpg', 'jpeg', 'png'];
    
    const validFiles = files.filter(file => {
      const extension = file.name.split('.').pop()?.toLowerCase();
      if (!extension || !allowedTypes.includes(extension)) {
        toast.error(`${file.name} is not a supported file type`);
        return false;
      }
      if (file.size > maxFileSize) {
        toast.error(`${file.name} is too large. Maximum size is 10MB`);
        return false;
      }
      return true;
    });
    
    setFormData(prev => ({
      ...prev,
      attachments: [...prev.attachments, ...validFiles]
    }));
  };

  const removeFile = (index: number) => {
    setFormData(prev => ({
      ...prev,
      attachments: prev.attachments.filter((_, i) => i !== index)
    }));
  };

  const nextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const getCharCount = (text: string) => text.length;
  const getWordCount = (text: string) => text.trim().split(/\s+/).filter(word => word.length > 0).length;

  return (
    <div className="min-vh-100 bg-light">
      {/* Progress Bar */}
      <div className="progress rounded-0" style={{ height: '4px' }}>
        <div 
          className="progress-bar bg-primary" 
          style={{ width: `${(currentStep / 4) * 100}%` }}
        ></div>
      </div>

      {/* Main Content */}
      <div className="container-fluid py-4">
        <div className="row justify-content-center">
          <div className="col-lg-10 col-xl-8">
            {/* Header Section */}
            <div className="card shadow-sm border-0 rounded-4 mb-4 bg-gradient-primary text-white">
              <div className="card-body p-4">
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <div className="d-flex align-items-center">
                    <div className="bg-white bg-opacity-25 rounded-circle p-3 me-3">
                      <i className="bi bi-file-earmark-plus fs-4 text-white"></i>
                    </div>
                    <div>
                      <h2 className="fw-bold mb-1">Create Problem Statement</h2>
                      <p className="mb-0 opacity-75">Step {currentStep} of 4</p>
                    </div>
                  </div>
                  <div className="text-end">
                    <div className="d-flex align-items-center gap-3">
                      {saving && (
                        <div className="d-flex align-items-center text-white-50">
                          <div className="spinner-border spinner-border-sm me-2"></div>
                          <span className="small">Saving...</span>
                        </div>
                      )}
                      {lastSaved && (
                        <div className="text-white-50 small">
                          Last saved: {lastSaved.toLocaleTimeString()}
                        </div>
                      )}
                      <div className="form-check form-switch">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          checked={autoSaveEnabled}
                          onChange={(e) => setAutoSaveEnabled(e.target.checked)}
                        />
                        <label className="form-check-label small">Auto-save</label>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Step Indicators */}
                <div className="row g-3">
                  {[
                    { step: 1, title: 'Basic Info', icon: 'bi-info-circle' },
                    { step: 2, title: 'Details', icon: 'bi-file-text' },
                    { step: 3, title: 'Configuration', icon: 'bi-gear' },
                    { step: 4, title: 'Review', icon: 'bi-check-circle' }
                  ].map((stepInfo) => (
                    <div key={stepInfo.step} className="col-3">
                      <div className={`d-flex align-items-center ${currentStep >= stepInfo.step ? 'text-white' : 'text-white-50'}`}>
                        <div className={`rounded-circle p-2 me-2 ${currentStep >= stepInfo.step ? 'bg-white bg-opacity-25' : 'bg-white bg-opacity-10'}`}>
                          <i className={`bi ${stepInfo.icon}`}></i>
                        </div>
                        <span className="small">{stepInfo.title}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Form Section */}
            <div className="card shadow-sm border-0 rounded-4">
              <div className="card-body p-4">
                <form onSubmit={handleSubmit} id="problemForm">
                  {/* Step 1: Basic Information */}
                  {currentStep === 1 && (
                    <div className="fade-in">
                      <h5 className="fw-bold mb-4">
                        <i className="bi bi-info-circle text-primary me-2"></i>
                        Basic Information
                      </h5>
                      
                      <div className="row g-3">
                        <div className="col-12">
                          <label className="form-label fw-semibold">
                            Problem Title <span className="text-danger">*</span>
                          </label>
                          <input
                            type="text"
                            required
                            value={formData.title}
                            onChange={(e) => {
                              setFormData(prev => ({ ...prev, title: e.target.value }));
                              if (formErrors.title) setFormErrors(prev => ({ ...prev, title: '' }));
                            }}
                            className={`form-control form-control-lg ${formErrors.title ? 'is-invalid' : ''}`}
                            placeholder="Enter a clear, descriptive title for the problem"
                          />
                          <div className="d-flex justify-content-between mt-1">
                            {formErrors.title && <div className="text-danger small">{formErrors.title}</div>}
                            <div className="text-muted small">{getCharCount(formData.title)} characters</div>
                          </div>
                        </div>
                        
                        <div className="col-12">
                          <label className="form-label fw-semibold">
                            Abstract <span className="text-danger">*</span>
                          </label>
                          <textarea
                            required
                            rows={4}
                            value={formData.abstract}
                            onChange={(e) => {
                              setFormData(prev => ({ ...prev, abstract: e.target.value }));
                              if (formErrors.abstract) setFormErrors(prev => ({ ...prev, abstract: '' }));
                            }}
                            className={`form-control ${formErrors.abstract ? 'is-invalid' : ''}`}
                            placeholder="Provide a brief summary of the problem (2-3 sentences)"
                          />
                          <div className="d-flex justify-content-between mt-1">
                            {formErrors.abstract && <div className="text-danger small">{formErrors.abstract}</div>}
                            <div className="text-muted small">{getWordCount(formData.abstract)} words</div>
                          </div>
                        </div>
                        
                        <div className="col-12">
                          <label className="form-label fw-semibold">
                            Detailed Description <span className="text-danger">*</span>
                          </label>
                          <textarea
                            required
                            rows={6}
                            value={formData.description}
                            onChange={(e) => {
                              setFormData(prev => ({ ...prev, description: e.target.value }));
                              if (formErrors.description) setFormErrors(prev => ({ ...prev, description: '' }));
                            }}
                            className={`form-control ${formErrors.description ? 'is-invalid' : ''}`}
                            placeholder="Provide a comprehensive description including context, challenges, and scope"
                          />
                          <div className="d-flex justify-content-between mt-1">
                            {formErrors.description && <div className="text-danger small">{formErrors.description}</div>}
                            <div className="text-muted small">{getWordCount(formData.description)} words</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 2: Detailed Information */}
                  {currentStep === 2 && (
                    <div className="fade-in">
                      <h5 className="fw-bold mb-4">
                        <i className="bi bi-file-text text-primary me-2"></i>
                        Detailed Information
                      </h5>
                      
                      <div className="row g-3">
                        <div className="col-12">
                          <label className="form-label fw-semibold">
                            Project Objectives <span className="text-danger">*</span>
                          </label>
                          <textarea
                            required
                            rows={4}
                            value={formData.objectives}
                            onChange={(e) => {
                              setFormData(prev => ({ ...prev, objectives: e.target.value }));
                              if (formErrors.objectives) setFormErrors(prev => ({ ...prev, objectives: '' }));
                            }}
                            className={`form-control ${formErrors.objectives ? 'is-invalid' : ''}`}
                            placeholder="List the specific objectives and goals of this project"
                          />
                          {formErrors.objectives && <div className="text-danger small mt-1">{formErrors.objectives}</div>}
                        </div>
                        
                        <div className="col-12">
                          <label className="form-label fw-semibold">
                            Expected Deliverables <span className="text-danger">*</span>
                          </label>
                          <textarea
                            required
                            rows={4}
                            value={formData.deliverables}
                            onChange={(e) => {
                              setFormData(prev => ({ ...prev, deliverables: e.target.value }));
                              if (formErrors.deliverables) setFormErrors(prev => ({ ...prev, deliverables: '' }));
                            }}
                            className={`form-control ${formErrors.deliverables ? 'is-invalid' : ''}`}
                            placeholder="Specify what students should deliver (e.g., software, documentation, presentation)"
                          />
                          {formErrors.deliverables && <div className="text-danger small mt-1">{formErrors.deliverables}</div>}
                        </div>
                        
                        <div className="col-12">
                          <label className="form-label fw-semibold">
                            Prerequisites & Skills Required
                          </label>
                          <textarea
                            rows={3}
                            value={formData.prerequisites}
                            onChange={(e) => setFormData(prev => ({ ...prev, prerequisites: e.target.value }))}
                            className="form-control"
                            placeholder="List any prerequisites, skills, or knowledge students should have"
                          />
                        </div>
                        
                        <div className="col-12">
                          <label className="form-label fw-semibold">
                            Contact Information
                          </label>
                          <input
                            type="text"
                            value={formData.contact_info}
                            onChange={(e) => setFormData(prev => ({ ...prev, contact_info: e.target.value }))}
                            className="form-control"
                            placeholder="Your contact information for student questions"
                          />
                        </div>
                        
                        <div className="col-12">
                          <label className="form-label fw-semibold">
                            Additional Notes
                          </label>
                          <textarea
                            rows={3}
                            value={formData.additional_notes}
                            onChange={(e) => setFormData(prev => ({ ...prev, additional_notes: e.target.value }))}
                            className="form-control"
                            placeholder="Any additional information or special requirements"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 3: Configuration */}
                  {currentStep === 3 && (
                    <div className="fade-in">
                      <h5 className="fw-bold mb-4">
                        <i className="bi bi-gear text-primary me-2"></i>
                        Project Configuration
                      </h5>
                      
                      <div className="row g-3">
                        <div className="col-12">
                          <label className="form-label fw-semibold">
                            Relevant Departments <span className="text-danger">*</span>
                          </label>
                          <div className={`border rounded p-3 ${formErrors.departments ? 'border-danger' : ''}`} style={{ maxHeight: '200px', overflowY: 'auto' }}>
                            <div className="row g-2">
                              {departments.map(dept => (
                                <div key={dept.id} className="col-md-6">
                                  <div className="form-check">
                                    <input
                                      type="checkbox"
                                      className="form-check-input"
                                      id={`dept-${dept.id}`}
                                      checked={formData.department_ids.includes(dept.id)}
                                      onChange={(e) => {
                                        if (e.target.checked) {
                                          setFormData(prev => ({
                                            ...prev,
                                            department_ids: [...prev.department_ids, dept.id]
                                          }));
                                        } else {
                                          setFormData(prev => ({
                                            ...prev,
                                            department_ids: prev.department_ids.filter(id => id !== dept.id)
                                          }));
                                        }
                                        if (formErrors.departments) setFormErrors(prev => ({ ...prev, departments: '' }));
                                      }}
                                    />
                                    <label className="form-check-label" htmlFor={`dept-${dept.id}`}>
                                      {dept.name}
                                    </label>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                          {formErrors.departments && <div className="text-danger small mt-1">{formErrors.departments}</div>}
                        </div>
                        
                        <div className="col-md-6">
                          <label className="form-label fw-semibold">
                            Difficulty Level <span className="text-danger">*</span>
                          </label>
                          <select
                            value={formData.difficulty}
                            onChange={(e) => {
                              setFormData(prev => ({ ...prev, difficulty: e.target.value }));
                              if (formErrors.difficulty) setFormErrors(prev => ({ ...prev, difficulty: '' }));
                            }}
                            className={`form-select ${formErrors.difficulty ? 'is-invalid' : ''}`}
                          >
                            <option value="">Select difficulty</option>
                            <option value="Easy">Easy - Suitable for beginners</option>
                            <option value="Medium">Medium - Intermediate level</option>
                            <option value="Hard">Hard - Advanced level</option>
                          </select>
                          {formErrors.difficulty && <div className="text-danger small mt-1">{formErrors.difficulty}</div>}
                        </div>
                        
                        <div className="col-md-6">
                          <label className="form-label fw-semibold">
                            Estimated Duration <span className="text-danger">*</span>
                          </label>
                          <select
                            value={formData.estimated_duration}
                            onChange={(e) => {
                              setFormData(prev => ({ ...prev, estimated_duration: e.target.value }));
                              if (formErrors.estimated_duration) setFormErrors(prev => ({ ...prev, estimated_duration: '' }));
                            }}
                            className={`form-select ${formErrors.estimated_duration ? 'is-invalid' : ''}`}
                          >
                            <option value="">Select duration</option>
                            <option value="1-2 months">1-2 months</option>
                            <option value="3-4 months">3-4 months</option>
                            <option value="5-6 months">5-6 months</option>
                            <option value="7-8 months">7-8 months</option>
                            <option value="9-12 months">9-12 months</option>
                          </select>
                          {formErrors.estimated_duration && <div className="text-danger small mt-1">{formErrors.estimated_duration}</div>}
                        </div>
                        
                        <div className="col-md-4">
                          <label className="form-label fw-semibold">
                            Minimum Team Size
                          </label>
                          <input
                            type="number"
                            min="1"
                            max="10"
                            value={formData.team_size_min}
                            onChange={(e) => {
                              setFormData(prev => ({ ...prev, team_size_min: parseInt(e.target.value) }));
                              if (formErrors.teamSize) setFormErrors(prev => ({ ...prev, teamSize: '' }));
                            }}
                            className={`form-control ${formErrors.teamSize ? 'is-invalid' : ''}`}
                          />
                          {formErrors.teamSize && <div className="text-danger small mt-1">{formErrors.teamSize}</div>}
                        </div>
                        
                        <div className="col-md-4">
                          <label className="form-label fw-semibold">
                            Maximum Team Size
                          </label>
                          <input
                            type="number"
                            min="1"
                            max="10"
                            value={formData.team_size_max}
                            onChange={(e) => {
                              setFormData(prev => ({ ...prev, team_size_max: parseInt(e.target.value) }));
                              if (formErrors.teamSize) setFormErrors(prev => ({ ...prev, teamSize: '' }));
                            }}
                            className={`form-control ${formErrors.teamSize ? 'is-invalid' : ''}`}
                          />
                          {formErrors.teamSize && <div className="text-danger small mt-1">{formErrors.teamSize}</div>}
                        </div>
                        
                        <div className="col-md-4">
                          <label className="form-label fw-semibold">
                            Maximum Teams
                          </label>
                          <input
                            type="number"
                            min="1"
                            max="10"
                            value={formData.max_teams}
                            onChange={(e) => setFormData(prev => ({ ...prev, max_teams: parseInt(e.target.value) }))}
                            className="form-control"
                          />
                        </div>
                        
                        <div className="col-md-6">
                          <label className="form-label fw-semibold">
                            Budget Range
                          </label>
                          <select
                            value={formData.budget_range}
                            onChange={(e) => setFormData(prev => ({ ...prev, budget_range: e.target.value }))}
                            className="form-select"
                          >
                            <option value="">Select budget range</option>
                            <option value="No budget">No budget required</option>
                            <option value="$100-500">$100-500</option>
                            <option value="$500-1000">$500-1000</option>
                            <option value="$1000-2000">$1000-2000</option>
                            <option value="$2000+">$2000+</option>
                          </select>
                        </div>
                      </div>
                      
                      {/* Tags Section */}
                      <div className="mt-4">
                        <h6 className="fw-semibold mb-3">
                          <i className="bi bi-tags text-warning me-2"></i>
                          Tags & Categories
                        </h6>
                        
                        <div className="row g-4">
                          {/* Domain Tags */}
                          <div className="col-md-4">
                            <label className="form-label fw-semibold">
                              Domain Tags
                            </label>
                            <div className="input-group mb-2">
                              <input
                                type="text"
                                value={newDomainTag}
                                onChange={(e) => setNewDomainTag(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addDomainTag())}
                                className="form-control"
                                placeholder="e.g., AI, Healthcare"
                              />
                              <button
                                type="button"
                                onClick={addDomainTag}
                                className="btn btn-primary"
                              >
                                <i className="bi bi-plus"></i>
                              </button>
                            </div>
                            <div className="d-flex flex-wrap gap-1">
                              {formData.domain_tags.map((tag, index) => (
                                <span
                                  key={index}
                                  className="badge bg-primary d-inline-flex align-items-center"
                                >
                                  {tag}
                                  <button
                                    type="button"
                                    onClick={() => removeDomainTag(tag)}
                                    className="btn-close btn-close-white ms-1"
                                    style={{ fontSize: '0.5rem' }}
                                  />
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* SDG Tags */}
                          <div className="col-md-4">
                            <label className="form-label fw-semibold">
                              SDG Tags
                            </label>
                            <div className="input-group mb-2">
                              <input
                                type="text"
                                value={newSdgTag}
                                onChange={(e) => setNewSdgTag(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSdgTag())}
                                className="form-control"
                                placeholder="e.g., SDG 4, SDG 9"
                              />
                              <button
                                type="button"
                                onClick={addSdgTag}
                                className="btn btn-success"
                              >
                                <i className="bi bi-plus"></i>
                              </button>
                            </div>
                            <div className="d-flex flex-wrap gap-1">
                              {formData.sdg_tags.map((tag, index) => (
                                <span
                                  key={index}
                                  className="badge bg-success d-inline-flex align-items-center"
                                >
                                  {tag}
                                  <button
                                    type="button"
                                    onClick={() => removeSdgTag(tag)}
                                    className="btn-close btn-close-white ms-1"
                                    style={{ fontSize: '0.5rem' }}
                                  />
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Tech Tags */}
                          <div className="col-md-4">
                            <label className="form-label fw-semibold">
                              Technology Tags
                            </label>
                            <div className="input-group mb-2">
                              <input
                                type="text"
                                value={newTechTag}
                                onChange={(e) => setNewTechTag(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTechTag())}
                                className="form-control"
                                placeholder="e.g., Python, React"
                              />
                              <button
                                type="button"
                                onClick={addTechTag}
                                className="btn btn-info"
                              >
                                <i className="bi bi-plus"></i>
                              </button>
                            </div>
                            <div className="d-flex flex-wrap gap-1">
                              {formData.tech_tags.map((tag, index) => (
                                <span
                                  key={index}
                                  className="badge bg-info d-inline-flex align-items-center"
                                >
                                  {tag}
                                  <button
                                    type="button"
                                    onClick={() => removeTechTag(tag)}
                                    className="btn-close btn-close-white ms-1"
                                    style={{ fontSize: '0.5rem' }}
                                  />
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      {/* File Upload */}
                      <div className="mt-4">
                        <h6 className="fw-semibold mb-3">
                          <i className="bi bi-paperclip text-secondary me-2"></i>
                          Attachments
                        </h6>
                        <div className="border rounded p-3">
                          <input
                            type="file"
                            multiple
                            onChange={handleFileUpload}
                            className="form-control"
                            accept=".pdf,.doc,.docx,.txt,.jpg,.jpeg,.png"
                          />
                          <div className="small text-muted mt-2">
                            Supported formats: PDF, DOC, DOCX, TXT, JPG, PNG (Max 10MB each)
                          </div>
                          
                          {formData.attachments.length > 0 && (
                            <div className="mt-3">
                              <h6 className="small fw-semibold">Uploaded Files:</h6>
                              <div className="list-group list-group-flush">
                                {formData.attachments.map((file, index) => (
                                  <div key={index} className="list-group-item d-flex justify-content-between align-items-center">
                                    <div>
                                      <i className="bi bi-file-earmark me-2"></i>
                                      {file.name}
                                      <span className="text-muted small ms-2">
                                        ({(file.size / 1024 / 1024).toFixed(2)} MB)
                                      </span>
                                    </div>
                                    <button
                                      type="button"
                                      onClick={() => removeFile(index)}
                                      className="btn btn-sm btn-outline-danger"
                                    >
                                      <i className="bi bi-trash"></i>
                                    </button>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 4: Review */}
                  {currentStep === 4 && (
                    <div className="fade-in">
                      <h5 className="fw-bold mb-4">
                        <i className="bi bi-check-circle text-primary me-2"></i>
                        Review & Submit
                      </h5>
                      
                      <div className="card border-0 bg-light">
                        <div className="card-body">
                          <h6 className="fw-semibold mb-3">Problem Statement Summary</h6>
                          
                          <div className="row g-3">
                            <div className="col-md-6">
                              <strong>Title:</strong>
                              <p>{formData.title || 'Not provided'}</p>
                            </div>
                            <div className="col-md-6">
                              <strong>Difficulty:</strong>
                              <p>{formData.difficulty || 'Not specified'}</p>
                            </div>
                            <div className="col-12">
                              <strong>Abstract:</strong>
                              <p>{formData.abstract || 'Not provided'}</p>
                            </div>
                            <div className="col-md-6">
                              <strong>Team Size:</strong>
                              <p>{formData.team_size_min} - {formData.team_size_max} members</p>
                            </div>
                            <div className="col-md-6">
                              <strong>Duration:</strong>
                              <p>{formData.estimated_duration || 'Not specified'}</p>
                            </div>
                            <div className="col-12">
                              <strong>Departments:</strong>
                              <p>
                                {formData.department_ids.length > 0 
                                  ? departments.filter(d => formData.department_ids.includes(d.id)).map(d => d.name).join(', ')
                                  : 'None selected'
                                }
                              </p>
                            </div>
                            <div className="col-12">
                              <strong>Attachments:</strong>
                              <p>{formData.attachments.length} file(s) uploaded</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="alert alert-info mt-3">
                        <i className="bi bi-info-circle me-2"></i>
                        <strong>Note:</strong> Your problem statement will be reviewed by an administrator before being published to students.
                      </div>
                    </div>
                  )}

                  {/* Navigation Buttons */}
                  <div className="d-flex justify-content-between align-items-center pt-4 border-top">
                    <button
                      type="button"
                      onClick={() => navigate('/faculty/dashboard')}
                      className="btn btn-outline-secondary"
                    >
                      <i className="bi bi-arrow-left me-2"></i>
                      Cancel
                    </button>
                    
                    <div className="d-flex gap-2">
                      {currentStep > 1 && (
                        <button
                          type="button"
                          onClick={prevStep}
                          className="btn btn-outline-primary"
                        >
                          <i className="bi bi-arrow-left me-2"></i>
                          Previous
                        </button>
                      )}
                      
                      {currentStep < 4 ? (
                        <button
                          type="button"
                          onClick={nextStep}
                          className="btn btn-primary"
                        >
                          Next
                          <i className="bi bi-arrow-right ms-2"></i>
                        </button>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={saveDraft}
                            disabled={saving}
                            className="btn btn-outline-primary"
                          >
                            {saving ? (
                              <>
                                <span className="spinner-border spinner-border-sm me-2"></span>
                                Saving...
                              </>
                            ) : (
                              <>
                                <i className="bi bi-save me-2"></i>
                                Save Draft
                              </>
                            )}
                          </button>
                          <button
                            type="submit"
                            disabled={loading}
                            className="btn btn-success"
                          >
                            {loading ? (
                              <>
                                <span className="spinner-border spinner-border-sm me-2"></span>
                                Submitting...
                              </>
                            ) : (
                              <>
                                <i className="bi bi-check-circle me-2"></i>
                                Submit Problem Statement
                              </>
                            )}
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateProblem; 