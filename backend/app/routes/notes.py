from flask import Blueprint, request, jsonify
from datetime import datetime
from bson import ObjectId
from ..services import db_service

bp = Blueprint('notes', __name__)

@bp.route('/add', methods=['POST'])
def add_note():
    data = request.json
    note_data = {
        'user_uid': data.get('user_uid'),
        'session_id': data.get('session_id'),
        'content': data.get('content'),
        'created_at': datetime.utcnow(),
        'updated_at': datetime.utcnow()
    }
    note_id = db_service.save_note(note_data)
    return jsonify({'note_id': note_id, 'success': True})

@bp.route('/<session_id>', methods=['GET'])
def get_notes(session_id):
    notes = db_service.get_notes(session_id)
    for n in notes:
        n['_id'] = str(n.get('_id'))
        n['created_at'] = n.get('created_at').isoformat() if n.get('created_at') else None
    return jsonify(notes)

@bp.route('/<note_id>', methods=['PUT'])
def update_note(note_id):
    data = request.json
    db_service.update_note(note_id, data.get('content'))
    return jsonify({'success': True})

@bp.route('/<note_id>', methods=['DELETE'])
def delete_note(note_id):
    db_service.delete_note(note_id)
    return jsonify({'success': True})
