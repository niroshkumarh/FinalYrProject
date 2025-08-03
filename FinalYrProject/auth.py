import os
from flask import Blueprint, redirect, request, session, url_for, jsonify, current_app
import msal
import jwt
from datetime import datetime, timedelta
from functools import wraps
from config import Config
from db import db
from models import User

bp = Blueprint('auth', __name__, url_prefix='/auth')

# MSAL setup
msal_app = msal.ConfidentialClientApplication(
    Config.MS_CLIENT_ID,
    authority=Config.MS_AUTHORITY,
    client_credential=Config.MS_CLIENT_SECRET
)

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

@bp.route('/login/ms-sso')
def login():
    auth_url = msal_app.get_authorization_request_url(
        scopes=Config.MS_SCOPE,
        redirect_uri=request.host_url.rstrip('/') + Config.MS_REDIRECT_PATH
    )
    return redirect(auth_url)

@bp.route('/callback', methods=['GET'])
def callback():
    code = request.args.get('code')
    if not code:
        return jsonify({'error': 'No code provided'}), 400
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
    return jsonify({'token': token, 'user': {'id': user.id, 'name': user.name, 'email': user.email, 'role': user.role}})

# Example protected endpoint
@bp.route('/me', methods=['GET'])
@jwt_required
def me():
    user_id = request.user['sub']
    user = User.query.get(user_id)
    if not user:
        return jsonify({'error': 'User not found'}), 404
    return jsonify({'id': user.id, 'name': user.name, 'email': user.email, 'role': user.role}) 