from flask import Blueprint, request, jsonify
from datetime import datetime
from ..services import groq_service, db_service

bp = Blueprint('exam', __name__)

@bp.route('/generate', methods=['POST'])
def generate_exam():
    data = request.json
    session_id = data.get('session_id')
    difficulty = data.get('difficulty', 'medium')
    num_questions = data.get('num_questions', 5)
    question_types = data.get('question_types', ['mcq'])
    
    lesson = db_service.get_lesson(session_id)
    if not lesson:
        return jsonify({'error': 'Lesson not found'}), 404
    
    subject = lesson.get('subject')
    grade = lesson.get('grade')
    topic = lesson.get('topic')
    syllabus_text = lesson.get('syllabus_text', '')
    master_lesson = str(lesson.get('content', {}).get('master_lesson', {}))
    
    questions = groq_service.generate_exam(
        subject, grade, topic, syllabus_text, master_lesson,
        difficulty, num_questions, question_types
    )
    
    exam_data = {
        'user_uid': lesson.get('user_uid'),
        'session_id': session_id,
        'questions': questions,
        'difficulty': difficulty,
        'created_at': datetime.utcnow()
    }
    
    exam_id = db_service.save_exam(exam_data)
    
    return jsonify({
        'exam_id': str(exam_id),
        'questions': questions
    })

@bp.route('/grade', methods=['POST'])
def grade_exam():
    data = request.json
    exam_id = data.get('exam_id')
    answers = data.get('answers', [])
    
    exam = db_service.get_exam(exam_id)
    if not exam:
        return jsonify({'error': 'Exam not found'}), 404
    
    questions = exam.get('questions', [])
    total_marks = 0
    obtained_marks = 0
    results = []
    
    for answer in answers:
        q_id = answer.get('question_id')
        student_answer = answer.get('student_answer')
        
        question = next((q for q in questions if q.get('id') == q_id), None)
        if not question:
            continue
        
        q_marks = question.get('marks', 1)
        total_marks += q_marks
        
        if question.get('type') in ['mcq', 'true_false']:
            correct = str(question.get('correct_answer', '')).strip()
            student = str(student_answer).strip()
            is_correct = correct.lower() == student.lower()
            marks = q_marks if is_correct else 0
            results.append({
                'question_id': q_id,
                'student_answer': student_answer,
                'correct_answer': correct,
                'marks_awarded': marks,
                'max_marks': q_marks,
                'is_correct': is_correct,
                'explanation': question.get('explanation', '')
            })
            obtained_marks += marks
        else:
            grading = groq_service.grade_short_answer(
                question.get('question'),
                question.get('model_answer'),
                question.get('keywords', []),
                student_answer,
                q_marks
            )
            marks = grading.get('marks_awarded', 0)
            results.append({
                'question_id': q_id,
                'student_answer': student_answer,
                'correct_answer': question.get('model_answer'),
                'marks_awarded': marks,
                'max_marks': q_marks,
                'feedback': grading.get('feedback', '')
            })
            obtained_marks += marks
    
    percentage = (obtained_marks / total_marks * 100) if total_marks > 0 else 0
    
    if percentage >= 90:
        grade = 'A'
    elif percentage >= 80:
        grade = 'B'
    elif percentage >= 70:
        grade = 'C'
    elif percentage >= 60:
        grade = 'D'
    else:
        grade = 'F'
    
    return jsonify({
        'total_marks': total_marks,
        'obtained_marks': obtained_marks,
        'percentage': round(percentage, 1),
        'grade': grade,
        'results': results
    })
