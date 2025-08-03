from flask import Blueprint, request, jsonify, redirect
from functools import wraps
from datetime import datetime, timedelta
import jwt
from config import Config
from db import db
from models import (
    User, Student, Faculty, Department, ProblemStatement, StudentLike,
    Team, TeamMember, StudentIdea, ProgressPhase, Submission,
    ReviewCommitteeMember, Notification, AuditLog, CSVImportLog
)

# Create blueprints
api_bp = Blueprint('api', __name__, url_prefix='/api')
auth_bp = Blueprint('auth', __name__, url_prefix='/auth')

# JWT decorator
def jwt_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        auth_header = request.headers.get('Authorization', None)
        if not auth_header or not auth_header.startswith('Bearer '):
            return jsonify({'error': 'Missing or invalid Authorization header'}), 401
        token = auth_header.split(' ')[1]
        try:
            payload = jwt.decode(token, Config.JWT_SECRET, algorithms=[Config.JWT_ALGORITHM])
            request.user = payload
        except jwt.ExpiredSignatureError:
            return jsonify({'error': 'Token expired'}), 401
        except jwt.InvalidTokenError:
            return jsonify({'error': 'Invalid token'}), 401
        return f(*args, **kwargs)
    return decorated

def role_required(*roles):
    def decorator(f):
        @wraps(f)
        def decorated(*args, **kwargs):
            user = getattr(request, 'user', None)
            if not user or user.get('role') not in roles:
                return jsonify({'error': 'Insufficient permissions'}), 403
            return f(*args, **kwargs)
        return decorated
    return decorator

# Authentication routes
@auth_bp.route('/login/ms-sso')
def login():
    """Redirect to Microsoft SSO"""
    import msal
    msal_app = msal.ConfidentialClientApplication(
        Config.MS_CLIENT_ID,
        authority=Config.MS_AUTHORITY,
        client_credential=Config.MS_CLIENT_SECRET
    )
    auth_url = msal_app.get_authorization_request_url(
        scopes=Config.MS_SCOPE,
        redirect_uri=request.host_url.rstrip('/') + Config.MS_REDIRECT_PATH
    )
    return redirect(auth_url)

@auth_bp.route('/callback', methods=['GET'])
def callback():
    """Handle Microsoft SSO callback"""
    import msal
    code = request.args.get('code')
    if not code:
        return jsonify({'error': 'No code provided'}), 400
    
    msal_app = msal.ConfidentialClientApplication(
        Config.MS_CLIENT_ID,
        authority=Config.MS_AUTHORITY,
        client_credential=Config.MS_CLIENT_SECRET
    )
    
    result = msal_app.acquire_token_by_authorization_code(
        code,
        scopes=Config.MS_SCOPE,
        redirect_uri=request.host_url.rstrip('/') + Config.MS_REDIRECT_PATH
    )
    
    if 'id_token_claims' not in result:
        return jsonify({'error': 'Failed to authenticate with Microsoft', 'details': result}), 400
    
    claims = result['id_token_claims']
    email = claims.get('preferred_username') or claims.get('email')
    name = claims.get('name')
    ms_sso_id = claims.get('oid')
    
    # Find or create user
    user = User.query.filter_by(email=email).first()
    if not user:
        user = User(name=name, email=email, ms_sso_id=ms_sso_id, role='student')
        db.session.add(user)
        db.session.commit()
    
    # Issue JWT
    payload = {
        'sub': user.id,
        'email': user.email,
        'role': user.role,
        'exp': datetime.utcnow() + timedelta(seconds=Config.JWT_EXP_DELTA_SECONDS)
    }
    token = jwt.encode(payload, Config.JWT_SECRET, algorithm=Config.JWT_ALGORITHM)
    
    # Redirect to frontend with token
    frontend_url = 'http://localhost:5173'
    return redirect(f'{frontend_url}?token={token}')

@auth_bp.route('/me', methods=['GET'])
@jwt_required
def me():
    """Get current user info"""
    user_id = request.user['sub']
    user = User.query.get(user_id)
    if not user:
        return jsonify({'error': 'User not found'}), 404
    return jsonify({'id': user.id, 'name': user.name, 'email': user.email, 'role': user.role})

# Department routes
@api_bp.route('/departments', methods=['GET'])
@jwt_required
def get_departments():
    """Get all departments"""
    departments = Department.query.all()
    return jsonify({
        'data': [{
            'id': dept.id,
            'name': dept.name,
            'code': dept.code,
            'created_at': dept.created_at.isoformat() if dept.created_at else None,
            'updated_at': dept.updated_at.isoformat() if dept.updated_at else None
        } for dept in departments]
    })

# Problem Statement routes
@api_bp.route('/problem-statements', methods=['GET'])
@jwt_required
def get_problem_statements():
    """Get problem statements with filters"""
    status = request.args.get('status')
    department_ids = request.args.getlist('department_ids')
    
    query = ProblemStatement.query
    
    if status:
        query = query.filter(ProblemStatement.status == status)
    
    if department_ids:
        # Filter by department IDs (assuming department_ids is an array)
        # This is a simplified version - you might need to adjust based on your DB setup
        pass
    
    problems = query.all()
    return jsonify({
        'data': [{
            'id': p.id,
            'title': p.title,
            'abstract': p.abstract,
            'description': p.description,
            'department_ids': p.department_ids,
            'domain_tags': p.domain_tags,
            'sdg_tags': p.sdg_tags,
            'tech_tags': p.tech_tags,
            'difficulty': p.difficulty,
            'team_size_min': p.team_size_min,
            'team_size_max': p.team_size_max,
            'max_teams': p.max_teams,
            'curator_id': p.curator_id,
            'status': p.status,
            'current_teams': p.current_teams,
            'likes_count': p.likes_count,
            'created_at': p.created_at.isoformat() if p.created_at else None,
            'updated_at': p.updated_at.isoformat() if p.updated_at else None
        } for p in problems]
    })

@api_bp.route('/problem-statements/<int:problem_id>', methods=['GET'])
@jwt_required
def get_problem_statement(problem_id):
    """Get a specific problem statement"""
    problem = ProblemStatement.query.get(problem_id)
    if not problem:
        return jsonify({'error': 'Problem statement not found'}), 404
    
    return jsonify({
        'data': {
            'id': problem.id,
            'title': problem.title,
            'abstract': problem.abstract,
            'description': problem.description,
            'department_ids': problem.department_ids,
            'domain_tags': problem.domain_tags,
            'sdg_tags': problem.sdg_tags,
            'tech_tags': problem.tech_tags,
            'difficulty': problem.difficulty,
            'team_size_min': problem.team_size_min,
            'team_size_max': problem.team_size_max,
            'max_teams': problem.max_teams,
            'curator_id': problem.curator_id,
            'status': problem.status,
            'current_teams': problem.current_teams,
            'likes_count': problem.likes_count,
            'created_at': problem.created_at.isoformat() if problem.created_at else None,
            'updated_at': problem.updated_at.isoformat() if problem.updated_at else None
        }
    })

@api_bp.route('/problem-statements', methods=['POST'])
@jwt_required
@role_required('faculty', 'admin')
def create_problem_statement():
    """Create a new problem statement"""
    data = request.get_json()
    
    # Get current user as faculty
    user_id = request.user['sub']
    faculty = Faculty.query.filter_by(user_id=user_id).first()
    if not faculty:
        return jsonify({'error': 'Faculty not found'}), 404
    
    problem = ProblemStatement(
        title=data['title'],
        abstract=data.get('abstract'),
        description=data.get('description'),
        department_ids=data.get('department_ids', []),
        domain_tags=data.get('domain_tags', []),
        sdg_tags=data.get('sdg_tags', []),
        tech_tags=data.get('tech_tags', []),
        difficulty=data.get('difficulty'),
        team_size_min=data.get('team_size_min', 1),
        team_size_max=data.get('team_size_max', 5),
        max_teams=data.get('max_teams', 1),
        curator_id=faculty.id,
        status='pending_approval',
        current_teams=0,
        likes_count=0
    )
    
    db.session.add(problem)
    db.session.commit()
    
    return jsonify({
        'data': {
            'id': problem.id,
            'title': problem.title,
            'status': problem.status
        }
    }), 201

# Student Like routes
@api_bp.route('/problem-statements/<int:problem_id>/like', methods=['POST'])
@jwt_required
@role_required('student')
def like_problem_statement(problem_id):
    """Like a problem statement"""
    user_id = request.user['sub']
    student = Student.query.filter_by(user_id=user_id).first()
    if not student:
        return jsonify({'error': 'Student not found'}), 404
    
    # Check if already liked
    existing_like = StudentLike.query.filter_by(
        student_id=student.id, 
        problem_id=problem_id
    ).first()
    
    if existing_like:
        return jsonify({'error': 'Already liked this problem'}), 400
    
    like = StudentLike(
        student_id=student.id,
        problem_id=problem_id
    )
    
    # Update likes count
    problem = ProblemStatement.query.get(problem_id)
    if problem:
        problem.likes_count += 1
    
    db.session.add(like)
    db.session.commit()
    
    return jsonify({'message': 'Problem liked successfully'})

@api_bp.route('/problem-statements/<int:problem_id>/like', methods=['DELETE'])
@jwt_required
@role_required('student')
def unlike_problem_statement(problem_id):
    """Unlike a problem statement"""
    user_id = request.user['sub']
    student = Student.query.filter_by(user_id=user_id).first()
    if not student:
        return jsonify({'error': 'Student not found'}), 404
    
    like = StudentLike.query.filter_by(
        student_id=student.id, 
        problem_id=problem_id
    ).first()
    
    if not like:
        return jsonify({'error': 'Not liked this problem'}), 400
    
    # Update likes count
    problem = ProblemStatement.query.get(problem_id)
    if problem and problem.likes_count > 0:
        problem.likes_count -= 1
    
    db.session.delete(like)
    db.session.commit()
    
    return jsonify({'message': 'Problem unliked successfully'})

# Student Idea routes
@api_bp.route('/student-ideas', methods=['GET'])
@jwt_required
def get_student_ideas():
    """Get student ideas"""
    user_id = request.user['sub']
    user = User.query.get(user_id)
    
    if user.role == 'student':
        # Get own ideas
        student = Student.query.filter_by(user_id=user_id).first()
        if not student:
            return jsonify({'error': 'Student not found'}), 404
        
        ideas = StudentIdea.query.filter_by(student_id=student.id).all()
    else:
        # Faculty/Admin can see all ideas
        ideas = StudentIdea.query.all()
    
    return jsonify({
        'data': [{
            'id': idea.id,
            'title': idea.title,
            'abstract': idea.abstract,
            'description': idea.description,
            'department_ids': idea.department_ids,
            'domain_tags': idea.domain_tags,
            'tech_tags': idea.tech_tags,
            'status': idea.status,
            'created_at': idea.created_at.isoformat() if idea.created_at else None,
            'updated_at': idea.updated_at.isoformat() if idea.updated_at else None
        } for idea in ideas]
    })

@api_bp.route('/student-ideas', methods=['POST'])
@jwt_required
@role_required('student')
def create_student_idea():
    """Create a new student idea"""
    data = request.get_json()
    user_id = request.user['sub']
    student = Student.query.filter_by(user_id=user_id).first()
    
    if not student:
        return jsonify({'error': 'Student not found'}), 404
    
    idea = StudentIdea(
        student_id=student.id,
        title=data['title'],
        abstract=data.get('abstract'),
        description=data.get('description'),
        department_ids=data.get('department_ids', []),
        domain_tags=data.get('domain_tags', []),
        tech_tags=data.get('tech_tags', []),
        status='pending_review',
        reviewer_ids=[]
    )
    
    db.session.add(idea)
    db.session.commit()
    
    return jsonify({
        'data': {
            'id': idea.id,
            'title': idea.title,
            'status': idea.status
        }
    }), 201

# Team routes
@api_bp.route('/teams', methods=['GET'])
@jwt_required
def get_teams():
    """Get teams"""
    user_id = request.user['sub']
    user = User.query.get(user_id)
    
    if user.role == 'student':
        # Get teams where student is a member
        student = Student.query.filter_by(user_id=user_id).first()
        if not student:
            return jsonify({'error': 'Student not found'}), 404
        
        team_memberships = TeamMember.query.filter_by(student_id=student.id).all()
        team_ids = [tm.team_id for tm in team_memberships]
        teams = Team.query.filter(Team.id.in_(team_ids)).all()
    else:
        # Faculty/Admin can see all teams
        teams = Team.query.all()
    
    return jsonify({
        'data': [{
            'id': team.id,
            'name': team.name,
            'problem_id': team.problem_id,
            'faculty_id': team.faculty_id,
            'lead_id': team.lead_id,
            'status': team.status,
            'max_members': team.max_members,
            'current_members': team.current_members,
            'created_at': team.created_at.isoformat() if team.created_at else None,
            'updated_at': team.updated_at.isoformat() if team.updated_at else None
        } for team in teams]
    })

@api_bp.route('/teams', methods=['POST'])
@jwt_required
@role_required('faculty', 'admin')
def create_team():
    """Create a new team"""
    data = request.get_json()
    user_id = request.user['sub']
    faculty = Faculty.query.filter_by(user_id=user_id).first()
    
    if not faculty:
        return jsonify({'error': 'Faculty not found'}), 404
    
    team = Team(
        name=data['name'],
        problem_id=data['problem_id'],
        faculty_id=faculty.id,
        status='active',
        max_members=data.get('max_members', 5),
        current_members=0
    )
    
    db.session.add(team)
    db.session.commit()
    
    return jsonify({
        'data': {
            'id': team.id,
            'name': team.name,
            'status': team.status
        }
    }), 201

# Students routes
@api_bp.route('/students', methods=['GET'])
@jwt_required
@role_required('faculty', 'admin')
def get_students():
    """Get all students"""
    students = Student.query.all()
    return jsonify({
        'data': [{
            'id': student.id,
            'user_id': student.user_id,
            'department_id': student.department_id,
            'interests': student.interests,
            'skills': student.skills,
            'year': student.year,
            'user': {
                'name': student.user.name,
                'email': student.user.email
            } if student.user else None
        } for student in students]
    })

# Register blueprints
def init_app(app):
    app.register_blueprint(auth_bp)
    app.register_blueprint(api_bp) 