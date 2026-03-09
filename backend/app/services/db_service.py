from flask import current_app
import datetime

def get_db():
    return current_app.db

def get_storage():
    return current_app.storage

def is_mongo_connected():
    return getattr(current_app, 'mongo_connected', False)

def init_user(uid, name, email):
    if is_mongo_connected() and get_db() is not None:
        db = get_db()
        users = db['users']
        existing = users.find_one({'uid': uid})
        if not existing:
            users.insert_one({
                'uid': uid,
                'name': name,
                'email': email,
                'created_at': datetime.datetime.utcnow()
            })
        return existing or {'uid': uid}
    else:
        storage = get_storage()
        existing = storage.find_user(uid)
        if not existing:
            storage.add_user({
                'uid': uid,
                'name': name,
                'email': email,
                'created_at': str(datetime.datetime.utcnow())
            })
        return existing or {'uid': uid}

def save_lesson(lesson_data):
    if is_mongo_connected() and get_db() is not None:
        db = get_db()
        lessons = db['lessons']
        lessons.insert_one(lesson_data)
    else:
        storage = get_storage()
        storage.add_lesson(lesson_data)
    return lesson_data.get('session_id')

def get_lessons(user_uid):
    if is_mongo_connected() and get_db() is not None:
        db = get_db()
        lessons = db['lessons']
        return list(lessons.find({'user_uid': user_uid}).sort('created_at', -1))
    else:
        storage = get_storage()
        return storage.find_lessons(user_uid)

def get_lesson(session_id):
    if is_mongo_connected() and get_db() is not None:
        db = get_db()
        lessons = db['lessons']
        return lessons.find_one({'session_id': session_id})
    else:
        storage = get_storage()
        return storage.find_lesson(session_id)

def update_lesson(session_id, updates):
    if is_mongo_connected() and get_db() is not None:
        db = get_db()
        lessons = db['lessons']
        lessons.update_one({'session_id': session_id}, {'$set': updates})
    else:
        storage = get_storage()
        storage.update_lesson(session_id, updates)

def delete_lesson(session_id):
    if is_mongo_connected() and get_db() is not None:
        db = get_db()
        lessons = db['lessons']
        lessons.delete_one({'session_id': session_id})
    else:
        storage = get_storage()
        storage.delete_lesson(session_id)

def save_note(note_data):
    if is_mongo_connected() and get_db() is not None:
        db = get_db()
        notes = db['notes']
        notes.insert_one(note_data)
    else:
        storage = get_storage()
        storage.add_note(note_data)
    return str(note_data.get('_id'))

def get_notes(session_id):
    if is_mongo_connected() and get_db() is not None:
        db = get_db()
        notes = db['notes']
        return list(notes.find({'session_id': session_id}).sort('created_at', -1))
    else:
        storage = get_storage()
        return storage.find_notes(session_id)

def update_note(note_id, content):
    if is_mongo_connected() and get_db() is not None:
        db = get_db()
        notes = db['notes']
        from bson import ObjectId
        notes.update_one({'_id': ObjectId(note_id)}, {'$set': {'content': content, 'updated_at': datetime.datetime.utcnow()}})
    else:
        storage = get_storage()
        storage.update_note(note_id, content)

def delete_note(note_id):
    if is_mongo_connected() and get_db() is not None:
        db = get_db()
        notes = db['notes']
        from bson import ObjectId
        notes.delete_one({'_id': ObjectId(note_id)})
    else:
        storage = get_storage()
        storage.delete_note(note_id)

def save_exam(exam_data):
    if is_mongo_connected() and get_db() is not None:
        db = get_db()
        exams = db['exams']
        exams.insert_one(exam_data)
    else:
        storage = get_storage()
        storage.add_exam(exam_data)
    return str(exam_data.get('_id'))

def get_exam(exam_id):
    if is_mongo_connected() and get_db() is not None:
        db = get_db()
        exams = db['exams']
        from bson import ObjectId
        return exams.find_one({'_id': ObjectId(exam_id)})
    else:
        storage = get_storage()
        return storage.find_exam(exam_id)

def get_user_stats(user_uid):
    if is_mongo_connected() and get_db() is not None:
        db = get_db()
        lessons = db['lessons']
        notes = db['notes']
        exams = db['exams']
        
        total_lessons = lessons.count_documents({'user_uid': user_uid})
        saved_lessons = lessons.count_documents({'user_uid': user_uid, 'is_saved': True})
        total_notes = notes.count_documents({'user_uid': user_uid})
        total_exams = exams.count_documents({'user_uid': user_uid})
        
        return {
            'total_lessons': total_lessons,
            'saved_lessons': saved_lessons,
            'total_notes': total_notes,
            'total_exams': total_exams
        }
    else:
        storage = get_storage()
        lessons = storage.find_lessons(user_uid)
        return {
            'total_lessons': len(lessons),
            'saved_lessons': len([l for l in lessons if l.get('is_saved')]),
            'total_notes': len(storage.find_notes('')),
            'total_exams': 0
        }
