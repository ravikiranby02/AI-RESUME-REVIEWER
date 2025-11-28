# AI Resume Reviewer API Documentation

## Overview

The AI Resume Reviewer backend provides API endpoints for resume analysis, job matching, and course recommendations. The backend is built with Python Flask and handles file uploads, text extraction, and data processing.

## API Endpoints

### POST /api/upload

Uploads and analyzes a resume file.

**Request:**
- Form data with 'resume' file (PDF or DOCX)

**Response:**
```json
{
  "success": true,
  "analysis": {
    "score": 85,
    "feedback": "Strong resume with good content. Minor improvements could help.",
    "skills": ["JavaScript", "React", "Node.js"],
    "tips": ["Add more quantifiable achievements", "Tailor your resume to the specific job", "Use action verbs"]
  },
  "rewrite": {
    "Professional Summary": "AI-enhanced Professional Summary content...",
    "Work Experience": "AI-enhanced Work Experience content...",
    "Education": "AI-enhanced Education content...",
    "Skills": "AI-enhanced Skills content..."
  },
  "jobs": [
    {
      "id": 1,
      "title": "Software Engineer",
      "company": "Tech Innovations",
      "location": "San Francisco, CA",
      "salary": 120000,
      "skills": ["JavaScript", "React", "Node.js"]
    }
  ],
  "courses": [
    {
      "id": 1,
      "title": "Modern JavaScript",
      "platform": "Udemy",
      "level": "Beginner",
      "skills": ["JavaScript"]
    }
  ]
}
```

### GET /api/jobs

Returns a list of all available jobs.

**Response:**
```json
{
  "jobs": [
    {
      "id": 1,
      "title": "Software Engineer",
      "company": "Tech Innovations",
      "location": "San Francisco, CA",
      "salary": 120000,
      "skills": ["JavaScript", "React", "Node.js"]
    },
    {
      "id": 2,
      "title": "Data Scientist",
      "company": "Data Analytics Inc",
      "location": "New York, NY",
      "salary": 130000,
      "skills": ["Python", "Machine Learning", "SQL"]
    }
  ]
}
```

### GET /api/courses

Returns a list of all available courses.

**Response:**
```json
{
  "courses": [
    {
      "id": 1,
      "title": "Modern JavaScript",
      "platform": "Udemy",
      "level": "Beginner",
      "skills": ["JavaScript"]
    },
    {
      "id": 2,
      "title": "Advanced React Patterns",
      "platform": "Frontend Masters",
      "level": "Advanced",
      "skills": ["React", "JavaScript"]
    }
  ]
}
```

## Implementation Details

### File Processing

The backend extracts text from PDF and DOCX files using:
- PyPDF2 for PDF files
- python-docx for DOCX files

### Resume Analysis

The resume analysis includes:
1. Text extraction from uploaded files
2. Skill identification using keyword matching
3. Score calculation based on content quality, skills, and structure
4. Generation of personalized feedback and improvement tips

### Data Sources

- `job_data.json`: Contains sample job listings with skills requirements
- `course_data.json`: Contains sample course information with related skills

## Setup and Running

1. Install required packages:
   ```
   pip install flask flask-cors PyPDF2 python-docx
   ```

2. Run the Flask application:
   ```
   python app.py
   ```

3. The server will start at `http://localhost:5000`