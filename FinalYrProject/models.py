from db import db
from sqlalchemy import Column, Integer, String, ForeignKey, DateTime, Boolean, Text, JSON, ARRAY
from sqlalchemy.sql import func

class Department(db.Model):
    __tablename__ = 'department'
    id = Column(Integer, primary_key=True)
    name = Column(String, nullable=False)
    code = Column(String, nullable=False, unique=True)
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, onupdate=func.now())

class User(db.Model):
    __tablename__ = 'user'
    id = Column(Integer, primary_key=True)
    name = Column(String, nullable=False)
    email = Column(String, nullable=False, unique=True)
    phone = Column(String)
    department_id = Column(Integer, ForeignKey('department.id'))
    role = Column(String, nullable=False)  # student, faculty, admin
    roles = Column(ARRAY(String))  # For faculty: ["reviewer", "mentor", "dept_head", "curator"]
    ms_sso_id = Column(String, unique=True)
    extra = Column(JSON)
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, onupdate=func.now())
    deleted_at = Column(DateTime)
    retention_policy = Column(String)

class Student(db.Model):
    __tablename__ = 'student'
    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey('user.id'))
    department_id = Column(Integer, ForeignKey('department.id'))
    interests = Column(ARRAY(String))  # ["AI", "Robotics", "Healthcare"]
    skills = Column(ARRAY(String))  # ["Python", "React", "Machine Learning"]
    year = Column(Integer)  # 3rd year, 4th year
    responses = Column(JSON)  # Dynamic form responses
    extra = Column(JSON)
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, onupdate=func.now())
    deleted_at = Column(DateTime)
    retention_policy = Column(String)

class Faculty(db.Model):
    __tablename__ = 'faculty'
    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey('user.id'))
    department_id = Column(Integer, ForeignKey('department.id'))
    roles = Column(ARRAY(String))  # ["reviewer", "mentor", "dept_head", "curator"]
    overload_count = Column(Integer, default=0)
    responses = Column(JSON)
    extra = Column(JSON)
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, onupdate=func.now())
    deleted_at = Column(DateTime)
    retention_policy = Column(String)

class ProblemStatement(db.Model):
    __tablename__ = 'problem_statement'
    id = Column(Integer, primary_key=True)
    title = Column(String, nullable=False)
    abstract = Column(Text)
    description = Column(Text)
    department_ids = Column(ARRAY(Integer))  # Multiple departments
    domain_tags = Column(ARRAY(String))  # ["AI", "Healthcare", "Education"]
    sdg_tags = Column(ARRAY(String))  # ["SDG3", "SDG4", "SDG9"]
    tech_tags = Column(ARRAY(String))  # ["Python", "React", "IoT"]
    difficulty = Column(String)  # Easy, Medium, Hard
    team_size_min = Column(Integer, default=2)
    team_size_max = Column(Integer, default=4)
    max_teams = Column(Integer, default=5)
    curator_id = Column(Integer, ForeignKey('user.id'))  # Faculty who created
    status = Column(String, default='pending_approval')  # pending_approval, approved, rejected
    approved_by = Column(Integer, ForeignKey('user.id'))
    approved_at = Column(DateTime)
    rejection_reason = Column(Text)
    current_teams = Column(Integer, default=0)
    likes_count = Column(Integer, default=0)
    meta = Column(JSON)
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, onupdate=func.now())
    deleted_at = Column(DateTime)
    retention_policy = Column(String)

class StudentLike(db.Model):
    __tablename__ = 'student_like'
    id = Column(Integer, primary_key=True)
    student_id = Column(Integer, ForeignKey('student.id'))
    problem_id = Column(Integer, ForeignKey('problem_statement.id'))
    created_at = Column(DateTime, server_default=func.now())

class Team(db.Model):
    __tablename__ = 'team'
    id = Column(Integer, primary_key=True)
    name = Column(String, nullable=False)
    problem_id = Column(Integer, ForeignKey('problem_statement.id'))
    faculty_id = Column(Integer, ForeignKey('user.id'))  # Mentor
    lead_id = Column(Integer, ForeignKey('student.id'))
    status = Column(String, default='active')  # active, completed, inactive
    max_members = Column(Integer, default=4)
    current_members = Column(Integer, default=0)
    extra = Column(JSON)
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, onupdate=func.now())
    deleted_at = Column(DateTime)
    retention_policy = Column(String)

class TeamMember(db.Model):
    __tablename__ = 'team_member'
    id = Column(Integer, primary_key=True)
    team_id = Column(Integer, ForeignKey('team.id'))
    student_id = Column(Integer, ForeignKey('student.id'))
    role = Column(String, default='member')  # lead, member
    joined_at = Column(DateTime, server_default=func.now())

class StudentIdea(db.Model):
    __tablename__ = 'student_idea'
    id = Column(Integer, primary_key=True)
    student_id = Column(Integer, ForeignKey('student.id'))
    title = Column(String, nullable=False)
    abstract = Column(Text)
    description = Column(Text)
    department_ids = Column(ARRAY(Integer))
    domain_tags = Column(ARRAY(String))
    tech_tags = Column(ARRAY(String))
    status = Column(String, default='pending_review')  # pending_review, approved, rejected
    reviewer_ids = Column(ARRAY(Integer))  # Faculty reviewers
    review_comments = Column(JSON)  # {reviewer_id: {comment, score, decision}}
    final_decision = Column(String)  # approved, rejected, needs_revision
    final_decision_by = Column(Integer, ForeignKey('user.id'))
    final_decision_at = Column(DateTime)
    rejection_reason = Column(Text)
    meta = Column(JSON)
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, onupdate=func.now())
    deleted_at = Column(DateTime)
    retention_policy = Column(String)

class ReviewCommitteeMember(db.Model):
    __tablename__ = 'review_committee_member'
    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey('user.id'))
    department_id = Column(Integer, ForeignKey('department.id'))
    role = Column(String)  # primary, secondary, chair
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, onupdate=func.now())

class ProgressPhase(db.Model):
    __tablename__ = 'progress_phase'
    id = Column(Integer, primary_key=True)
    problem_id = Column(Integer, ForeignKey('problem_statement.id'))
    name = Column(String, nullable=False)  # "Phase 1: Requirements", "Phase 2: Design"
    description = Column(Text)
    deadline = Column(DateTime)
    weight = Column(Integer, default=25)  # Percentage weight for final grade
    status = Column(String, default='active')  # active, completed, inactive
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, onupdate=func.now())

class Submission(db.Model):
    __tablename__ = 'submission'
    id = Column(Integer, primary_key=True)
    team_id = Column(Integer, ForeignKey('team.id'))
    phase_id = Column(Integer, ForeignKey('progress_phase.id'))
    file_path = Column(String)
    file_name = Column(String)
    file_size = Column(Integer)
    comments = Column(Text)
    score = Column(Integer)  # 0-100
    feedback = Column(Text)
    reviewed_by = Column(Integer, ForeignKey('user.id'))
    reviewed_at = Column(DateTime)
    status = Column(String, default='submitted')  # submitted, reviewed, late
    submitted_at = Column(DateTime, server_default=func.now())
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, onupdate=func.now())

class Notification(db.Model):
    __tablename__ = 'notification'
    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey('user.id'))
    type = Column(String)  # team_assigned, feedback_received, deadline_reminder
    title = Column(String)
    message = Column(Text)
    channel = Column(String)  # email, teams, in_app
    status = Column(String, default='pending')  # pending, sent, failed
    response = Column(JSON)
    sent_at = Column(DateTime)
    read_at = Column(DateTime)
    extra = Column(JSON)
    created_at = Column(DateTime, server_default=func.now())

class AuditLog(db.Model):
    __tablename__ = 'audit_log'
    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey('user.id'))
    action = Column(String)
    entity_type = Column(String)
    entity_id = Column(Integer)
    details = Column(JSON)
    ip_address = Column(String)
    user_agent = Column(String)
    timestamp = Column(DateTime, server_default=func.now())

class CSVImportLog(db.Model):
    __tablename__ = 'csv_import_log'
    id = Column(Integer, primary_key=True)
    file_name = Column(String)
    import_type = Column(String)  # students, faculty, problems
    status = Column(String)  # success, failed, partial
    imported_by = Column(Integer, ForeignKey('user.id'))
    imported_at = Column(DateTime, server_default=func.now())
    error_log = Column(JSON)
    success_count = Column(Integer, default=0)
    error_count = Column(Integer, default=0) 