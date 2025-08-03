from app import app, db
from models import Department, User, Faculty, Student, ProblemStatement, ReviewCommitteeMember
from datetime import datetime
import json

def seed_departments():
    """Seed departments"""
    departments = [
        {
            'name': 'Computer Science & Engineering',
            'code': 'CSE'
        },
        {
            'name': 'Information Technology',
            'code': 'IT'
        },
        {
            'name': 'Electronics & Communication',
            'code': 'ECE'
        },
        {
            'name': 'Mechanical Engineering',
            'code': 'MECH'
        },
        {
            'name': 'Civil Engineering',
            'code': 'CIVIL'
        }
    ]
    
    for dept_data in departments:
        # Check if department already exists
        existing = Department.query.filter_by(code=dept_data['code']).first()
        if not existing:
            dept = Department(**dept_data)
            db.session.add(dept)
    
    db.session.commit()
    print("✅ Departments seeded successfully")

def seed_users():
    """Seed users with different roles"""
    # Get departments
    cse_dept = Department.query.filter_by(code='CSE').first()
    it_dept = Department.query.filter_by(code='IT').first()
    ece_dept = Department.query.filter_by(code='ECE').first()
    
    # Admin user
    admin = User.query.filter_by(email='admin@institution.edu').first()
    if not admin:
        admin = User(
            name='System Administrator',
            email='admin@institution.edu',
            role='admin',
            department_id=cse_dept.id,
            roles=['admin'],
            ms_sso_id='admin-123'
        )
        db.session.add(admin)
        db.session.flush()  # Get the ID
    
    # Faculty users - create User first, then Faculty
    faculty_data = [
        {
            'name': 'Dr. Sarah Johnson',
            'email': 'sarah.johnson@institution.edu',
            'department_id': cse_dept.id,
            'roles': ['faculty', 'reviewer'],
            'ms_sso_id': 'faculty-001'
        },
        {
            'name': 'Prof. Michael Chen',
            'email': 'michael.chen@institution.edu',
            'department_id': it_dept.id,
            'roles': ['faculty', 'department_head'],
            'ms_sso_id': 'faculty-002'
        },
        {
            'name': 'Dr. Emily Rodriguez',
            'email': 'emily.rodriguez@institution.edu',
            'department_id': ece_dept.id,
            'roles': ['faculty', 'reviewer', 'mentor'],
            'ms_sso_id': 'faculty-003'
        }
    ]
    
    for data in faculty_data:
        # Check if user already exists
        user = User.query.filter_by(email=data['email']).first()
        if not user:
            # Create User record
            user = User(
                name=data['name'],
                email=data['email'],
                role='faculty',
                department_id=data['department_id'],
                roles=data['roles'],
                ms_sso_id=data['ms_sso_id']
            )
            db.session.add(user)
            db.session.flush()  # Get the user ID
            
            # Create Faculty record
            faculty = Faculty(
                user_id=user.id,
                department_id=data['department_id'],
                roles=data['roles']
            )
            db.session.add(faculty)
    
    # Student users - create User first, then Student
    student_data = [
        {
            'name': 'Alex Thompson',
            'email': 'alex.thompson@student.institution.edu',
            'department_id': cse_dept.id,
            'year': 4,
            'interests': ['Machine Learning', 'Web Development', 'Data Science'],
            'skills': ['Python', 'JavaScript', 'SQL'],
            'ms_sso_id': 'student-001'
        },
        {
            'name': 'Priya Patel',
            'email': 'priya.patel@student.institution.edu',
            'department_id': it_dept.id,
            'year': 4,
            'interests': ['Cybersecurity', 'Cloud Computing', 'Mobile Development'],
            'skills': ['Java', 'React Native', 'AWS'],
            'ms_sso_id': 'student-002'
        },
        {
            'name': 'David Kim',
            'email': 'david.kim@student.institution.edu',
            'department_id': ece_dept.id,
            'year': 4,
            'interests': ['IoT', 'Embedded Systems', 'Signal Processing'],
            'skills': ['C++', 'Arduino', 'MATLAB'],
            'ms_sso_id': 'student-003'
        },
        {
            'name': 'Maria Garcia',
            'email': 'maria.garcia@student.institution.edu',
            'department_id': cse_dept.id,
            'year': 4,
            'interests': ['Artificial Intelligence', 'Computer Vision', 'Robotics'],
            'skills': ['Python', 'TensorFlow', 'OpenCV'],
            'ms_sso_id': 'student-004'
        }
    ]
    
    for data in student_data:
        # Check if user already exists
        user = User.query.filter_by(email=data['email']).first()
        if not user:
            # Create User record
            user = User(
                name=data['name'],
                email=data['email'],
                role='student',
                department_id=data['department_id'],
                roles=['student'],
                ms_sso_id=data['ms_sso_id']
            )
            db.session.add(user)
            db.session.flush()  # Get the user ID
            
            # Create Student record
            student = Student(
                user_id=user.id,
                department_id=data['department_id'],
                year=data['year'],
                interests=data['interests'],
                skills=data['skills']
            )
            db.session.add(student)
    
    db.session.commit()
    print("✅ Users seeded successfully")

def seed_problem_statements():
    """Seed problem statements"""
    # Get departments and faculty
    cse_dept = Department.query.filter_by(code='CSE').first()
    it_dept = Department.query.filter_by(code='IT').first()
    ece_dept = Department.query.filter_by(code='ECE').first()
    
    # Get faculty by finding the user first
    sarah_user = User.query.filter_by(email='sarah.johnson@institution.edu').first()
    faculty = Faculty.query.filter_by(user_id=sarah_user.id).first()
    
    problems = [
        {
            'title': 'Smart Campus Navigation System',
            'description': 'Develop an AI-powered navigation system for campus that provides real-time directions, crowd monitoring, and accessibility features.',
            'department_ids': [cse_dept.id, it_dept.id],
            'domain_tags': ['Smart Cities', 'AI/ML', 'IoT'],
            'sdg_tags': ['SDG 11', 'SDG 9'],
            'tech_tags': ['Python', 'TensorFlow', 'React', 'Node.js'],
            'team_size_min': 3,
            'team_size_max': 5,
            'max_teams': 2,
            'curator_id': faculty.id,
            'status': 'approved',
            'approved_by': faculty.id,
            'approved_at': datetime.utcnow(),
            'likes_count': 0
        },
        {
            'title': 'Blockchain-based Academic Credential Verification',
            'description': 'Create a decentralized system for verifying academic credentials using blockchain technology to prevent fraud and streamline verification processes.',
            'department_ids': [it_dept.id],
            'domain_tags': ['Blockchain', 'Education', 'Security'],
            'sdg_tags': ['SDG 4', 'SDG 16'],
            'tech_tags': ['Solidity', 'Web3.js', 'React', 'IPFS'],
            'team_size_min': 2,
            'team_size_max': 4,
            'max_teams': 1,
            'curator_id': faculty.id,
            'status': 'approved',
            'approved_by': faculty.id,
            'approved_at': datetime.utcnow(),
            'likes_count': 0
        },
        {
            'title': 'IoT-based Smart Agriculture Monitoring System',
            'description': 'Design and implement a comprehensive IoT system for monitoring soil moisture, temperature, and crop health with automated irrigation control.',
            'department_ids': [ece_dept.id, cse_dept.id],
            'domain_tags': ['IoT', 'Agriculture', 'Sustainability'],
            'sdg_tags': ['SDG 2', 'SDG 12', 'SDG 13'],
            'tech_tags': ['Arduino', 'Raspberry Pi', 'Python', 'MQTT'],
            'team_size_min': 4,
            'team_size_max': 6,
            'max_teams': 1,
            'curator_id': faculty.id,
            'status': 'pending_approval',
            'likes_count': 0
        }
    ]
    
    for problem_data in problems:
        problem = ProblemStatement(**problem_data)
        db.session.add(problem)
    
    db.session.commit()
    print("✅ Problem statements seeded successfully")

def seed_review_committee():
    """Seed review committee members"""
    # Get departments and faculty
    cse_dept = Department.query.filter_by(code='CSE').first()
    it_dept = Department.query.filter_by(code='IT').first()
    ece_dept = Department.query.filter_by(code='ECE').first()
    
    # Get faculty by finding the users first
    sarah_user = User.query.filter_by(email='sarah.johnson@institution.edu').first()
    michael_user = User.query.filter_by(email='michael.chen@institution.edu').first()
    emily_user = User.query.filter_by(email='emily.rodriguez@institution.edu').first()
    
    sarah = Faculty.query.filter_by(user_id=sarah_user.id).first()
    michael = Faculty.query.filter_by(user_id=michael_user.id).first()
    emily = Faculty.query.filter_by(user_id=emily_user.id).first()
    
    committee_members = [
        {
            'user_id': sarah.id,
            'department_id': cse_dept.id,
            'role': 'reviewer',
            'is_active': True
        },
        {
            'user_id': michael.id,
            'department_id': it_dept.id,
            'role': 'department_head',
            'is_active': True
        },
        {
            'user_id': emily.id,
            'department_id': ece_dept.id,
            'role': 'mentor',
            'is_active': True
        }
    ]
    
    for member_data in committee_members:
        member = ReviewCommitteeMember(**member_data)
        db.session.add(member)
    
    db.session.commit()
    print("✅ Review committee seeded successfully")

def main():
    """Main seeding function"""
    with app.app_context():
        print("🌱 Starting database seeding...")
        
        # Clear existing data (optional - comment out if you want to keep existing data)
        # db.drop_all()
        # db.create_all()
        
        try:
            seed_departments()
            seed_users()
            seed_problem_statements()
            seed_review_committee()
            
            print("\n🎉 Database seeding completed successfully!")
            print("\n📊 Summary:")
            print(f"   - Departments: {Department.query.count()}")
            print(f"   - Users: {User.query.count()}")
            print(f"   - Faculty: {Faculty.query.count()}")
            print(f"   - Students: {Student.query.count()}")
            print(f"   - Problem Statements: {ProblemStatement.query.count()}")
            print(f"   - Review Committee Members: {ReviewCommitteeMember.query.count()}")
            
        except Exception as e:
            print(f"❌ Error during seeding: {e}")
            db.session.rollback()
            raise

if __name__ == '__main__':
    main() 