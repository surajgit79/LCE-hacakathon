from flask import Blueprint, request, jsonify
from ..services import groq_service, db_service

bp = Blueprint('student', __name__)

@bp.route('/adapt', methods=['POST'])
def adapt_lesson():
    data = request.json
    session_id = data.get('session_id')
    mode = data.get('mode')
    
    lesson = db_service.get_lesson(session_id)
    if not lesson:
        return jsonify({'error': 'Lesson not found'}), 404
    
    master_text = str(lesson.get('content', {}).get('master_lesson', {}))
    
    if mode == 'dyslexia':
        if lesson.get('adaptive', {}).get('dyslexia'):
            return jsonify({'dyslexia': lesson['adaptive']['dyslexia']})
        adapted = groq_service.adapt_dyslexia(master_text)
        db_service.update_lesson(session_id, {'adaptive.dyslexia': adapted})
        return jsonify({'dyslexia': adapted})
    
    elif mode == 'adhd':
        if lesson.get('adaptive', {}).get('adhd'):
            return jsonify({'adhd': lesson['adaptive']['adhd']})
        adapted = groq_service.adapt_adhd(master_text)
        db_service.update_lesson(session_id, {'adaptive.adhd': adapted})
        return jsonify({'adhd': adapted})
    
    return jsonify({'error': 'Invalid mode'}), 400
