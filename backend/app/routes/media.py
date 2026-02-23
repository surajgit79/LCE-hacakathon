from flask import Blueprint, request, jsonify
from ..services import youtube_service

bp = Blueprint('media', __name__)

@bp.route('/youtube', methods=['POST'])
def search_youtube():
    data = request.json
    query = data.get('query', '')
    
    if not query:
        return jsonify({'error': 'Query required'}), 400
    
    results = youtube_service.search_youtube(query)
    return jsonify(results)
