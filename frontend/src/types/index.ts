// User Types
export interface User {
  id: number;
  name: string;
  email: string;
  phone?: string;
  department_id?: number;
  role: 'student' | 'faculty' | 'admin';
  roles: string[];
  ms_sso_id?: string;
  department?: string;
  student_id?: string;
  faculty_id?: string;
  extra?: any;
  created_at?: string;
  updated_at?: string;
  deleted_at?: string;
  retention_policy?: string;
}

export interface Student {
  id: number;
  user_id: number;
  department_id: number;
  interests: string[];
  skills: string[];
  year: number;
  responses?: any;
  extra?: any;
  created_at: string;
  updated_at: string;
  deleted_at?: string;
  retention_policy?: string;
  user?: User;
}

export interface Faculty {
  id: number;
  user_id: number;
  department_id: number;
  roles: string[];
  overload_count: number;
  responses?: any;
  extra?: any;
  created_at: string;
  updated_at: string;
  deleted_at?: string;
  retention_policy?: string;
  user?: User;
}

// Department Types
export interface Department {
  id: number;
  name: string;
  code: string;
  created_at: string;
  updated_at: string;
}

// Problem Statement Types
export interface ProblemStatement {
  id: number;
  title: string;
  abstract?: string;
  description?: string;
  department_ids: number[];
  domain_tags: string[];
  sdg_tags: string[];
  tech_tags: string[];
  difficulty?: string;
  team_size_min: number;
  team_size_max: number;
  max_teams: number;
  curator_id: number;
  status: 'pending_approval' | 'approved' | 'rejected';
  approved_by?: number;
  approved_at?: string;
  rejection_reason?: string;
  current_teams: number;
  likes_count: number;
  meta?: any;
  created_at: string;
  updated_at: string;
  deleted_at?: string;
  retention_policy?: string;
  curator?: User;
  departments?: Department[];
}

// Student Like Types
export interface StudentLike {
  id: number;
  student_id: number;
  problem_id: number;
  created_at: string;
  student?: Student;
  problem?: ProblemStatement;
}

// Team Types
export interface Team {
  id: number;
  name: string;
  problem_id: number;
  faculty_id: number;
  lead_id?: number;
  status: 'active' | 'completed' | 'inactive';
  max_members: number;
  current_members: number;
  extra?: any;
  created_at: string;
  updated_at: string;
  deleted_at?: string;
  retention_policy?: string;
  problem?: ProblemStatement;
  faculty?: User;
  lead?: Student;
}

export interface TeamMember {
  id: number;
  team_id: number;
  student_id: number;
  role: 'lead' | 'member';
  joined_at: string;
  team?: Team;
  student?: Student;
}

// Student Idea Types
export interface StudentIdea {
  id: number;
  student_id: number;
  title: string;
  abstract?: string;
  description?: string;
  department_ids: number[];
  domain_tags: string[];
  tech_tags: string[];
  status: 'pending_review' | 'approved' | 'rejected';
  reviewer_ids: number[];
  review_comments?: any;
  final_decision?: string;
  final_decision_by?: number;
  final_decision_at?: string;
  rejection_reason?: string;
  meta?: any;
  created_at: string;
  updated_at: string;
  deleted_at?: string;
  retention_policy?: string;
  student?: Student;
  reviewers?: User[];
  final_decision_by_user?: User;
}

// Progress Phase Types
export interface ProgressPhase {
  id: number;
  problem_id: number;
  name: string;
  description?: string;
  deadline?: string;
  weight: number;
  status: 'active' | 'completed' | 'inactive';
  created_at: string;
  updated_at: string;
  problem?: ProblemStatement;
}

// Submission Types
export interface Submission {
  id: number;
  team_id: number;
  phase_id: number;
  file_path?: string;
  file_name?: string;
  file_size?: number;
  comments?: string;
  score?: number;
  feedback?: string;
  reviewed_by?: number;
  reviewed_at?: string;
  status: 'submitted' | 'reviewed' | 'late';
  submitted_at: string;
  created_at: string;
  updated_at: string;
  team?: Team;
  phase?: ProgressPhase;
  reviewer?: User;
}

// Review Committee Types
export interface ReviewCommitteeMember {
  id: number;
  user_id: number;
  department_id: number;
  role: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  user?: User;
  department?: Department;
}

// Notification Types
export interface Notification {
  id: number;
  user_id: number;
  type: string;
  title: string;
  message: string;
  channel: 'email' | 'teams' | 'in_app';
  status: 'pending' | 'sent' | 'failed';
  response?: any;
  sent_at?: string;
  read_at?: string;
  extra?: any;
  created_at: string;
  user?: User;
}

// Audit Log Types
export interface AuditLog {
  id: number;
  user_id: number;
  action: string;
  entity_type: string;
  entity_id: number;
  details?: any;
  ip_address?: string;
  user_agent?: string;
  timestamp: string;
  user?: User;
}

// CSV Import Log Types
export interface CSVImportLog {
  id: number;
  file_name: string;
  import_type: string;
  status: 'success' | 'failed' | 'partial';
  imported_by: number;
  imported_at: string;
  error_log?: any;
  success_count: number;
  error_count: number;
  importer?: User;
}

// API Response Types
export interface ApiResponse<T> {
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  per_page: number;
  total_pages: number;
}

// Authentication Types
export interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: () => void;
  logout: () => void;
  checkAuth: () => Promise<void>;
  setUser: (user: User | null) => void;
}

// Filter Types
export interface ProblemFilters {
  department_ids?: number[];
  domain_tags?: string[];
  tech_tags?: string[];
  difficulty?: string;
  status?: string;
  search?: string;
}

export interface TeamFilters {
  problem_id?: number;
  faculty_id?: number;
  status?: string;
  search?: string;
} 