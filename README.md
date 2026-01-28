# 🚀 AI Resume & Portfolio Builder

A smart web application that uses AI to enhance resume content, generate portfolio websites, and improve employability for students.

# ✨ Features

 Feature	Description
📝 Resume Builder	Create professional resumes with multiple templates.

🤖 AI Enhancement	Get AI suggestions to improve your resume content.

🌐 Portfolio Generator	Generate a portfolio website from your resume.

🔄 Live Preview	See changes in real time.

✅ ATS Optimization	Check compatibility with Applicant Tracking Systems.

🎨 Template Library	Multiple professional templates to choose from

# 📂 Project Structure
```
ai-resume-builder/
├── backend/              # Server code
│   ├── server.js         # Main server file
│   ├── package.json      # Dependencies
│   └── .env              # Configuration
└── frontend/             # Client code
    ├── index.html        # Main page
    ├── style.css         # Styling
    └── script.js         # JavaScript logic
```
# 🚀 Quick Start

🔧 Prerequisites

Node.js → Download from nodejs.org

A modern web browser:

Chrome (recommended)

Firefox

Edge

Safari

📌 Step 1: Setup
# Create the project folder
    mkdir ai-resume-builder

# Create the folder structure
    mkdir backend frontend
    
    Copy all backend and frontend files into their respective folders.

📌 Step 2: Run Backend

    cd backend
    npm install express cors
    node server.js


✅ Server running at:
http://localhost:5000

📌 Step 3: Run Frontend
    
    Open the following file in your browser:
    
    frontend/index.html

📝 How to Use
1️⃣ Create Profile 👤

    Enter your name, email, and target role
    
    Click Save Profile

2️⃣ Add Information 📚

    Education – Academic background
    
    Experience – Work experience
    
    Projects – Personal or academic projects
    
    Skills – Technical and soft skills

3️⃣ Enhance with AI 🤖

    Click Enhance with AI
    
    Review suggestions
    
    Apply improvements to your content

4️⃣ Generate Resume 📄

    Choose a template
    
    Click Generate & Download
    
    Resume downloads as an HTML file

5️⃣ Create Portfolio 🌐

    Click Generate Portfolio
    
    Get a complete portfolio website

⚙️ Configuration
Backend (.env file)
PORT=5000
DEMO_MODE=true


🎯 No Database Required
This project runs without MongoDB for demo purposes.

🎨 Templates Available
    
    Modern Professional – Clean, corporate design
    
    Creative Designer – Colorful, creative layout
    
    Minimal Tech – Simple, tech-focused design

🤖 AI Features

    Feature	Description
    Content Enhancement	Improves bullet points
    Skill Suggestions	Recommends skills for your target role
    ATS Score Check	Evaluates resume ATS compatibility
    
🌐 Browser Compatibility

✅ Chrome (recommended)

✅ Firefox

✅ Safari

✅ Edge

🔧 Troubleshooting
❌ Server Not Starting?

Check if port 5000 is already in use.

Windows

    netstat -ano | findstr :5000
    
    
    Mac / Linux
    
    lsof -i :5000


If busy, change the PORT value in server.js or .env.

❌ Frontend Not Loading?

    Open Developer Console (F12)
    
    Check for JavaScript errors
    
    Ensure backend is running

❌ AI Features Not Working?

AI runs in demo mode
    
    For real AI features, add an OpenAI API key

📄 License
    
    Free to use for personal and educational purposes.

💡 Tips

    Save your profile before adding other information
    
    Use AI enhancement for better content quality
    
    Try different templates before finalizing
    
    Check ATS score before downloading your resume

📧 Support

    For issues or questions:
    
    Check browser console logs
    
    Review backend logs
    
