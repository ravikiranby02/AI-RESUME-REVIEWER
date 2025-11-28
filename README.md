# AI Resume Reviewer

A web application that uses AI to analyze, score, and improve resumes, along with suggesting job matches and skill development courses.

## Features

- **Resume Analysis**: Upload PDF/DOCX resumes and get instant scoring (0-100)
- **AI Rewriting**: Get AI-powered suggestions to improve your resume
- **Job Matching**: Find job roles and companies that match your skills
- **Course Recommendations**: Discover courses to enhance your skills
- **Dark/Light Theme**: Toggle between dark and light modes
- **Responsive Design**: Works on desktop and mobile devices
- **Backend API**: Python Flask backend for resume processing

## Technologies Used

### Frontend
- HTML5
- CSS3 (with CSS variables for theming)
- JavaScript (ES6+)
- Local Storage for theme preferences

### Backend
- Python 3.13
- Flask (Web framework)
- Flask-CORS (Cross-Origin Resource Sharing)
- PyPDF2 (PDF parsing)
- python-docx (DOCX parsing)

## How to Use

1. Start the backend server:
   ```
   python app.py
   ```
2. Open `index.html` in a web browser
3. Upload your resume (PDF or DOCX format)
4. View your resume score and detailed feedback
5. Explore the AI rewrite suggestions
6. Browse job matches and course recommendations
7. Use filters to narrow down job and course options

For detailed API documentation, see [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)

## Project Structure

- `index.html` - Main HTML structure
- `styles.css` - All styling and theme variables
- `script.js` - JavaScript functionality
- `app.py` - Flask backend server with API endpoints
- `API_DOCUMENTATION.md` - Detailed API documentation
- `uploads/` - Directory for storing uploaded resumes
- `job_data.json` - Sample job data
- `course_data.json` - Sample course data

## Future Enhancements

- Integration with real AI models for analysis
- User accounts and resume history
- Database integration for persistent storage
- More detailed resume analysis
- Integration with job boards
- PDF/DOCX export of rewritten resumes

## Credits

- Icons from Font Awesome
- Avatar images from RandomUser.me API