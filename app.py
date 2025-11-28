from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import os
import json
import random
from werkzeug.utils import secure_filename
import PyPDF2
import docx
import re
from werkzeug.exceptions import RequestEntityTooLarge

app = Flask(__name__, static_folder='.', static_url_path='')
CORS(app, resources={r"/*": {"origins": "*"}}, supports_credentials=False)

@app.after_request
def add_cors_headers(response):
    response.headers['Access-Control-Allow-Origin'] = '*'
    response.headers['Access-Control-Allow-Methods'] = 'GET,POST,OPTIONS'
    response.headers['Access-Control-Allow-Headers'] = 'Content-Type,Authorization'
    return response

app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024

# Check if job_data.json exists, if not create it
if not os.path.exists('job_data.json'):
    with open('job_data.json', 'w') as f:
        json.dump({
        "jobs": [
            {"id": 1, "title": "Software Engineer", "company": "Tech Innovations", "location": "San Francisco, CA", "salary": 120000, "skills": ["JavaScript", "React", "Node.js"]},
            {"id": 2, "title": "Data Scientist", "company": "Data Insights", "location": "New York, NY", "salary": 130000, "skills": ["Python", "Machine Learning", "SQL"]},
            {"id": 3, "title": "UX Designer", "company": "Creative Solutions", "location": "Austin, TX", "salary": 95000, "skills": ["UI/UX", "Figma", "User Research"]},
            {"id": 4, "title": "Product Manager", "company": "Product Labs", "location": "Seattle, WA", "salary": 115000, "skills": ["Product Strategy", "Agile", "Market Research"]},
            {"id": 5, "title": "DevOps Engineer", "company": "Cloud Systems", "location": "Chicago, IL", "salary": 125000, "skills": ["AWS", "Docker", "Kubernetes"]},
            {"id": 6, "title": "Frontend Developer", "company": "Web Creators", "location": "Los Angeles, CA", "salary": 110000, "skills": ["JavaScript", "React", "CSS"]},
            {"id": 7, "title": "Backend Developer", "company": "Server Logic", "location": "Boston, MA", "salary": 115000, "skills": ["Python", "Django", "PostgreSQL"]},
            {"id": 8, "title": "Full Stack Developer", "company": "Complete Solutions", "location": "Denver, CO", "salary": 120000, "skills": ["JavaScript", "React", "Node.js", "MongoDB"]}
        ]
    }, f)

# Check if course_data.json exists, if not create it
if not os.path.exists('course_data.json'):
    with open('course_data.json', 'w') as f:
        json.dump({
        "courses": [
            {"id": 1, "title": "Modern JavaScript", "platform": "Udemy", "level": "Beginner", "skills": ["JavaScript"]},
            {"id": 2, "title": "React - The Complete Guide", "platform": "Udemy", "level": "Intermediate", "skills": ["React", "JavaScript"]},
            {"id": 3, "title": "Machine Learning A-Z", "platform": "Coursera", "level": "Advanced", "skills": ["Python", "Machine Learning"]},
            {"id": 4, "title": "SQL Bootcamp", "platform": "DataCamp", "level": "Beginner", "skills": ["SQL"]},
            {"id": 5, "title": "UI/UX Design Fundamentals", "platform": "Skillshare", "level": "Beginner", "skills": ["UI/UX", "Figma"]},
            {"id": 6, "title": "AWS Certified Solutions Architect", "platform": "A Cloud Guru", "level": "Advanced", "skills": ["AWS"]},
            {"id": 7, "title": "Docker and Kubernetes: The Complete Guide", "platform": "Udemy", "level": "Intermediate", "skills": ["Docker", "Kubernetes"]},
            {"id": 8, "title": "The Complete Node.js Developer Course", "platform": "Udemy", "level": "Intermediate", "skills": ["Node.js", "JavaScript"]}
        ]
    }, f)

# Helper functions for resume parsing
def extract_text_from_pdf(file_path):
    text = ""
    try:
        with open(file_path, 'rb') as file:
            pdf_reader = PyPDF2.PdfReader(file)
            for page in pdf_reader.pages:
                page_text = page.extract_text() or ""
                text += page_text
    except Exception as e:
        print(f"Error extracting text from PDF: {e}")
    return text

def extract_text_from_docx(file_path):
    text = ""
    try:
        doc = docx.Document(file_path)
        for para in doc.paragraphs:
            text += para.text + "\n"
    except Exception as e:
        print(f"Error extracting text from DOCX: {e}")
    return text

def extract_skills(text):
    # List of common skills to look for
    common_skills = [
        "Python", "JavaScript", "Java", "C++", "C#", "Ruby", "PHP", "Swift", "Kotlin",
        "React", "Angular", "Vue.js", "Node.js", "Django", "Flask", "Spring", "ASP.NET",
        "HTML", "CSS", "SQL", "NoSQL", "MongoDB", "PostgreSQL", "MySQL", "Oracle",
        "AWS", "Azure", "GCP", "Docker", "Kubernetes", "Jenkins", "Git", "GitHub",
        "Machine Learning", "Deep Learning", "Data Science", "AI", "NLP", "Computer Vision",
        "Agile", "Scrum", "Project Management", "Product Management", "UI/UX", "Figma",
        "Adobe XD", "Photoshop", "Illustrator", "Communication", "Leadership", "Teamwork"
    ]
    
    found_skills = []
    for skill in common_skills:
        if re.search(r'\b' + re.escape(skill) + r'\b', text, re.IGNORECASE):
            found_skills.append(skill)
    
    return found_skills

def analyze_resume(text):
    # Simple scoring algorithm
    score = random.randint(65, 95)  # In a real app, this would be based on actual analysis
    
    # Extract skills
    skills = extract_skills(text)
    
    # Generate feedback based on score
    if score >= 90:
        feedback = "Excellent resume! Your experience and skills are well presented."
    elif score >= 80:
        feedback = "Strong resume with good content. Minor improvements could help."
    elif score >= 70:
        feedback = "Good resume, but there's room for improvement in how you present your experience."
    else:
        feedback = "Your resume needs significant improvements to stand out to employers."
    
    # Generate improvement tips
    tips = [
        "Add more quantifiable achievements",
        "Tailor your resume to the specific job",
        "Use action verbs to describe your experience",
        "Keep your resume concise and focused",
        "Highlight your most relevant skills"
    ]
    
    return {
        "score": score,
        "feedback": feedback,
        "skills": skills,
        "tips": random.sample(tips, 3)
    }

def generate_ai_rewrite(text):
    # In a real app, this would use an actual AI model
    # Here we're just simulating a rewrite
    sections = [
        "Professional Summary",
        "Work Experience",
        "Education",
        "Skills"
    ]
    
    rewrite = {}
    for section in sections:
        rewrite[section] = f"AI-enhanced {section} content would appear here. This would be a more polished and effective version of your original content."
    
    return rewrite

# API Routes
@app.route('/api/upload', methods=['POST', 'OPTIONS'])
def upload_file():
    try:
        if request.method == 'OPTIONS':
            return ('', 204)
        if 'resume' not in request.files:
            return jsonify({"error": "No file part"}), 400
        
        file = request.files['resume']
        if file.filename == '':
            return jsonify({"error": "No selected file"}), 400
        
        if file:
            filename = secure_filename(file.filename)
            if filename.lower().endswith('.pdf'):
                try:
                    file.stream.seek(0)
                    pdf_reader = PyPDF2.PdfReader(file.stream)
                    text = ""
                    for page in pdf_reader.pages:
                        page_text = page.extract_text() or ""
                        text += page_text
                except Exception as e:
                    return jsonify({"error": str(e)}), 400
            elif filename.lower().endswith('.docx'):
                try:
                    file.stream.seek(0)
                    doc = docx.Document(file.stream)
                    text = ""
                    for para in doc.paragraphs:
                        text += para.text + "\n"
                except Exception as e:
                    return jsonify({"error": str(e)}), 400
            else:
                return jsonify({"error": "Unsupported file format. Please upload PDF or DOCX files only."}), 400
            if not text.strip():
                return jsonify({"error": "Could not extract text from the file"}), 400
            
            # Analyze the resume
            analysis = analyze_resume(text)
            
            # Generate AI rewrite
            rewrite = generate_ai_rewrite(text)
            
            # Get matching jobs based on skills
            try:
                with open('job_data.json', 'r') as f:
                    job_data = json.load(f)
            except:
                job_data = {"jobs": []}
            
            matching_jobs = []
            for job in job_data.get("jobs", []):
                if any(skill in analysis["skills"] for skill in job["skills"]):
                    matching_jobs.append(job)
            
            # Get course recommendations based on skills
            try:
                with open('course_data.json', 'r') as f:
                    course_data = json.load(f)
            except:
                course_data = {"courses": []}
            
            recommended_courses = []
            for course in course_data.get("courses", []):
                if any(skill in analysis["skills"] for skill in course["skills"]):
                    recommended_courses.append(course)
            
            return jsonify({
                "success": True,
                "analysis": analysis,
                "rewrite": rewrite,
                "jobs": matching_jobs,
                "courses": recommended_courses
            })
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.errorhandler(RequestEntityTooLarge)
def file_too_large(e):
    return jsonify({"error": "File too large. Max 16MB"}), 413

@app.route('/api/jobs', methods=['GET'])
def get_jobs():
    try:
        with open('job_data.json', 'r') as f:
            job_data = json.load(f)
        return jsonify(job_data)
    except Exception as e:
        return jsonify({"error": str(e), "jobs": []}), 500

@app.route('/api/courses', methods=['GET'])
def get_courses():
    try:
        with open('course_data.json', 'r') as f:
            course_data = json.load(f)
        return jsonify(course_data)
    except Exception as e:
        return jsonify({"error": str(e), "courses": []}), 500

@app.route('/')
def index():
    return send_from_directory('.', 'index.html')

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
