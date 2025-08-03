# API Endpoint Outline

## Auth & User Management
- POST   /auth/login/ms-sso           # Microsoft SSO login
- GET    /auth/logout
- GET    /user/me                    # Get current user profile
- PATCH  /user/me                    # Update own profile (dynamic fields)
- GET    /users                      # List users (admin)
- POST   /users/import               # Bulk import users via CSV

## Student Profile & Interest
- GET    /student/profile            # Get student profile
- PATCH  /student/profile            # Update student profile (dynamic fields)

## Faculty Profile
- GET    /faculty/profile            # Get faculty profile
- PATCH  /faculty/profile            # Update faculty profile (dynamic fields)

## Department
- GET    /departments                # List departments

## Problem Statement Hub
- GET    /problems                   # List all problems (filterable)
- POST   /problems                   # Faculty: submit new problem
- POST   /problems/import            # Faculty: bulk import via CSV
- GET    /problems/{id}              # Get problem details
- PATCH  /problems/{id}              # Edit problem (faculty/admin)

## Project Idea Submission
- POST   /ideas                      # Student: submit new idea
- GET    /ideas                      # List submitted ideas (own/team/faculty)
- PATCH  /ideas/{id}                 # Update idea (before approval)
- GET    /ideas/{id}                 # Get idea details

## Team Management
- GET    /teams                      # List teams (filterable)
- POST   /teams                      # Create team
- PATCH  /teams/{id}                 # Edit team (admin only)
- GET    /teams/{id}                 # Get team details
- POST   /teams/{id}/members         # Add member (before approval)
- DELETE /teams/{id}/members/{sid}   # Remove member

## Project Assignment & Approval
- POST   /assignments                # Request project assignment
- GET    /assignments                # List assignments (faculty/admin)
- PATCH  /assignments/{id}           # Approve/reject assignment

## Review & Progress Phases
- GET    /phases                     # List review phases
- POST   /phases                     # Create phase (faculty/admin)
- PATCH  /phases/{id}                # Edit phase
- GET    /phases/{id}/submissions    # List submissions for phase
- POST   /phases/{id}/submissions    # Upload submission (file upload)
- PATCH  /submissions/{id}           # Faculty: comment/score

## Notifications
- GET    /notifications              # List notifications
- POST   /notifications/send         # Send notification (admin/faculty)

## Audit Logs
- GET    /audit-logs                 # List audit logs (admin)

## Reports & Analytics
- GET    /reports/orphans            # Orphan students
- GET    /reports/faculty-load       # Faculty overload
- GET    /reports/status             # Project status overview
- GET    /reports/export             # Export data (CSV) 