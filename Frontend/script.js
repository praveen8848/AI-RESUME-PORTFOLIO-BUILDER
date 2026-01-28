class ResumeBuilder {
    constructor() {
        this.currentUser = null;
        this.userData = this.loadUserData();
        this.API_BASE = 'http://localhost:5000/api';
        this.init();
    }

    init() {
        this.bindEvents();
        this.loadTemplates();
        this.updateProgress();
        this.renderResumePreview();
        this.showDashboard();
    }

    bindEvents() {
        // Profile saving
        document.getElementById('saveProfile')?.addEventListener('click', () => this.saveProfile());
        
        // Resume generation
        document.getElementById('generateResume')?.addEventListener('click', () => this.generateResume());
        
        // AI enhancement
        document.getElementById('enhanceAI')?.addEventListener('click', () => this.enhanceContentAI());
        
        // Portfolio generation
        document.getElementById('generatePortfolio')?.addEventListener('click', () => this.generatePortfolio());
        
        // Navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                this.showSection(link.dataset.section);
            });
        });
    }

    async saveProfile() {
        this.showLoader('Saving profile...');
        
        const profileData = {
            name: document.getElementById('userName').value,
            email: document.getElementById('userEmail').value,
            phone: document.getElementById('userPhone').value,
            location: document.getElementById('userLocation').value,
            title: document.getElementById('userTitle').value,
            summary: document.getElementById('userSummary').value,
            experience: this.collectExperience(),
            education: this.collectEducation(),
            skills: this.collectSkills()
        };

        try {
            const response = await fetch(`${this.API_BASE}/users`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(profileData)
            });

            const data = await response.json();
            
            if (data.success) {
                this.currentUser = data.user._id;
                this.userData = { ...this.userData, ...profileData };
                this.saveUserData();
                this.showNotification('Profile saved successfully!', 'success');
                this.updateProgress();
                this.renderResumePreview();
            }
        } catch (error) {
            console.log('Using offline mode for demo');
            this.simulateAPISuccess();
        } finally {
            this.hideLoader();
        }
    }

    async generateResume() {
        if (!this.validateUserData()) {
            this.showNotification('Please complete your profile first', 'warning');
            return;
        }

        this.showLoader('Generating optimized resume...');

        const templateId = document.getElementById('templateSelect').value;
        const preferences = {
            includeSummary: true,
            includePhoto: false,
            colorScheme: 'professional'
        };

        try {
            const response = await fetch(`${this.API_BASE}/resume/generate`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    userData: { ...this.userData, userId: this.currentUser },
                    templateId: templateId,
                    preferences: preferences
                })
            });

            const data = await response.json();
            
            if (data.success) {
                this.showResumeResults(data);
            }
        } catch (error) {
            console.log('Using demo generation');
            this.simulateResumeGeneration();
        }
    }

    async enhanceContentAI() {
        const content = document.getElementById('contentInput').value;
        const context = {
            role: this.userData.title,
            industry: 'Technology',
            experience: '5+ years'
        };

        this.showLoader('AI is enhancing your content...');

        try {
            const response = await fetch(`${this.API_BASE}/enhance`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    content: content,
                    context: context,
                    enhancementType: 'bullet'
                })
            });

            const data = await response.json();
            
            if (data.success) {
                this.displayEnhancedContent(data);
            }
        } catch (error) {
            console.log('Using AI simulation');
            this.simulateAIEnhancement(content, context);
        }
    }

    async generatePortfolio() {
        this.showLoader('Building your professional portfolio...');

        try {
            const response = await fetch(`${this.API_BASE}/portfolio/generate`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    userData: this.userData,
                    style: 'modern'
                })
            });

            const data = await response.json();
            
            if (data.success) {
                this.displayPortfolio(data);
            }
        } catch (error) {
            console.log('Generating demo portfolio');
            this.simulatePortfolioGeneration();
        }
    }

    async analyzeATS() {
        const resumeContent = this.getResumeContent();
        const jobDescription = document.getElementById('jobDescription').value;

        this.showLoader('Analyzing ATS compatibility...');

        try {
            const response = await fetch(`${this.API_BASE}/analysis/ats`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    content: resumeContent,
                    jobDescription: jobDescription
                })
            });

            const data = await response.json();
            
            if (data.success) {
                this.displayATSResults(data);
            }
        } catch (error) {
            console.log('Running offline ATS analysis');
            this.simulateATSAnalysis();
        }
    }

    // Helper methods
    showLoader(message) {
        const loader = document.getElementById('loader') || this.createLoader();
        loader.querySelector('.loader-message').textContent = message;
        loader.style.display = 'flex';
    }

    hideLoader() {
        const loader = document.getElementById('loader');
        if (loader) loader.style.display = 'none';
    }

    createLoader() {
        const loader = document.createElement('div');
        loader.id = 'loader';
        loader.innerHTML = `
            <div class="loader-content">
                <div class="loader-spinner"></div>
                <div class="loader-message"></div>
            </div>
        `;
        loader.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.8);
            display: none;
            justify-content: center;
            align-items: center;
            z-index: 1000;
            color: white;
        `;
        document.body.appendChild(loader);
        return loader;
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 25px;
            background: ${type === 'success' ? '#4ade80' : type === 'warning' ? '#f59e0b' : '#4361ee'};
            color: white;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 1001;
            animation: slideIn 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    updateProgress() {
        const progress = this.calculateProgress();
        const progressBar = document.getElementById('progressBar');
        const progressText = document.getElementById('progressText');
        
        if (progressBar) {
            progressBar.style.width = `${progress}%`;
        }
        if (progressText) {
            progressText.textContent = `${progress}% Complete`;
        }
    }

    calculateProgress() {
        let score = 0;
        if (this.userData.name) score += 20;
        if (this.userData.title) score += 20;
        if (this.userData.experience?.length > 0) score += 30;
        if (this.userData.skills?.length > 0) score += 30;
        return Math.min(100, score);
    }

    renderResumePreview() {
        const preview = document.getElementById('resumePreview');
        if (!preview) return;

        const template = this.getSelectedTemplate();
        preview.innerHTML = this.generatePreviewHTML(template);
    }

    generatePreviewHTML(template) {
        return `
            <div class="resume-preview ${template}">
                <div class="preview-header">
                    <h2>${this.userData.name || 'Your Name'}</h2>
                    <h3>${this.userData.title || 'Professional Title'}</h3>
                    <div class="contact-preview">
                        ${this.userData.email ? `<span>${this.userData.email}</span>` : ''}
                        ${this.userData.phone ? `<span>${this.userData.phone}</span>` : ''}
                    </div>
                </div>
                ${this.userData.summary ? `
                <div class="preview-section">
                    <h4>Summary</h4>
                    <p>${this.userData.summary}</p>
                </div>
                ` : ''}
                ${this.userData.experience?.length > 0 ? `
                <div class="preview-section">
                    <h4>Experience</h4>
                    ${this.userData.experience.map(exp => `
                        <div class="preview-item">
                            <strong>${exp.position}</strong>
                            <em>${exp.company}</em>
                        </div>
                    `).join('')}
                </div>
                ` : ''}
                ${this.userData.skills?.length > 0 ? `
                <div class="preview-section">
                    <h4>Skills</h4>
                    <div class="skills-preview">
                        ${this.userData.skills.map(skill => `<span>${skill}</span>`).join('')}
                    </div>
                </div>
                ` : ''}
            </div>
        `;
    }

    // Simulation methods for demo
    simulateAPISuccess() {
        this.currentUser = 'user_' + Date.now();
        this.showNotification('Profile saved successfully!', 'success');
        this.updateProgress();
        this.renderResumePreview();
    }

    simulateResumeGeneration() {
        setTimeout(() => {
            this.hideLoader();
            this.showResumeResults({
                success: true,
                downloadUrl: '#',
                previewUrl: '#',
                analysis: {
                    atsScore: 92,
                    keywordMatch: 88,
                    readability: 95
                }
            });
        }, 2000);
    }

    simulateAIEnhancement(content, context) {
        setTimeout(() => {
            this.hideLoader();
            this.displayEnhancedContent({
                success: true,
                original: content,
                enhanced: this.enhanceText(content),
                metrics: {
                    impactIncrease: 35,
                    readabilityScore: 88,
                    keywordOptimization: 75
                }
            });
        }, 1500);
    }

    simulatePortfolioGeneration() {
        setTimeout(() => {
            this.hideLoader();
            this.displayPortfolio({
                success: true,
                html: this.generateDemoPortfolio(),
                analytics: {
                    estimatedViews: 850,
                    seoScore: 78,
                    mobileOptimized: true
                }
            });
        }, 2500);
    }

    simulateATSAnalysis() {
        setTimeout(() => {
            this.hideLoader();
            this.displayATSResults({
                success: true,
                score: 85,
                grade: 'B',
                recommendations: [
                    'Add more keywords from job description',
                    'Include quantifiable achievements',
                    'Use standard section headers'
                ],
                keywordMatches: 12
            });
        }, 1800);
    }

    enhanceText(text) {
        return text.split('.').map(sentence => {
            if (sentence.trim()) {
                const enhanced = sentence.trim().charAt(0).toUpperCase() + sentence.trim().slice(1);
                return `• ${enhanced} - resulting in improved efficiency and measurable outcomes.`;
            }
            return '';
        }).filter(s => s).join('\n');
    }

    generateDemoPortfolio() {
        return `
            <div class="portfolio-demo">
                <h2>${this.userData.name}'s Portfolio</h2>
                <p>Professional portfolio generated with AI assistance</p>
                <!-- Portfolio content would be here -->
            </div>
        `;
    }

    // Data management
    loadUserData() {
        const saved = localStorage.getItem('resumeBuilderData');
        return saved ? JSON.parse(saved) : {
            name: '',
            email: '',
            title: '',
            summary: '',
            experience: [],
            education: [],
            skills: []
        };
    }

    saveUserData() {
        localStorage.setItem('resumeBuilderData', JSON.stringify(this.userData));
    }

    collectExperience() {
        // Collect experience from form
        return [];
    }

    collectEducation() {
        // Collect education from form
        return [];
    }

    collectSkills() {
        // Collect skills from form
        return [];
    }

    validateUserData() {
        return this.userData.name && this.userData.title;
    }

    getResumeContent() {
        return JSON.stringify(this.userData);
    }

    getSelectedTemplate() {
        return document.getElementById('templateSelect').value || 'modern';
    }

    showSection(sectionId) {
        document.querySelectorAll('.section-content').forEach(section => {
            section.style.display = 'none';
        });
        document.getElementById(sectionId).style.display = 'block';
    }

    showDashboard() {
        this.showSection('dashboard');
    }

    loadTemplates() {
        fetch(`${this.API_BASE}/templates`)
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    this.renderTemplates(data.templates);
                }
            })
            .catch(() => {
                this.renderTemplates([]);
            });
    }

    renderTemplates(templates) {
        const container = document.getElementById('templatesContainer');
        if (!container) return;

        container.innerHTML = templates.map(template => `
            <div class="template-card" data-id="${template._id}">
                <div class="template-preview ${template.category}"></div>
                <h4>${template.name}</h4>
                <p>${template.description}</p>
                ${template.isPremium ? '<span class="premium-badge">Premium</span>' : ''}
            </div>
        `).join('');
    }

    showResumeResults(data) {
        const modal = this.createResultsModal(data);
        document.body.appendChild(modal);
    }

    createResultsModal(data) {
        const modal = document.createElement('div');
        modal.className = 'results-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>Resume Generated Successfully</h3>
                    <button class="close-modal">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="results-stats">
                        <div class="stat">
                            <div class="stat-value">${data.analysis.atsScore}%</div>
                            <div class="stat-label">ATS Score</div>
                        </div>
                        <div class="stat">
                            <div class="stat-value">${data.analysis.keywordMatch}%</div>
                            <div class="stat-label">Keyword Match</div>
                        </div>
                        <div class="stat">
                            <div class="stat-value">${data.analysis.readability}%</div>
                            <div class="stat-label">Readability</div>
                        </div>
                    </div>
                    <div class="action-buttons">
                        <a href="${data.downloadUrl}" class="btn btn-primary">Download Resume</a>
                        <a href="${data.previewUrl}" target="_blank" class="btn btn-secondary">Preview</a>
                    </div>
                </div>
            </div>
        `;
        
        modal.querySelector('.close-modal').addEventListener('click', () => modal.remove());
        return modal;
    }

    displayEnhancedContent(data) {
        const container = document.getElementById('enhancedResults');
        if (!container) return;

        container.innerHTML = `
            <div class="enhancement-results">
                <div class="enhancement-header">
                    <h4>AI-Enhanced Content</h4>
                    <div class="enhancement-stats">
                        <span>Impact: +${data.metrics.impactIncrease}%</span>
                        <span>Readability: ${data.metrics.readabilityScore}/100</span>
                    </div>
                </div>
                <div class="enhancement-content">
                    <div class="original">
                        <h5>Original</h5>
                        <p>${data.original}</p>
                    </div>
                    <div class="enhanced">
                        <h5>Enhanced</h5>
                        <p>${data.enhanced}</p>
                    </div>
                </div>
                <div class="enhancement-actions">
                    <button class="btn btn-success" onclick="copyToClipboard('${data.enhanced.replace(/'/g, "\\'")}')">
                        Copy Enhanced Text
                    </button>
                </div>
            </div>
        `;
    }

    displayPortfolio(data) {
        const container = document.getElementById('portfolioPreview');
        if (!container) return;

        container.innerHTML = data.html;
        
        this.showNotification('Portfolio generated successfully!', 'success');
    }

    displayATSResults(data) {
        const container = document.getElementById('atsResults');
        if (!container) return;

        container.innerHTML = `
            <div class="ats-results">
                <div class="ats-score ${data.grade.toLowerCase()}">
                    <div class="score-value">${data.score}</div>
                    <div class="score-grade">Grade: ${data.grade}</div>
                </div>
                <div class="ats-details">
                    <h4>Analysis Results</h4>
                    <ul class="recommendations">
                        ${data.recommendations.map(rec => `<li>${rec}</li>`).join('')}
                    </ul>
                    <div class="keyword-matches">
                        <strong>Keyword Matches:</strong> ${data.keywordMatches}
                    </div>
                </div>
            </div>
        `;
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    window.resumeBuilder = new ResumeBuilder();
    
    // Add CSS for animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
        
        .loader-spinner {
            width: 50px;
            height: 50px;
            border: 5px solid #f3f3f3;
            border-top: 5px solid #4361ee;
            border-radius: 50%;
            animation: spin 1s linear infinite;
            margin-bottom: 15px;
        }
        
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
    `;
    document.head.appendChild(style);
});

function copyToClipboard(text) {
    navigator.clipboard.writeText(text)
        .then(() => alert('Copied to clipboard!'))
        .catch(() => alert('Failed to copy'));
}