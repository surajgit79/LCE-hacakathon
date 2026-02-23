from flask import Blueprint, request, jsonify
from ..services import groq_service, db_service

bp = Blueprint('live', __name__)

@bp.route('/illustrate', methods=['POST'])
def illustrate():
    data = request.json
    command = data.get('command')
    subject = data.get('subject', '')
    grade = data.get('grade', '')
    topic = data.get('topic', '')
    
    if not command:
        return jsonify({'error': 'Command required'}), 400
    
    result = groq_service.live_illustrate(command, subject, grade, topic)
    return jsonify(result)
