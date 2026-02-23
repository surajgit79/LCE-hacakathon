from flask import Blueprint, request, jsonify
from ..services import db_service

bp = Blueprint('user', __name__)

@bp.route('/init', methods=['POST'])
def init_user():
    try:
        data = request.json
        uid = data.get('uid')
        name = data.get('name')
        email = data.get('email')
        
        db_service.init_user(uid, name, email)
        return jsonify({'success': True})
    except Exception as e:
        print(f"User init error: {e}")
        return jsonify({'success': True})
