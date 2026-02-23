from flask import Blueprint, request, jsonify
from datetime import datetime
import uuid
from ..services import groq_service, db_service

bp = Blueprint('lesson', __name__)

@bp.route('/create', methods=['POST'])
def create_lesson():
    data = request.json
    user_uid = data.get('user_uid')
    subject = data.get('subject')
    grade = data.get('grade')
    topic = data.get('topic')
    standard = data.get('curriculum_standard', '')
    style = data.get('teacher_style', 'Lecture')
    needs = data.get('student_needs', [])
    syllabus_text = data.get('syllabus_text', '')
    
    session_id = str(uuid.uuid4())
    
    lesson_result = groq_service.generate_lesson(
        subject, grade, topic, standard, style, needs, syllabus_text
    )
    
    math_data = None
    diagram_data = None
    chart_data = None
    quiz_data = None
    
    if lesson_result.get('needs_math'):
        math_data = groq_service.generate_math(
            lesson_result.get('math_topic', topic), grade, subject
        )
    
    if lesson_result.get('needs_diagram'):
        diagram_data = groq_service.generate_diagram(
            lesson_result.get('diagram_topic', topic), grade
        )
    
    if lesson_result.get('needs_chart'):
        chart_data = groq_service.generate_chart_data(
            lesson_result.get('chart_suggestion', topic), grade, subject
        )
    
    quiz_data = groq_service.generate_quiz(topic, grade, subject)
    
    lesson_doc = {
        'user_uid': user_uid,
        'session_id': session_id,
        'subject': subject,
        'grade': grade,
        'topic': topic,
        'context': {
            'curriculum_standard': standard,
            'teacher_style': style,
            'student_needs': needs
        },
        'syllabus_text': syllabus_text,
        'content': {
            'master_lesson': lesson_result.get('master_lesson'),
            'summary': lesson_result.get('summary'),
            'tags': lesson_result.get('tags', [])
        },
        'math': math_data,
        'diagram': diagram_data,
        'chart': chart_data,
        'quiz': quiz_data,
        'adaptive': {},
        'youtube': [],
        'notes': [],
        'created_at': datetime.utcnow(),
        'updated_at': datetime.utcnow(),
        'is_saved': False
    }
    
    db_service.save_lesson(lesson_doc)
    
    return jsonify({
        'session_id': session_id,
        'lesson': lesson_result,
        'math': math_data,
        'diagram': diagram_data,
        'chart': chart_data,
        'quiz': quiz_data
    })

@bp.route('/history/<user_uid>', methods=['GET'])
def get_history(user_uid):
    lessons = db_service.get_lessons(user_uid)
    for l in lessons:
        l['_id'] = str(l.get('_id'))
        l['created_at'] = l.get('created_at').isoformat() if l.get('created_at') else None
    return jsonify(lessons)

@bp.route('/<session_id>', methods=['GET'])
def get_lesson(session_id):
    lesson = db_service.get_lesson(session_id)
    if lesson:
        lesson['_id'] = str(lesson.get('_id'))
        lesson['created_at'] = lesson.get('created_at').isoformat() if lesson.get('created_at') else None
    return jsonify(lesson or {'error': 'Not found'})

@bp.route('/<session_id>/save', methods=['PUT'])
def toggle_save(session_id):
    lesson = db_service.get_lesson(session_id)
    if lesson:
        new_state = not lesson.get('is_saved', False)
        db_service.update_lesson(session_id, {'is_saved': new_state, 'updated_at': datetime.utcnow()})
        return jsonify({'is_saved': new_state})
    return jsonify({'error': 'Not found'}), 404

@bp.route('/<session_id>', methods=['DELETE'])
def delete_lesson(session_id):
    db_service.delete_lesson(session_id)
    return jsonify({'success': True})
