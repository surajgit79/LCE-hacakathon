from flask import Flask
from flask_cors import CORS
from pymongo import MongoClient
from pymongo.errors import ServerSelectionTimeoutError
from .config import Config
import os
import json
import datetime

# Simple JSON-based fallback storage
class JSONStorage:
    def __init__(self):
        self.data = {
            'users': [],
            'lessons': [],
            'notes': [],
            'exams': []
        }
        self._load()
    
    def _load(self):
        try:
            with open('db.json', 'r') as f:
                self.data = json.load(f)
        except:
            pass
    
    def save(self):
        with open('db.json', 'w') as f:
            json.dump(self.data, f, default=str)
    
    def find_user(self, uid):
        return next((u for u in self.data['users'] if u['uid'] == uid), None)
    
    def add_user(self, user):
        self.data['users'].append(user)
        self.save()
    
    def find_lessons(self, user_uid):
        return [l for l in self.data['lessons'] if l.get('user_uid') == user_uid]
    
    def find_lesson(self, session_id):
        return next((l for l in self.data['lessons'] if l.get('session_id') == session_id), None)
    
    def add_lesson(self, lesson):
        self.data['lessons'].append(lesson)
        self.save()
    
    def update_lesson(self, session_id, updates):
        for l in self.data['lessons']:
            if l.get('session_id') == session_id:
                l.update(updates)
                self.save()
                break
    
    def delete_lesson(self, session_id):
        self.data['lessons'] = [l for l in self.data['lessons'] if l.get('session_id') != session_id]
        self.save()
    
    def find_notes(self, session_id):
        return [n for n in self.data['notes'] if n.get('session_id') == session_id]
    
    def add_note(self, note):
        self.data['notes'].append(note)
        self.save()
    
    def update_note(self, note_id, content):
        for n in self.data['notes']:
            if str(n.get('_id')) == note_id:
                n['content'] = content
                n['updated_at'] = str(datetime.datetime.utcnow())
                self.save()
                break
    
    def delete_note(self, note_id):
        self.data['notes'] = [n for n in self.data['notes'] if str(n.get('_id')) != note_id]
        self.save()
    
    def add_exam(self, exam):
        self.data['exams'].append(exam)
        self.save()
    
    def find_exam(self, exam_id):
        return next((e for e in self.data['exams'] if str(e.get('_id')) == exam_id), None)

storage = JSONStorage()

def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)
    
    CORS(app, resources={r"/api/*": {"origins": "*"}})
    
    mongo_uri = os.getenv('MONGODB_URI')
    mongo_connected = False
    
    if mongo_uri:
        try:
            client = MongoClient(
                mongo_uri,
                serverSelectionTimeoutMS=5000,
                connectTimeoutMS=5000
            )
            client.server_info()
            app.db = client['lce_db']
            mongo_connected = True
            print("MongoDB connected successfully")
        except Exception as e:
            print(f"MongoDB connection failed: {e}")
            app.db = None
    else:
        print("MONGODB_URI not set")
        app.db = None
    
    app.mongo_connected = mongo_connected
    app.storage = storage
    
    from .routes import lesson, student, media, live, upload, notes, exam, user
    app.register_blueprint(lesson.bp, url_prefix='/api/lesson')
    app.register_blueprint(student.bp, url_prefix='/api/student')
    app.register_blueprint(media.bp, url_prefix='/api/media')
    app.register_blueprint(live.bp, url_prefix='/api/live')
    app.register_blueprint(upload.bp, url_prefix='/api/upload')
    app.register_blueprint(notes.bp, url_prefix='/api/notes')
    app.register_blueprint(exam.bp, url_prefix='/api/exam')
    app.register_blueprint(user.bp, url_prefix='/api/user')
    
    return app
