from flask import Blueprint, request, jsonify
from ..services import ocr_service, groq_service

bp = Blueprint('upload', __name__)

@bp.route('/syllabus', methods=['POST'])
def upload_syllabus():
    if 'file' not in request.files:
        return jsonify({'error': 'No file provided'}), 400
    
    file = request.files['file']
    filename = file.filename.lower()
    
    file_bytes = file.read()
    
    if filename.endswith('.pdf'):
        extracted_text = ocr_service.extract_text_from_pdf(file_bytes)
    elif filename.endswith(('.jpg', '.jpeg', '.png')):
        extracted_text = ocr_service.extract_text_from_image(file_bytes)
    else:
        return jsonify({'error': 'Unsupported file type'}), 400
    
    word_count = len(extracted_text.split())
    
    try:
        structure = groq_service.extract_syllabus_structure(extracted_text)
    except:
        structure = {
            'subject': 'Unknown',
            'grade_level': 'Unknown',
            'topics': [],
            'learning_objectives': [],
            'recommended_lessons': []
        }
    
    return jsonify({
        'extracted_text': extracted_text,
        'word_count': word_count,
        'structure': structure,
        'status': 'success'
    })
