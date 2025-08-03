import axios, { AxiosInstance, AxiosResponse } from 'axios';
import { 
  User, Student, Faculty, Department, ProblemStatement, 
  StudentLike, Team, TeamMember, StudentIdea, ProgressPhase,
  Submission, ReviewCommitteeMember, Notification, AuditLog,
  CSVImportLog, ApiResponse, PaginatedResponse, ProblemFilters,
  TeamFilters 
} from '../types';

// API Configuration
const API_BASE_URL = 'http://localhost:5000';

class ApiService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Add request interceptor to include auth token
    this.api.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('auth_token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Add response interceptor to handle auth errors
    this.api.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          localStorage.removeItem('auth_token');
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }

  // Authentication
  async login(): Promise<void> {
    window.location.href = `${API_BASE_URL}/auth/login/ms-sso`;
  }

  async checkAuth(): Promise<ApiResponse<User>> {
    const response = await this.api.get('/auth/me');
    return response.data;
  }

  // Departments
  async getDepartments(): Promise<ApiResponse<Department[]>> {
    const response = await this.api.get('/departments');
    return response.data;
  }

  // Problem Statements
  async getProblemStatements(filters?: ProblemFilters): Promise<ApiResponse<ProblemStatement[]>> {
    const params = new URLSearchParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          if (Array.isArray(value)) {
            value.forEach(v => params.append(key, v.toString()));
          } else {
            params.append(key, value.toString());
          }
        }
      });
    }
    
    const response = await this.api.get(`/problem-statements?${params.toString()}`);
    return response.data;
  }

  async getProblemStatement(id: number): Promise<ApiResponse<ProblemStatement>> {
    const response = await this.api.get(`/problem-statements/${id}`);
    return response.data;
  }

  async createProblemStatement(data: Partial<ProblemStatement>): Promise<ApiResponse<ProblemStatement>> {
    const response = await this.api.post('/problem-statements', data);
    return response.data;
  }

  async updateProblemStatement(id: number, data: Partial<ProblemStatement>): Promise<ApiResponse<ProblemStatement>> {
    const response = await this.api.put(`/problem-statements/${id}`, data);
    return response.data;
  }

  async approveProblemStatement(id: number): Promise<ApiResponse<ProblemStatement>> {
    const response = await this.api.post(`/problem-statements/${id}/approve`);
    return response.data;
  }

  async rejectProblemStatement(id: number, reason: string): Promise<ApiResponse<ProblemStatement>> {
    const response = await this.api.post(`/problem-statements/${id}/reject`, { reason });
    return response.data;
  }

  // Student Likes
  async likeProblemStatement(problemId: number): Promise<ApiResponse<StudentLike>> {
    const response = await this.api.post(`/problem-statements/${problemId}/like`);
    return response.data;
  }

  async unlikeProblemStatement(problemId: number): Promise<ApiResponse<void>> {
    const response = await this.api.delete(`/problem-statements/${problemId}/like`);
    return response.data;
  }

  async getStudentLikes(studentId: number): Promise<ApiResponse<StudentLike[]>> {
    const response = await this.api.get(`/students/${studentId}/likes`);
    return response.data;
  }

  // Teams
  async getTeams(filters?: TeamFilters): Promise<ApiResponse<Team[]>> {
    const params = new URLSearchParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          params.append(key, value.toString());
        }
      });
    }
    
    const response = await this.api.get(`/teams?${params.toString()}`);
    return response.data;
  }

  async getTeam(id: number): Promise<ApiResponse<Team>> {
    const response = await this.api.get(`/teams/${id}`);
    return response.data;
  }

  async createTeam(data: Partial<Team>): Promise<ApiResponse<Team>> {
    const response = await this.api.post('/teams', data);
    return response.data;
  }

  async updateTeam(id: number, data: Partial<Team>): Promise<ApiResponse<Team>> {
    const response = await this.api.put(`/teams/${id}`, data);
    return response.data;
  }

  async addTeamMember(teamId: number, studentId: number, role?: string): Promise<ApiResponse<TeamMember>> {
    const response = await this.api.post(`/teams/${teamId}/members`, { student_id: studentId, role });
    return response.data;
  }

  async removeTeamMember(teamId: number, studentId: number): Promise<ApiResponse<void>> {
    const response = await this.api.delete(`/teams/${teamId}/members/${studentId}`);
    return response.data;
  }

  // Students
  async getStudents(): Promise<ApiResponse<Student[]>> {
    const response = await this.api.get('/students');
    return response.data;
  }

  async getStudent(id: number): Promise<ApiResponse<Student>> {
    const response = await this.api.get(`/students/${id}`);
    return response.data;
  }

  async updateStudent(id: number, data: Partial<Student>): Promise<ApiResponse<Student>> {
    const response = await this.api.put(`/students/${id}`, data);
    return response.data;
  }

  // Student Ideas
  async getStudentIdeas(): Promise<ApiResponse<StudentIdea[]>> {
    const response = await this.api.get('/student-ideas');
    return response.data;
  }

  async getStudentIdea(id: number): Promise<ApiResponse<StudentIdea>> {
    const response = await this.api.get(`/student-ideas/${id}`);
    return response.data;
  }

  async createStudentIdea(data: Partial<StudentIdea>): Promise<ApiResponse<StudentIdea>> {
    const response = await this.api.post('/student-ideas', data);
    return response.data;
  }

  async updateStudentIdea(id: number, data: Partial<StudentIdea>): Promise<ApiResponse<StudentIdea>> {
    const response = await this.api.put(`/student-ideas/${id}`, data);
    return response.data;
  }

  async reviewStudentIdea(id: number, decision: string, comments?: string): Promise<ApiResponse<StudentIdea>> {
    const response = await this.api.post(`/student-ideas/${id}/review`, { decision, comments });
    return response.data;
  }

  // Progress Phases
  async getProgressPhases(problemId: number): Promise<ApiResponse<ProgressPhase[]>> {
    const response = await this.api.get(`/problems/${problemId}/phases`);
    return response.data;
  }

  async createProgressPhase(data: Partial<ProgressPhase>): Promise<ApiResponse<ProgressPhase>> {
    const response = await this.api.post('/progress-phases', data);
    return response.data;
  }

  async updateProgressPhase(id: number, data: Partial<ProgressPhase>): Promise<ApiResponse<ProgressPhase>> {
    const response = await this.api.put(`/progress-phases/${id}`, data);
    return response.data;
  }

  // Submissions
  async getSubmissions(teamId: number): Promise<ApiResponse<Submission[]>> {
    const response = await this.api.get(`/teams/${teamId}/submissions`);
    return response.data;
  }

  async createSubmission(teamId: number, phaseId: number, file: File, comments?: string): Promise<ApiResponse<Submission>> {
    const formData = new FormData();
    formData.append('file', file);
    if (comments) formData.append('comments', comments);

    const response = await this.api.post(`/teams/${teamId}/submissions`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  }

  async reviewSubmission(id: number, score: number, feedback: string): Promise<ApiResponse<Submission>> {
    const response = await this.api.post(`/submissions/${id}/review`, { score, feedback });
    return response.data;
  }

  // Notifications
  async getNotifications(): Promise<ApiResponse<Notification[]>> {
    const response = await this.api.get('/notifications');
    return response.data;
  }

  async markNotificationAsRead(id: number): Promise<ApiResponse<Notification>> {
    const response = await this.api.post(`/notifications/${id}/read`);
    return response.data;
  }

  // Audit Logs
  async getAuditLogs(): Promise<ApiResponse<AuditLog[]>> {
    const response = await this.api.get('/audit-logs');
    return response.data;
  }

  // CSV Import
  async importCSV(file: File, importType: string): Promise<ApiResponse<CSVImportLog>> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('import_type', importType);

    const response = await this.api.post('/import/csv', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  }
}

export const apiService = new ApiService();
export default apiService; 