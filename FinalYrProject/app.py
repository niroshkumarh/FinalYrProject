from flask import Flask, request, jsonify
from flask_migrate import Migrate
import os
from flask_cors import CORS

from db import db
from config import Config

app = Flask(__name__)

# Load configuration
app.config.from_object(Config)

# Enable CORS
CORS(app, origins=['http://localhost:5173', 'http://localhost:3000'])

# Initialize extensions
db.init_app(app)
migrate = Migrate(app, db)

# Import models and routes AFTER db.init_app(app)
from models import *
from routes import init_app

# Initialize routes
init_app(app)

@app.route('/')
def index():
    return 'Final Year Project Management System Backend is running!'

@app.route('/auth/login/ms-sso')
def ms_sso_login():
    """Redirect to Microsoft SSO"""
    from routes import auth_bp
    return auth_bp.login()

@app.route('/auth/callback')
def ms_sso_callback():
    """Handle Microsoft SSO callback"""
    from routes import auth_bp
    return auth_bp.callback()

@app.route('/auth/me', methods=['GET'])
def get_current_user():
    """Get current user info"""
    from routes import auth_bp
    return auth_bp.me()

# Error handlers
@app.errorhandler(404)
def not_found(error):
    return jsonify({'error': 'Not found'}), 404

@app.errorhandler(500)
def internal_error(error):
    return jsonify({'error': 'Internal server error'}), 500

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000) 