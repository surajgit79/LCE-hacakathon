import os
import json
from groq import Groq
client = Groq(api_key=os.getenv('GROQ_API_KEY'))
MODEL = 'llama-3.3-70b-versatile'

def call_groq(system_prompt, user_prompt, max_tokens=2000):
    try:
        response = client.chat.completions.create(
            model=MODEL,
            max_tokens=max_tokens,
            messages=[
                {'role': 'system', 'content': system_prompt},
                {'role': 'user', 'content': user_prompt}
            ],
            temperature=0.7
        )
        return response.choices[0].message.content
    except Exception as e:
        raise Exception(f'Groq API error: {str(e)}')

def parse_json_response(text):
    if not text or not text.strip():
        return {}
    text = text.strip()
    if text.startswith('```'):
        lines = text.split('\n')
        text = '\n'.join(lines[1:-1] if text.endswith('```') else lines[1:])
    try:
        return json.loads(text.strip())
    except json.JSONDecodeError:
        return {}

SYSTEM_BASE = """You are an expert curriculum designer and AI teaching assistant. 
You generate structured, pedagogically sound educational content grounded strictly 
in the provided context. You never hallucinate or add content outside what is 
contextually appropriate for the grade and subject."""

def generate_lesson(subject, grade, topic, standard, style, needs, syllabus_text=''):
    syllabus_section = ''
    if syllabus_text:
        syllabus_section = f"""
The teacher has uploaded a course syllabus. Treat this as the 
authoritative source. Only generate content covered in this syllabus:
{syllabus_text[:3000]}
"""
    user = f"""{syllabus_section}
Generate a comprehensive, detailed lesson for:
Subject: {subject} | Grade: {grade} | Topic: {topic}
Curriculum Standard: {standard} | Teaching Style: {style}
Student Needs: {', '.join(needs)}

Requirements:
- Introduction should be 4-5 engaging sentences setting up the lesson
- Each core concept should have substantial content (3-5 paragraphs each)
- Include detailed examples with step-by-step explanations
- Real-world application should be thorough with multiple examples
- Key takeaways should be comprehensive (at least 5-6 points)
- Discussion questions should be thought-provoking (at least 4-5 questions)

Return ONLY valid JSON:
{{
  "master_lesson": {{
    "introduction": "4-5 engaging sentences to open the lesson",
    "core_concepts": [
      {{ "heading": str, "content": str, "example": str }}
    ],
    "real_world_application": str,
    "key_takeaways": [str, str, str, str, str, str],
    "discussion_questions": [str, str, str, str, str]
  }},
  "summary": "4-5 sentence comprehensive lesson summary",
  "tags": ["tag1", "tag2", "tag3"],
  "needs_math": true,
  "needs_diagram": true,
  "needs_chart": true,
  "math_topic": str,
  "diagram_topic": str,
  "chart_suggestion": str
 }}"""
    return parse_json_response(call_groq(SYSTEM_BASE, user, 5000))

def generate_math(math_topic, grade, subject):
    user = f"""
Generate mathematical content for: {math_topic}
Grade: {grade} | Subject: {subject}

Return ONLY valid JSON:
{{
  "equations": [
    {{ "label": str, "latex": "valid_katex_string", "description": str }}
  ],
  "step_by_step": [
    {{ "step_number": int, "instruction": str, "latex": str }}
  ],
  "practice_problems": [
    {{ "problem": str, "difficulty": "easy|medium|hard",
       "solution_steps": [str], "final_answer": str }}
  ]
}}
All latex strings must be valid KaTeX-renderable.
"""
    return parse_json_response(call_groq(SYSTEM_BASE, user, 2000))

def generate_diagram(diagram_topic, grade):
    user = f"""
Generate a Mermaid.js diagram for: {diagram_topic} at {grade} level.

Rules:
- Choose the most appropriate type: flowchart TD, mindmap, timeline, 
  sequenceDiagram, or classDiagram
- Keep it educational and clear
- Max 12 nodes
- Return ONLY the raw Mermaid.js code
- NO backticks, NO markdown fences, NO explanation
- Must be valid Mermaid v10 syntax

Example format for flowchart:
flowchart TD
    A[Topic] --> B[Concept 1]
    A --> C[Concept 2]
"""
    raw = call_groq(SYSTEM_BASE, user, 1000)
    raw = raw.strip()
    if '```' in raw:
        lines = raw.split('\n')
        raw = '\n'.join(l for l in lines if not l.strip().startswith('```'))
    return { "mermaid_code": raw.strip(), "topic": diagram_topic }

def generate_chart_data(topic, grade, subject):
    user = f"""
For the educational topic "{topic}" ({subject}, {grade}), generate a
relevant dataset suitable for a bar, line, or pie chart that helps
students understand a concept visually.

Return ONLY valid JSON:
{{
  "chart_type": "bar|line|pie",
  "title": str,
  "description": "one sentence explaining what this chart shows",
  "data": [{{ "name": str, "value": number }}],
  "x_label": str,
  "y_label": str
}}"""
    return parse_json_response(call_groq(SYSTEM_BASE, user, 800))

def generate_quiz(topic, grade, subject):
    user = f"""
Create 5 multiple choice questions for:
Topic: {topic} | Grade: {grade} | Subject: {subject}

Return ONLY a valid JSON array:
[
  {{
    "id": 1,
    "question": str,
    "options": ["A. ...", "B. ...", "C. ...", "D. ..."],
    "correct_answer": "A",
    "explanation": str,
    "difficulty": "easy|medium|hard"
  }}
]
"""
    return parse_json_response(call_groq(SYSTEM_BASE, user, 1500))

def adapt_dyslexia(master_lesson_text):
    user = f"""
Adapt this lesson for a student with dyslexia:
{master_lesson_text}

Rules:
- Max 15 words per sentence
- Replace complex words with simpler alternatives
- Use ▶ symbol before each new point
- Max 3 sentences per paragraph
- Bold key terms using **term** format
- Use numbered lists for processes

Return ONLY the adapted text, nothing else.
"""
    return call_groq(SYSTEM_BASE, user, 2000)

def adapt_adhd(master_lesson_text):
    user = f"""
Adapt this lesson for a student with ADHD:
{master_lesson_text}

Rules:
- Break into micro-chunks of max 60 words
- Each chunk has: emoji + bold title + content + key takeaway
- Add a Quick Check question after every 2 chunks
- Use action words and high-energy language

Return ONLY a valid JSON array:
[
  {{
    "id": 1,
    "emoji": "🔥",
    "title": "Short Punchy Title",
    "content": "max 60 words of engaging content",
    "takeaway": "Remember: one-line key point",
    "quick_check": null
  }}
]
"""
    return parse_json_response(call_groq(SYSTEM_BASE, user, 2000))

def live_illustrate(command, subject, grade, topic):
    user = f"""
A teacher just said during a live class: "{command}"
Current class: {subject} | {grade} | Topic: {topic}

Determine the best response format and generate content.

Return ONLY valid JSON:
{{
  "type": "diagram" | "math" | "text",
  "content": "for diagram: raw mermaid code | for math: valid katex string | for text: plain explanation",
  "summary": "2 short sentences for students",
  "quiz_question": "One quick comprehension question"
}}"""
    return parse_json_response(call_groq(SYSTEM_BASE, user, 1200))

def generate_exam(subject, grade, topic, syllabus_text, master_lesson, difficulty, num_questions, question_types):
    user = f"""
Create a {difficulty} exam. Subject: {subject}, Grade: {grade}, Topic: {topic}

Lesson content: {master_lesson[:2000]}
{f'Syllabus: {syllabus_text[:1000]}' if syllabus_text else ''}

Generate exactly {num_questions} questions.
Types to include: {', '.join(question_types)}

Return ONLY a valid JSON array:
[
  {{
    "id": 1,
    "type": "mcq",
    "question": str,
    "options": ["A. ...", "B. ...", "C. ...", "D. ..."],
    "correct_answer": "A",
    "explanation": str,
    "marks": 2
  }}
]
"""
    return parse_json_response(call_groq(SYSTEM_BASE, user, 3000))

def grade_short_answer(question, model_answer, keywords, student_answer, marks):
    user = f"""
Grade this student answer:
Question: {question}
Model answer: {model_answer}
Keywords expected: {', '.join(keywords)}
Student answer: {student_answer}
Maximum marks: {marks}

Return ONLY valid JSON:
{{ "marks_awarded": int, "feedback": "one constructive sentence" }}
"""
    return parse_json_response(call_groq(SYSTEM_BASE, user, 200))

def extract_syllabus_structure(raw_text):
    user = f"""
Analyze this course syllabus text and extract structured information:
{raw_text[:4000]}

Return ONLY valid JSON:
{{
  "subject": str,
  "grade_level": str,
  "topics": [str],
  "learning_objectives": [str],
  "recommended_lessons": [
    {{ "topic": str, "estimated_duration": str }}
  ]
}}"""
    return parse_json_response(call_groq(SYSTEM_BASE, user, 1500))
