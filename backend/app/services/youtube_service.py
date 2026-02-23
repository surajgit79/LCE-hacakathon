import requests
import os

def search_youtube(query, max_results=6):
    api_key = os.getenv('YOUTUBE_API_KEY')
    search_url = "https://www.googleapis.com/youtube/v3/search"
    
    search_params = {
        'part': 'snippet',
        'q': query,
        'type': 'video',
        'maxResults': max_results,
        'videoCategoryId': '27',
        'relevanceLanguage': 'en',
        'key': api_key
    }
    
    response = requests.get(search_url, params=search_params)
    search_data = response.json()
    
    if 'items' not in search_data:
        return []
    
    video_ids = [item['id']['videoId'] for item in search_data['items']]
    
    stats_url = "https://www.googleapis.com/youtube/v3/videos"
    stats_params = {
        'part': 'statistics,contentDetails',
        'id': ','.join(video_ids),
        'key': api_key
    }
    
    stats_response = requests.get(stats_url, params=stats_params)
    stats_data = stats_response.json()
    
    stats_map = {}
    if 'items' in stats_data:
        for item in stats_data['items']:
            vid = item['id']
            stats = item.get('statistics', {})
            content = item.get('contentDetails', {})
            stats_map[vid] = {
                'view_count': stats.get('viewCount', '0'),
                'duration': content.get('duration', 'PT0M0S')
            }
    
    results = []
    for item in search_data['items']:
        vid = item['id']['videoId']
        snippet = item['snippet']
        stats = stats_map.get(vid, {})
        
        view_count = int(stats.get('view_count', 0))
        if view_count >= 1000000:
            view_str = f"{view_count/1000000:.1f}M views"
        elif view_count >= 1000:
            view_str = f"{view_count/1000:.1f}K views"
        else:
            view_str = f"{view_count} views"
        
        duration = stats.get('duration', 'PT0M0S')
        duration = duration.replace('PT', '').replace('H', ':').replace('M', ':').replace('S', '')
        if duration.startswith(':'):
            duration = '0' + duration
        
        results.append({
            'video_id': vid,
            'title': snippet['title'],
            'channel': snippet['channelTitle'],
            'thumbnail': snippet['thumbnails']['medium']['url'],
            'published_at': snippet['publishedAt'],
            'view_count': view_str,
            'duration': duration or '0:00',
            'description_snippet': snippet['description'][:120] if snippet.get('description') else ''
        })
    
    return results
