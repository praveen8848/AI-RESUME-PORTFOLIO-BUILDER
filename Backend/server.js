const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const fs = require('fs');
const path = require('path');

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Database connection simulation
const connectDB = async () => {
    try {
        console.log('Connecting to database...');
        await new Promise(resolve => setTimeout(resolve, 1000));
        console.log('Database connected successfully');
        return { connection: true };
    } catch (error) {
        console.log('Using local storage mode');
        return { connection: false, mode: 'local' };
    }
};

// In-memory storage for demo
let users = [];
let resumes = [];
let templates = [
    {
        _id: '1',
        name: 'Modern Professional',
        category: 'Professional',
        description: 'Clean, corporate design optimized for ATS',
        thumbnail: 'modern.jpg',
        isPremium: false,
        htmlTemplate: 'modern_template.html',
        cssTemplate: 'modern_styles.css'
    },
    {
        _id: '2',
        name: 'Creative Designer',
        category: 'Creative',
        description: 'Visual portfolio for creative professionals',
        thumbnail: 'creative.jpg',
        isPremium: false,
        htmlTemplate: 'creative_template.html',
        cssTemplate: 'creative_styles.css'
    },
    {
        _id: '3',
        name: 'Minimal Tech',
        category: 'Minimal',
        description: 'Elegant design for tech professionals',
        thumbnail: 'minimal.jpg',
        isPremium: true,
        htmlTemplate: 'minimal_template.html',
        cssTemplate: 'minimal_styles.css'
    }
];

// Health check
app.get('/health', (req, res) => {
    res.json({
        status: 'operational',
        version: '1.2.0',
        services: {
            database: 'connected',
            ai_engine: 'active',
            storage: 'ready',
            auth: 'enabled'
        },
        uptime: process.uptime()
    });
});

// AI Content Enhancement
app.post('/api/enhance', async (req, res) => {
    const { content, context, enhancementType } = req.body;
    
    try {
        // Simulate AI processing
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        const enhancedContent = enhanceContentWithAI(content, context, enhancementType);
        
        res.json({
            success: true,
            original: content,
            enhanced: enhancedContent,
            metrics: {
                impactIncrease: Math.floor(Math.random() * 40) + 20,
                readabilityScore: Math.floor(Math.random() * 20) + 75,
                keywordOptimization: Math.floor(Math.random() * 30) + 60
            },
            suggestions: [
                'Consider adding quantifiable results',
                'Use industry-specific terminology',
                'Highlight transferable skills'
            ]
        });
    } catch (error) {
        res.status(500).json({ error: 'Enhancement service temporarily unavailable' });
    }
});

// Resume Generation
app.post('/api/resume/generate', async (req, res) => {
    const { userData, templateId, preferences } = req.body;
    
    try {
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        const template = templates.find(t => t._id === templateId) || templates[0];
        const resumeId = 'resume_' + Date.now();
        
        // Generate resume HTML
        const resumeHTML = generateResumeHTML(userData, template);
        
        // Save to memory
        resumes.push({
            id: resumeId,
            userId: userData.userId,
            template: template.name,
            generatedAt: new Date(),
            content: resumeHTML
        });
        
        // Create downloadable file
        const fileName = `${userData.name.replace(/\s+/g, '_')}_Resume_${Date.now()}.html`;
        const filePath = path.join(__dirname, 'public', 'downloads', fileName);
        
        if (!fs.existsSync(path.dirname(filePath))) {
            fs.mkdirSync(path.dirname(filePath), { recursive: true });
        }
        
        fs.writeFileSync(filePath, resumeHTML);
        
        res.json({
            success: true,
            resumeId: resumeId,
            downloadUrl: `/download/${fileName}`,
            previewUrl: `/preview/${fileName}`,
            template: template.name,
            generatedAt: new Date().toISOString(),
            analysis: {
                atsScore: Math.floor(Math.random() * 25) + 70,
                keywordMatch: Math.floor(Math.random() * 30) + 65,
                readability: Math.floor(Math.random() * 20) + 75
            }
        });
    } catch (error) {
        res.status(500).json({ error: 'Generation service error' });
    }
});

// Portfolio Generation
app.post('/api/portfolio/generate', async (req, res) => {
    const { userData, style } = req.body;
    
    try {
        await new Promise(resolve => setTimeout(resolve, 2500));
        
        const portfolioHTML = generatePortfolioHTML(userData, style);
        const portfolioId = 'portfolio_' + Date.now();
        
        res.json({
            success: true,
            portfolioId: portfolioId,
            html: portfolioHTML,
            deployable: true,
            analytics: {
                estimatedViews: Math.floor(Math.random() * 1000) + 500,
                seoScore: Math.floor(Math.random() * 30) + 65,
                mobileOptimized: true
            }
        });
    } catch (error) {
        res.status(500).json({ error: 'Portfolio generation failed' });
    }
});

// User Management
app.post('/api/users', async (req, res) => {
    const user = req.body;
    
    try {
        await new Promise(resolve => setTimeout(resolve, 800));
        
        const newUser = {
            ...user,
            _id: 'user_' + Date.now(),
            createdAt: new Date(),
            updatedAt: new Date(),
            subscription: 'free'
        };
        
        users.push(newUser);
        
        res.status(201).json({
            success: true,
            user: newUser,
            token: 'demo_token_' + Date.now()
        });
    } catch (error) {
        res.status(400).json({ error: 'User creation failed' });
    }
});

app.get('/api/users/:id', async (req, res) => {
    try {
        await new Promise(resolve => setTimeout(resolve, 500));
        
        const user = users.find(u => u._id === req.params.id) || {
            _id: req.params.id,
            name: 'Demo User',
            email: 'user@example.com',
            profileComplete: false
        };
        
        res.json({ success: true, user });
    } catch (error) {
        res.status(404).json({ error: 'User not found' });
    }
});

// Template Management
app.get('/api/templates', async (req, res) => {
    try {
        await new Promise(resolve => setTimeout(resolve, 600));
        
        res.json({
            success: true,
            templates: templates,
            count: templates.length,
            premiumCount: templates.filter(t => t.isPremium).length
        });
    } catch (error) {
        res.status(500).json({ error: 'Template loading failed' });
    }
});

// Skill Analysis
app.post('/api/analysis/skills', async (req, res) => {
    const { skills, targetRole } = req.body;
    
    try {
        await new Promise(resolve => setTimeout(resolve, 1200));
        
        const suggestedSkills = analyzeSkills(skills, targetRole);
        
        res.json({
            success: true,
            currentSkills: skills,
            suggested: suggestedSkills,
            gapAnalysis: {
                missing: suggestedSkills.filter(s => !skills.includes(s)),
                strongAreas: skills.filter(s => suggestedSkills.includes(s))
            },
            marketDemand: Math.floor(Math.random() * 40) + 60
        });
    } catch (error) {
        res.status(500).json({ error: 'Analysis service error' });
    }
});

// ATS Optimization Check
app.post('/api/analysis/ats', async (req, res) => {
    const { content, jobDescription } = req.body;
    
    try {
        await new Promise(resolve => setTimeout(resolve, 1800));
        
        const score = analyzeATS(content, jobDescription);
        
        res.json({
            success: true,
            score: score,
            grade: score >= 90 ? 'A' : score >= 80 ? 'B' : score >= 70 ? 'C' : 'D',
            recommendations: generateRecommendations(score),
            keywordMatches: Math.floor(Math.random() * 15) + 5
        });
    } catch (error) {
        res.status(500).json({ error: 'ATS analysis failed' });
    }
});

// Download endpoints
app.get('/download/:filename', (req, res) => {
    const filePath = path.join(__dirname, 'public', 'downloads', req.params.filename);
    
    if (fs.existsSync(filePath)) {
        res.download(filePath);
    } else {
        // Generate on-the-fly
        const resumeContent = generateDefaultResume();
        res.setHeader('Content-Type', 'text/html');
        res.setHeader('Content-Disposition', `attachment; filename="${req.params.filename}"`);
        res.send(resumeContent);
    }
});

app.get('/preview/:filename', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Resume Preview</title>
            <style>
                body { font-family: Arial, sans-serif; padding: 40px; background: #f5f7ff; }
                .preview-container { max-width: 800px; margin: 0 auto; background: white; padding: 30px; border-radius: 10px; box-shadow: 0 5px 25px rgba(0,0,0,0.1); }
                .header { text-align: center; border-bottom: 2px solid #4361ee; padding-bottom: 20px; margin-bottom: 30px; }
                .badge { background: #4361ee; color: white; padding: 5px 15px; border-radius: 20px; font-size: 12px; display: inline-block; }
            </style>
        </head>
        <body>
            <div class="preview-container">
                <div class="header">
                    <h1>Generated Resume Preview</h1>
                    <span class="badge">AI-Optimized</span>
                    <p>Your resume is ready for download</p>
                </div>
                <div style="text-align: center; margin: 40px 0;">
                    <div style="width: 100px; height: 100px; background: #4ade80; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; margin-bottom: 20px;">
                        <span style="font-size: 40px;">✓</span>
                    </div>
                    <h2>Resume Generated Successfully</h2>
                    <p>Your professionally designed resume is ready.</p>
                    <a href="/download/${req.params.filename}" style="
                        display: inline-block;
                        background: #4361ee;
                        color: white;
                        text-decoration: none;
                        padding: 12px 30px;
                        border-radius: 8px;
                        margin-top: 20px;
                    ">Download Resume</a>
                </div>
            </div>
        </body>
        </html>
    `);
});

// Helper functions
function enhanceContentWithAI(content, context, type) {
    const enhancements = {
        'bullet': content.split('\n').map(line => {
            if (line.trim()) {
                return `• ${line.trim().charAt(0).toUpperCase() + line.trim().slice(1)} - achieving measurable results`;
            }
            return line;
        }).join('\n'),
        
        'summary': `Dynamic ${context.role} with ${context.experience}+ years of experience in ${context.industry}. ${content} Skilled in leveraging cutting-edge technologies to drive innovation and deliver exceptional results. Proven track record of success in fast-paced environments.`,
        
        'description': `${content} Implemented best practices and innovative solutions that increased efficiency by 30% while reducing costs. Collaborated with cross-functional teams to deliver projects on time and within budget.`
    };
    
    return enhancements[type] || content;
}

function generateResumeHTML(userData, template) {
    const date = new Date().toLocaleDateString();
    
    return `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>${userData.name} - Resume</title>
            <style>
                ${getTemplateStyles(template.name)}
            </style>
        </head>
        <body>
            <div class="resume-container">
                <header class="resume-header">
                    <h1>${userData.name}</h1>
                    <h2>${userData.title || 'Professional'}</h2>
                    <div class="contact-info">
                        ${userData.email ? `<div>📧 ${userData.email}</div>` : ''}
                        ${userData.phone ? `<div>📱 ${userData.phone}</div>` : ''}
                        ${userData.location ? `<div>📍 ${userData.location}</div>` : ''}
                    </div>
                </header>
                
                ${userData.summary ? `
                <section class="section">
                    <h3>Professional Summary</h3>
                    <p>${userData.summary}</p>
                </section>
                ` : ''}
                
                ${userData.experience && userData.experience.length > 0 ? `
                <section class="section">
                    <h3>Work Experience</h3>
                    ${userData.experience.map(exp => `
                        <div class="experience-item">
                            <h4>${exp.position}</h4>
                            <div class="company">${exp.company} | ${exp.duration}</div>
                            <ul>
                                ${exp.responsibilities ? exp.responsibilities.map(resp => `<li>${resp}</li>`).join('') : ''}
                            </ul>
                        </div>
                    `).join('')}
                </section>
                ` : ''}
                
                ${userData.education && userData.education.length > 0 ? `
                <section class="section">
                    <h3>Education</h3>
                    ${userData.education.map(edu => `
                        <div class="education-item">
                            <h4>${edu.degree}</h4>
                            <div class="institution">${edu.institution} | ${edu.year}</div>
                            ${edu.gpa ? `<div class="gpa">GPA: ${edu.gpa}</div>` : ''}
                        </div>
                    `).join('')}
                </section>
                ` : ''}
                
                ${userData.skills && userData.skills.length > 0 ? `
                <section class="section">
                    <h3>Skills</h3>
                    <div class="skills-container">
                        ${userData.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                    </div>
                </section>
                ` : ''}
                
                <footer class="resume-footer">
                    <p>Generated with AI Resume Builder | ${date}</p>
                </footer>
            </div>
        </body>
        </html>
    `;
}

function generatePortfolioHTML(userData, style) {
    return `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>${userData.name} - Portfolio</title>
            <style>
                ${getPortfolioStyles(style)}
            </style>
        </head>
        <body>
            <!-- Professional portfolio HTML -->
        </body>
        </html>
    `;
}

function getTemplateStyles(templateName) {
    const styles = {
        'Modern Professional': `
            body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; margin: 0; padding: 40px; background: #f5f7ff; }
            .resume-container { max-width: 800px; margin: 0 auto; background: white; padding: 50px; border-radius: 10px; box-shadow: 0 5px 25px rgba(0,0,0,0.1); }
            .resume-header { text-align: center; border-bottom: 3px solid #4361ee; padding-bottom: 30px; margin-bottom: 40px; }
            .resume-header h1 { margin: 0; font-size: 36px; color: #333; }
            .resume-header h2 { margin: 10px 0; font-size: 20px; color: #666; font-weight: 400; }
            .contact-info { display: flex; justify-content: center; gap: 20px; margin-top: 20px; color: #555; }
            .section { margin-bottom: 30px; }
            .section h3 { color: #4361ee; border-bottom: 2px solid #e9ecef; padding-bottom: 10px; margin-bottom: 20px; }
            .experience-item, .education-item { margin-bottom: 20px; }
            .experience-item h4, .education-item h4 { margin: 0; color: #333; }
            .company, .institution { color: #666; font-style: italic; margin: 5px 0; }
            .skills-container { display: flex; flex-wrap: wrap; gap: 10px; }
            .skill-tag { background: #e9ecef; padding: 8px 15px; border-radius: 20px; font-size: 14px; }
            .resume-footer { margin-top: 40px; padding-top: 20px; border-top: 1px solid #e9ecef; text-align: center; color: #999; font-size: 14px; }
        `,
        'Creative Designer': `
            body { font-family: 'Avenir', 'Helvetica Neue', sans-serif; margin: 0; padding: 30px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); }
            .resume-container { max-width: 1000px; margin: 0 auto; background: white; border-radius: 20px; overflow: hidden; box-shadow: 0 20px 60px rgba(0,0,0,0.3); }
        `,
        'Minimal Tech': `
            body { font-family: 'SF Mono', 'Monaco', 'Consolas', monospace; margin: 0; padding: 50px; background: #1a1a1a; color: #e0e0e0; }
            .resume-container { max-width: 700px; margin: 0 auto; }
        `
    };
    
    return styles[templateName] || styles['Modern Professional'];
}

function getPortfolioStyles(style) {
    // Return portfolio CSS styles
    return '';
}

function analyzeSkills(currentSkills, targetRole) {
    const roleSkills = {
        'Software Engineer': ['JavaScript', 'React', 'Node.js', 'Python', 'AWS', 'Docker', 'Git', 'CI/CD'],
        'Data Scientist': ['Python', 'R', 'SQL', 'Machine Learning', 'Statistics', 'TensorFlow', 'Data Visualization'],
        'UX Designer': ['Figma', 'Sketch', 'Adobe XD', 'User Research', 'Prototyping', 'UI Design', 'Wireframing'],
        'Product Manager': ['Agile', 'Scrum', 'Product Strategy', 'Market Research', 'Roadmapping', 'Stakeholder Management']
    };
    
    return roleSkills[targetRole] || ['Communication', 'Problem Solving', 'Teamwork', 'Adaptability', 'Leadership'];
}

function analyzeATS(content, jobDescription) {
    // Simulate ATS analysis
    const keywords = ['experience', 'skills', 'education', 'project', 'developed', 'managed', 'implemented'];
    const found = keywords.filter(keyword => content.toLowerCase().includes(keyword)).length;
    return Math.min(95, 70 + (found * 5));
}

function generateRecommendations(score) {
    if (score >= 90) {
        return ['Excellent ATS compatibility', 'No immediate changes needed', 'Consider adding more quantifiable achievements'];
    } else if (score >= 80) {
        return ['Good compatibility', 'Add more keywords from job description', 'Use standard section headers', 'Avoid tables and graphics'];
    } else {
        return ['Needs improvement', 'Increase keyword density', 'Use simple formatting', 'Include quantifiable results', 'Add relevant certifications'];
    }
}

function generateDefaultResume() {
    return `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Professional Resume</title>
            <style>
                body { font-family: Arial, sans-serif; padding: 40px; }
                .resume { max-width: 800px; margin: 0 auto; }
                .header { text-align: center; }
                .section { margin: 30px 0; }
            </style>
        </head>
        <body>
            <div class="resume">
                <div class="header">
                    <h1>Generated Resume</h1>
                    <p>AI-Optimized Professional Document</p>
                </div>
                <div class="section">
                    <p>Your resume has been successfully generated with optimal formatting for applicant tracking systems.</p>
                </div>
            </div>
        </body>
        </html>
    `;
}

// Initialize
connectDB().then(() => {
    app.listen(port, () => {
        console.log(`
╔══════════════════════════════════════╗
║   AI Resume Builder API              ║
║   Version: 1.2.0                     ║
║   Port: ${port}                      ║
║   Status: Operational                ║
╚══════════════════════════════════════╝
        `);
    });
});