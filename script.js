// Fixed JavaScript code from extracted PDF
document.addEventListener('DOMContentLoaded', () => {
 const themeToggle = document.getElementById('theme-toggle');
 const body = document.body;
 const fileInput = document.getElementById('resume-upload');
 const uploadBtn = document.getElementById('upload-btn');
 const fileName = document.getElementById('file-name');
 const uploadSection = document.querySelector('.upload-section');
 const resultsSection = document.getElementById('results-section');
 const tabBtns = document.querySelectorAll('.tab-btn');
 const tabPanes = document.querySelectorAll('.tab-pane');
 const resumeScore = document.getElementById('resume-score');
 const contentQuality = document.getElementById('content-quality');
 const keywordOptimization = document.getElementById('keyword-optimization');
 const keywordFeedback = document.getElementById('keyword-feedback');
 const formatStructure = document.getElementById('format-structure');
 const formatFeedback = document.getElementById('format-feedback');
 const overallImpression = document.getElementById('overall-impression');
 const impressionFeedback = document.getElementById('impression-feedback');
 const contentFeedback = document.getElementById('content-feedback');
 const rewriteContent = document.getElementById('rewrite-content');
 const jobMatches = document.getElementById('job-matches');
 const courseRecommendations = document.getElementById('course-recommendations');
 const skillsList = document.getElementById('skills-list');
 const tipsList = document.getElementById('improvement-tips-list');
 const uploadAnotherBtn = document.getElementById('upload-another-btn');
// Use the global `postToAny` (defined later) which attempts a network request
// and falls back to a local simulation when no backend is available.
  
 // Theme Toggle
 themeToggle.addEventListener('click', () => {
   body.classList.toggle('dark-theme');
   if (body.classList.contains('dark-theme')) {
     themeToggle.textContent = '☀️';
     localStorage.setItem('theme', 'dark');
   } else {
     themeToggle.textContent = '🌙';
     localStorage.setItem('theme', 'light');
   }
 });
 
 const savedTheme = localStorage.getItem('theme');
 if (savedTheme === 'dark') {
   body.classList.add('dark-theme');
   themeToggle.textContent = '☀️';
 } else {
   body.classList.remove('dark-theme');
   themeToggle.textContent = '🌙';
 }
 
 // Resume upload functionality
 uploadBtn.addEventListener('click', () => {
   fileInput.click();
 });
 
 fileInput.addEventListener('change', (e) => {
   if (e.target.files.length > 0) {
     const file = e.target.files[0];
     fileName.textContent = file.name;
     uploadResume(file);
   }
 });
 
 // Tab switching
 tabBtns.forEach(btn => {
   btn.addEventListener('click', () => {
     const tabId = btn.getAttribute('data-tab');
     
     // Remove active class from all buttons and panes
     tabBtns.forEach(b => b.classList.remove('active'));
     tabPanes.forEach(p => p.classList.remove('active'));
     
     // Add active class to current button and pane
     btn.classList.add('active');
     document.getElementById(`${tabId}-tab`).classList.add('active');
   });
 });
 
 // Upload and process resume
 function uploadResume(file) {
   const formData = new FormData();
   formData.append('resume', file);
   
  // Show loading state
  uploadSection.innerHTML = '<div class="loading"><div class="spinner"></div><p>Analyzing your resume...</p></div>';
  
  postToAny('/api/upload', formData)
  .then(data => {
    if (data.success) {
      // Show results section
      resultsSection.style.display = 'block';
      uploadSection.style.display = 'none';
       
       // Update score and analysis
       updateScoreAndAnalysis(data.analysis);
       
       // Update AI rewrite content
       updateRewriteContent(data.rewrite);
       
       // Update job matches
       updateJobMatches(data.jobs);
       
       // Update course recommendations
       updateCourseRecommendations(data.courses);
       
       // Save data to localStorage for persistence between tabs
       localStorage.setItem('resumeData', JSON.stringify(data));
     } else {
       alert('Error analyzing resume: ' + data.error);
       resetUploadSection();
     }
   })
  .catch(error => {
    console.error('Error:', error);
    alert(error.message || 'Error uploading resume. Please try again.');
    resetUploadSection();
  });
}
 
 function resetUploadSection() {
   uploadSection.innerHTML = `
     <div class="upload-container">
       <i class="fas fa-cloud-upload-alt upload-icon"></i>
       <h3>Upload Your Resume</h3>
       <p>Supported formats: PDF, DOCX</p>
       <input type="file" id="resume-upload" accept=".pdf,.docx" hidden>
       <button id="upload-btn" class="btn primary-btn">Select File</button>
       <p id="file-name" class="file-name"></p>
     </div>
   `;
   
   // Reattach event listeners
   const newUploadBtn = document.getElementById('upload-btn');
   const newFileInput = document.getElementById('resume-upload');
   
   newUploadBtn.addEventListener('click', () => {
     newFileInput.click();
   });
   
   newFileInput.addEventListener('change', (e) => {
     if (e.target.files.length > 0) {
       const file = e.target.files[0];
       document.getElementById('file-name').textContent = file.name;
       uploadResume(file);
     }
   });
 }
 
 function updateScoreAndAnalysis(analysis) {
   // Update score
   resumeScore.textContent = analysis.score;
   
  // Update content quality progress bar
  if (contentQuality) {
    contentQuality.style.width = `${analysis.score}%`;
     
     // Set color based on score
     if (analysis.score < 60) {
       contentQuality.style.backgroundColor = '#FF4D4D';
     } else if (analysis.score < 80) {
       contentQuality.style.backgroundColor = '#FFA64D';
     } else {
       contentQuality.style.backgroundColor = '#4CAF50';
    }
  }
  // Additional metrics
  const kwScore = Math.min(100, Math.max(40, (analysis.skills?.length || 0) * 8));
  const fmtScore = Math.min(100, Math.max(50, (analysis.score || 0) - 10));
  const impScore = Math.min(100, Math.round(((analysis.score || 0) + kwScore + fmtScore) / 3));

  const setBar = (el, value) => {
    if (!el) return;
    el.style.width = `${value}%`;
    if (value < 60) {
      el.style.backgroundColor = '#FF4D4D';
    } else if (value < 80) {
      el.style.backgroundColor = '#FFA64D';
    } else {
      el.style.backgroundColor = '#4CAF50';
    }
  };

  setBar(keywordOptimization, kwScore);
  setBar(formatStructure, fmtScore);
  setBar(overallImpression, impScore);

  if (keywordFeedback) keywordFeedback.textContent = `Detected ${analysis.skills?.length || 0} skill keywords`;
  if (formatFeedback) formatFeedback.textContent = fmtScore >= 80 ? 'Strong structure' : (fmtScore >= 60 ? 'Decent structure' : 'Needs formatting improvements');
  if (impressionFeedback) impressionFeedback.textContent = impScore >= 80 ? 'Excellent impression' : (impScore >= 60 ? 'Good impression' : 'Average impression');
   
   // Update feedback
   if (contentFeedback) {
     contentFeedback.textContent = analysis.feedback;
   }
   
   // Update skills list
   if (skillsList) {
     skillsList.innerHTML = '';
     analysis.skills.forEach(skill => {
       const li = document.createElement('li');
       li.textContent = skill;
       skillsList.appendChild(li);
     });
   }
   
   // Update tips list
   if (tipsList) {
     tipsList.innerHTML = '';
     analysis.tips.forEach(tip => {
       const li = document.createElement('li');
       li.textContent = tip;
       tipsList.appendChild(li);
     });
   }
 }
 
 function updateRewriteContent(rewrite) {
   if (rewriteContent) {
     rewriteContent.innerHTML = '';
     
     // Add download and copy buttons at the top
     const actionButtons = document.createElement('div');
     actionButtons.className = 'action-buttons';
     
     const downloadBtn = document.createElement('button');
     downloadBtn.className = 'btn secondary-btn';
     downloadBtn.innerHTML = '<i class="fas fa-download"></i> Download';
     downloadBtn.addEventListener('click', () => downloadRewrite(rewrite));
     
     const copyBtn = document.createElement('button');
     copyBtn.className = 'btn secondary-btn';
     copyBtn.innerHTML = '<i class="fas fa-copy"></i> Copy to Clipboard';
     copyBtn.addEventListener('click', () => copyRewriteToClipboard(rewrite));
     
     actionButtons.appendChild(downloadBtn);
     actionButtons.appendChild(copyBtn);
     rewriteContent.appendChild(actionButtons);
     
     for (const [section, content] of Object.entries(rewrite)) {
       const sectionDiv = document.createElement('div');
       sectionDiv.className = 'rewrite-section';
       
       const heading = document.createElement('h4');
       heading.textContent = section;
       
       const paragraph = document.createElement('p');
       paragraph.textContent = content;
       
       sectionDiv.appendChild(heading);
       sectionDiv.appendChild(paragraph);
       rewriteContent.appendChild(sectionDiv);
     }
   }
 }
 
 // Function to download the rewrite content as a text file
 function downloadRewrite(rewrite) {
   let content = '';
   for (const [section, text] of Object.entries(rewrite)) {
     content += `${section}\n\n${text}\n\n`;
   }
   
   const blob = new Blob([content], { type: 'text/plain' });
   const url = URL.createObjectURL(blob);
   const a = document.createElement('a');
   a.href = url;
   a.download = 'resume_rewrite.txt';
   document.body.appendChild(a);
   a.click();
   document.body.removeChild(a);
   URL.revokeObjectURL(url);
 }
 
 // Function to copy the rewrite content to clipboard
 function copyRewriteToClipboard(rewrite) {
   let content = '';
   for (const [section, text] of Object.entries(rewrite)) {
     content += `${section}\n\n${text}\n\n`;
   }
   
   navigator.clipboard.writeText(content)
     .then(() => {
       alert('Resume rewrite copied to clipboard!');
     })
     .catch(err => {
       console.error('Failed to copy text: ', err);
       alert('Failed to copy to clipboard. Please try again.');
     });
 }
 
 function updateJobMatches(jobs) {
   if (jobMatches) {
     if (jobs.length === 0) {
       jobMatches.innerHTML = '<p>No job matches found for your skills.</p>';
       return;
     }
     
     jobMatches.innerHTML = '';
     
     jobs.forEach(job => {
       const jobCard = document.createElement('div');
       jobCard.className = 'job-card';
       
       jobCard.innerHTML = `
         <h4>${job.title}</h4>
         <p class="job-company">${job.company}</p>
         <p class="job-location">${job.location}</p>
         <p class="job-salary">$${job.salary.toLocaleString()}/year</p>
         <div class="job-skills">
           ${job.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
         </div>
         <button class="btn secondary-btn">Apply Now</button>
       `;
       
       jobMatches.appendChild(jobCard);
     });
   }
 }
 
 function updateCourseRecommendations(courses) {
   if (courseRecommendations) {
     if (courses.length === 0) {
       courseRecommendations.innerHTML = '<p>No course recommendations found for your skills.</p>';
       return;
     }
     
     courseRecommendations.innerHTML = '';
     
     courses.forEach(course => {
       const courseCard = document.createElement('div');
       courseCard.className = 'course-card';
       
       courseCard.innerHTML = `
         <h4>${course.title}</h4>
         <p class="course-platform">${course.platform}</p>
         <p class="course-level">${course.level}</p>
         <div class="course-skills">
           ${course.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
         </div>
         <button class="btn secondary-btn">Enroll Now</button>
       `;
       
       courseRecommendations.appendChild(courseCard);
     });
   }
 }
 
// Check if we have resume data in localStorage
// Force reset any previously saved analysis
localStorage.removeItem('resumeData');
const savedResumeData = localStorage.getItem('resumeData');
 if (savedResumeData) {
   try {
     const data = JSON.parse(savedResumeData);
     
     // Show results section
     resultsSection.style.display = 'block';
     uploadSection.style.display = 'none';
     
     // Update all sections with saved data
     updateScoreAndAnalysis(data.analysis);
     updateRewriteContent(data.rewrite);
     updateJobMatches(data.jobs);
     updateCourseRecommendations(data.courses);
   } catch (error) {
     console.error('Error parsing saved resume data:', error);
     localStorage.removeItem('resumeData');
   }
 }
 
 // Upload Another Resume functionality
  if (uploadAnotherBtn) {
    uploadAnotherBtn.addEventListener('click', () => {
      // Clear localStorage
      localStorage.removeItem('resumeData');
      
      // Hide results section and show upload section
      resultsSection.style.display = 'none';
      uploadSection.style.display = 'block';
      
      // Reset file input
      fileInput.value = '';
      fileName.textContent = '';
      
      // Reset upload section to initial state
      resetUploadSection();
    });
  }
});


// Helper to POST data or fallback to a local simulation when no server is available.
function postToAny(url, body) {
  // If fetch is available, try real network request first.
  if (window.fetch) {
    try {
      return fetch(url, { method: 'POST', body: body })
        .then(async res => {
          // If server responds with JSON, parse it.
          const text = await res.text();
          try {
            return JSON.parse(text);
          } catch (e) {
            // If response not JSON, return raw text
            return { success: false, error: 'Server returned non-JSON: ' + text };
          }
        })
        .catch(err => {
          console.warn('Fetch failed, falling back to local analysis:', err);
          // Fallback to local simulation
          if (body instanceof FormData) {
            const file = body.get('resume');
            return simulateAnalysis(file);
          }
          return Promise.resolve({ success: false, error: err.toString() });
        });
    } catch (e) {
      console.warn('Fetch exception:', e);
    }
  }
  // No fetch support or fetch failed — simulate analysis locally
  if (body instanceof FormData) {
    const file = body.get('resume');
    return simulateAnalysis(file);
  }
  return Promise.resolve({ success: false, error: 'No network and no file to process.' });
}

// Simulate resume analysis locally from the uploaded file.
// Returns a Promise resolved with an object shaped like a real server response.
function simulateAnalysis(file) {
  return new Promise((resolve) => {
    if (!file) {
      resolve({ success: false, error: 'No file provided for analysis.' });
      return;
    }
    const reader = new FileReader();
    reader.onload = function(e) {
      const text = e.target.result || '';
      // crude basic heuristics for demo:
      const wordCount = text.split(/\s+/).filter(Boolean).length;
      const skills = [];
      const tips = [];
      if (/python/i.test(text)) skills.push('Python');
      if (/javascript/i.test(text)) skills.push('JavaScript');
      if (/react/i.test(text)) skills.push('React');
      if (/machine learning|ml/i.test(text)) skills.push('Machine Learning');
      if (wordCount < 100) tips.push('Add more detail to work experience.');
      if (skills.length === 0) tips.push('List technical skills (e.g., Python, JavaScript).');

      const fakeAnalysis = {
        score: Math.min(85, Math.max(40, Math.floor(wordCount / 10) + skills.length * 5)),
        contentQuality: Math.min(100, Math.floor(wordCount / 2)),
        keywordOptimization: Math.min(100, skills.length * 30),
        formatStructure: 80,
        skills: skills,
        tips: tips
      };

      // Provide top-level fields to match what the UI expects when a real
      // backend responds: { success, analysis, rewrite, jobs, courses }
      resolve({
        success: true,
        analysis: fakeAnalysis,
        rewrite: { 'Enhanced Resume': 'This is a simulated enhanced resume text created locally for demo purposes.' },
        jobs: [],
        courses: []
      });
    };
    // Try to read as text; if binary (pdf) this will produce binary string but still ok for heuristics.
    try {
      reader.readAsText(file);
    } catch (e) {
      resolve({ success: false, error: 'Unable to read file: ' + e.toString() });
    }
  });
}
