import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import apiService from '../../services/api';
import { Department } from '../../types';
import toast from 'react-hot-toast';

const CreateIdea: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [departments, setDepartments] = useState<Department[]>([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    abstract: '',
    description: '',
    department_ids: [] as number[],
    domain_tags: [] as string[],
    tech_tags: [] as string[]
  });

  const [newDomainTag, setNewDomainTag] = useState('');
  const [newTechTag, setNewTechTag] = useState('');

  useEffect(() => {
    const fetchDepartments = async () => {
      try {
        const response = await apiService.getDepartments();
        if (response.data) {
          setDepartments(response.data);
        }
      } catch (error) {
        console.error('Error fetching departments:', error);
      }
    };

    fetchDepartments();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await apiService.createStudentIdea(formData);
      toast.success('Idea submitted successfully!');
      navigate('/ideas');
    } catch (error) {
      console.error('Error submitting idea:', error);
      toast.error('Failed to submit idea. Please try again.');
    } finally {
      setLoading(false);
    }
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

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-bold text-gray-900">Submit New Project Idea</h1>
        <p className="mt-2 text-gray-600">
          Propose your own project idea. It will be reviewed by faculty members.
        </p>
      </div>

      {/* Form */}
      <div className="bg-white rounded-lg shadow">
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Project Title *
            </label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your project title"
            />
          </div>

          {/* Abstract */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Abstract *
            </label>
            <textarea
              required
              rows={3}
              value={formData.abstract}
              onChange={(e) => setFormData(prev => ({ ...prev, abstract: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Brief summary of your project idea"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Detailed Description *
            </label>
            <textarea
              required
              rows={6}
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Detailed description of your project idea, objectives, methodology, and expected outcomes"
            />
          </div>

          {/* Departments */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Relevant Departments *
            </label>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {departments.map(dept => (
                <label key={dept.id} className="flex items-center">
                  <input
                    type="checkbox"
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
                    }}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-700">{dept.name}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Domain Tags */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Domain Tags
            </label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                value={newDomainTag}
                onChange={(e) => setNewDomainTag(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addDomainTag())}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Add domain tag (e.g., AI, Healthcare, Education)"
              />
              <button
                type="button"
                onClick={addDomainTag}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                Add
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {formData.domain_tags.map((tag, index) => (
                <span
                  key={index}
                  className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800"
                >
                  {tag}
                  <button
                    type="button"
                    onClick={() => removeDomainTag(tag)}
                    className="ml-2 text-blue-600 hover:text-blue-800"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Tech Tags */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Technology Tags
            </label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                value={newTechTag}
                onChange={(e) => setNewTechTag(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTechTag())}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Add technology tag (e.g., Python, React, IoT)"
              />
              <button
                type="button"
                onClick={addTechTag}
                className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                Add
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {formData.tech_tags.map((tag, index) => (
                <span
                  key={index}
                  className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-green-100 text-green-800"
                >
                  {tag}
                  <button
                    type="button"
                    onClick={() => removeTechTag(tag)}
                    className="ml-2 text-green-600 hover:text-green-800"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-end space-x-4">
            <button
              type="button"
              onClick={() => navigate('/ideas')}
              className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
            >
              {loading ? 'Submitting...' : 'Submit Idea'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateIdea; 