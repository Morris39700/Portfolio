// Admin Panel JavaScript
class AdminPanel {
    constructor() {
        this.currentSection = 'dashboard';
        this.projects = [];
        this.messages = [];
        this.personalInfo = {};
        this.skills = {};
        this.init();
    }

    init() {
        this.setupAuth();
    }

    setupAuth() {
        const ADMIN_KEY = 'admin_logged_in';
        const loginScreen = document.getElementById('login-screen');
        const adminContainer = document.querySelector('.admin-container');

        const showLogin = () => {
            if (loginScreen) loginScreen.style.display = 'flex';
            if (adminContainer) adminContainer.style.display = 'none';
        };

        const showAdmin = () => {
            if (loginScreen) loginScreen.style.display = 'none';
            if (adminContainer) adminContainer.style.display = '';
            this.setupEventListeners();
            this.loadData();
            this.updateDashboard();
        };

        // Already logged in?
        if (localStorage.getItem(ADMIN_KEY) === 'true') {
            showAdmin();
        } else {
            showLogin();
        }

        // Handle login form
        const loginForm = document.getElementById('login-form');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const username = (document.getElementById('login-username')?.value || '').trim();
                const password = (document.getElementById('login-password')?.value || '').trim();

                const expected = window.ADMIN_AUTH || { username: 'admin', password: 'admin123' };
                if (username === expected.username && password === expected.password) {
                    localStorage.setItem(ADMIN_KEY, 'true');
                    this.showNotification('Logged in successfully!', 'success');
                    showAdmin();
                } else {
                    this.showNotification('Invalid username or password', 'error');
                }
            });
        }

        // Hook logout to clear flag
        const logoutBtn = document.querySelector('.logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                localStorage.removeItem(ADMIN_KEY);
            });
        }
    }

    setupEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-item[data-section]').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                this.showSection(item.dataset.section);
                // Close sidebar on mobile after navigating
                if (window.innerWidth <= 1024) {
                    const sidebar = document.querySelector('.sidebar');
                    if (sidebar) sidebar.classList.remove('active');
                }
            });
        });

        // Sidebar toggle (hamburger)
        const toggleBtn = document.querySelector('.sidebar-toggle');
        const sidebar = document.querySelector('.sidebar');
        if (toggleBtn && sidebar) {
            toggleBtn.addEventListener('click', () => {
                const isActive = sidebar.classList.toggle('active');
                toggleBtn.classList.toggle('active', isActive);
                toggleBtn.setAttribute('aria-expanded', String(isActive));
            });
        }

        // Modal close buttons
        document.querySelectorAll('.close-modal').forEach(btn => {
            btn.addEventListener('click', () => {
                this.closeAllModals();
            });
        });

        // Click outside modal to close
        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closeAllModals();
                }
            });
        });

        // Project form submission
        document.getElementById('project-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveProject();
        });

        // Message filter
        document.getElementById('message-filter').addEventListener('change', (e) => {
            this.filterMessages(e.target.value);
        });

        // Logout
        document.querySelector('.logout-btn').addEventListener('click', () => {
            this.logout();
        });
    }

    showSection(sectionName) {
        // Hide all sections
        document.querySelectorAll('.content-section').forEach(section => {
            section.classList.remove('active');
        });

        // Show selected section
        document.getElementById(sectionName).classList.add('active');

        // Update navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });
        document.querySelector(`[data-section="${sectionName}"]`).classList.add('active');

        // Update header title
        document.getElementById('section-title').textContent = this.getSectionTitle(sectionName);

        this.currentSection = sectionName;

        // Load section-specific data
        if (sectionName === 'projects') {
            this.loadProjects();
        } else if (sectionName === 'messages') {
            this.loadMessages();
        } else if (sectionName === 'personal') {
            this.loadPersonalInfo();
        } else if (sectionName === 'skills') {
            this.loadSkillsManagement();
        } else if (sectionName === 'images') {
            this.loadImageManagement();
        }
    }

    getSectionTitle(sectionName) {
        const titles = {
            dashboard: 'Dashboard',
            personal: 'Personal Information',
            skills: 'Skills & Technologies',
            projects: 'Manage Projects',
            images: 'Image Management',
            messages: 'Contact Messages',
            settings: 'Admin Settings'
        };
        return titles[sectionName] || 'Dashboard';
    }

    // Personal Information Management
    loadPersonalInfo() {
        if (!this.personalInfo) return;

        document.getElementById('personal-name').value = this.personalInfo.name || '';
        document.getElementById('personal-title').value = this.personalInfo.title || '';
        document.getElementById('personal-description').value = this.personalInfo.description || '';
        document.getElementById('personal-about1').value = this.personalInfo.aboutText?.[0] || '';
        document.getElementById('personal-about2').value = this.personalInfo.aboutText?.[1] || '';

        // Load stats
        if (this.personalInfo.stats) {
            document.getElementById('stat1-number').value = this.personalInfo.stats[0]?.number || '';
            document.getElementById('stat1-label').value = this.personalInfo.stats[0]?.label || '';
            document.getElementById('stat2-number').value = this.personalInfo.stats[1]?.number || '';
            document.getElementById('stat2-label').value = this.personalInfo.stats[1]?.label || '';
            document.getElementById('stat3-number').value = this.personalInfo.stats[2]?.number || '';
            document.getElementById('stat3-label').value = this.personalInfo.stats[2]?.label || '';
        }

        // Load contact info
        if (this.personalInfo.contact) {
            document.getElementById('contact-email').value = this.personalInfo.contact.email || '';
            document.getElementById('contact-phone').value = this.personalInfo.contact.phone || '';
            document.getElementById('contact-location').value = this.personalInfo.contact.location || '';
        }

        // Load social links
        if (this.personalInfo.social) {
            document.getElementById('social-github').value = this.personalInfo.social.github || '';
            document.getElementById('social-linkedin').value = this.personalInfo.social.linkedin || '';
            document.getElementById('social-twitter').value = this.personalInfo.social.twitter || '';
            document.getElementById('social-instagram').value = this.personalInfo.social.instagram || '';
        }
    }

    savePersonalInfo() {
        const personalInfo = {
            name: document.getElementById('personal-name').value,
            title: document.getElementById('personal-title').value,
            description: document.getElementById('personal-description').value,
            aboutText: [
                document.getElementById('personal-about1').value,
                document.getElementById('personal-about2').value
            ],
            stats: [
                {
                    number: document.getElementById('stat1-number').value,
                    label: document.getElementById('stat1-label').value
                },
                {
                    number: document.getElementById('stat2-number').value,
                    label: document.getElementById('stat2-label').value
                },
                {
                    number: document.getElementById('stat3-number').value,
                    label: document.getElementById('stat3-label').value
                }
            ],
            contact: {
                email: document.getElementById('contact-email').value,
                phone: document.getElementById('contact-phone').value,
                location: document.getElementById('contact-location').value
            },
            social: {
                github: document.getElementById('social-github').value,
                linkedin: document.getElementById('social-linkedin').value,
                twitter: document.getElementById('social-twitter').value,
                instagram: document.getElementById('social-instagram').value
            }
        };

        portfolioDB.updatePersonalInfo(personalInfo);
        portfolioDB.updateLastUpdate();
        this.personalInfo = portfolioDB.getPersonalInfo();
        
        this.showNotification('Personal information saved successfully!', 'success');
    }

    // Skills Management
    loadSkillsManagement() {
        if (!this.skills) return;

        this.loadSkillsCategory('frontend');
        this.loadSkillsCategory('backend');
        this.loadSkillsCategory('tools');
        this.loadSkillsDropdown();
    }

    loadSkillsDropdown() {
        const predefinedSkills = {
            frontend: [
                { name: "HTML5", icon: "fab fa-html5" },
                { name: "CSS3", icon: "fab fa-css3-alt" },
                { name: "JavaScript", icon: "fab fa-js-square" },
                { name: "TypeScript", icon: "fab fa-js-square" },
                { name: "React", icon: "fab fa-react" },
                { name: "Vue.js", icon: "fab fa-vuejs" },
                { name: "Angular", icon: "fab fa-angular" },
                { name: "Svelte", icon: "fas fa-code" },
                { name: "Next.js", icon: "fas fa-code" },
                { name: "Nuxt.js", icon: "fas fa-code" },
                { name: "Tailwind CSS", icon: "fas fa-palette" },
                { name: "Bootstrap", icon: "fab fa-bootstrap" },
                { name: "Sass", icon: "fab fa-sass" },
                { name: "Less", icon: "fas fa-code" },
                { name: "Webpack", icon: "fas fa-box" },
                { name: "Vite", icon: "fas fa-bolt" },
                { name: "jQuery", icon: "fas fa-code" },
                { name: "Redux", icon: "fas fa-sync" },
                { name: "GraphQL", icon: "fas fa-project-diagram" },
                { name: "REST API", icon: "fas fa-server" }
            ],
            backend: [
                { name: "Node.js", icon: "fab fa-node-js" },
                { name: "Python", icon: "fab fa-python" },
                { name: "Java", icon: "fab fa-java" },
                { name: "C#", icon: "fas fa-code" },
                { name: "PHP", icon: "fab fa-php" },
                { name: "Ruby", icon: "fas fa-gem" },
                { name: "Go", icon: "fas fa-code" },
                { name: "Rust", icon: "fas fa-code" },
                { name: "Express.js", icon: "fas fa-server" },
                { name: "Django", icon: "fab fa-python" },
                { name: "Flask", icon: "fab fa-python" },
                { name: "Spring Boot", icon: "fab fa-java" },
                { name: "Laravel", icon: "fab fa-php" },
                { name: "Ruby on Rails", icon: "fas fa-gem" },
                { name: "FastAPI", icon: "fab fa-python" },
                { name: "ASP.NET", icon: "fas fa-code" },
                { name: "Koa.js", icon: "fas fa-server" },
                { name: "NestJS", icon: "fas fa-server" },
                { name: "Socket.io", icon: "fas fa-plug" },
                { name: "JWT", icon: "fas fa-key" },
                { name: "OAuth", icon: "fas fa-shield-alt" }
            ],
            tools: [
                { name: "Git", icon: "fab fa-git-alt" },
                { name: "GitHub", icon: "fab fa-github" },
                { name: "GitLab", icon: "fab fa-gitlab" },
                { name: "Docker", icon: "fab fa-docker" },
                { name: "Kubernetes", icon: "fas fa-ship" },
                { name: "AWS", icon: "fab fa-aws" },
                { name: "Azure", icon: "fab fa-microsoft" },
                { name: "Google Cloud", icon: "fab fa-google" },
                { name: "Firebase", icon: "fas fa-fire" },
                { name: "MongoDB", icon: "fas fa-database" },
                { name: "PostgreSQL", icon: "fas fa-database" },
                { name: "MySQL", icon: "fas fa-database" },
                { name: "Redis", icon: "fas fa-database" },
                { name: "Elasticsearch", icon: "fas fa-search" },
                { name: "Jenkins", icon: "fas fa-cogs" },
                { name: "Travis CI", icon: "fas fa-sync" },
                { name: "CircleCI", icon: "fas fa-circle" },
                { name: "Vercel", icon: "fas fa-rocket" },
                { name: "Netlify", icon: "fas fa-globe" },
                { name: "Heroku", icon: "fas fa-cloud" },
                { name: "DigitalOcean", icon: "fas fa-droplet" },
                { name: "Nginx", icon: "fas fa-server" },
                { name: "Apache", icon: "fas fa-server" },
                { name: "Linux", icon: "fab fa-linux" },
                { name: "Ubuntu", icon: "fab fa-ubuntu" },
                { name: "CentOS", icon: "fab fa-centos" },
                { name: "Vagrant", icon: "fas fa-box" },
                { name: "Terraform", icon: "fas fa-mountain" },
                { name: "Ansible", icon: "fas fa-play" },
                { name: "Puppet", icon: "fas fa-puppet" },
                { name: "Chef", icon: "fas fa-utensils" },
                { name: "Selenium", icon: "fas fa-robot" },
                { name: "Jest", icon: "fas fa-vial" },
                { name: "Mocha", icon: "fas fa-coffee" },
                { name: "Cypress", icon: "fas fa-shield" },
                { name: "Postman", icon: "fas fa-paper-plane" },
                { name: "Insomnia", icon: "fas fa-moon" },
                { name: "Swagger", icon: "fas fa-file-alt" },
                { name: "Jira", icon: "fab fa-jira" },
                { name: "Trello", icon: "fab fa-trello" },
                { name: "Asana", icon: "fas fa-tasks" },
                { name: "Slack", icon: "fab fa-slack" },
                { name: "Discord", icon: "fab fa-discord" },
                { name: "Figma", icon: "fab fa-figma" },
                { name: "Adobe XD", icon: "fas fa-palette" },
                { name: "Sketch", icon: "fas fa-pencil-ruler" },
                { name: "Photoshop", icon: "fab fa-adobe" },
                { name: "Illustrator", icon: "fab fa-adobe" },
                { name: "InDesign", icon: "fab fa-adobe" },
                { name: "Responsive Design", icon: "fas fa-mobile-alt" },
                { name: "Progressive Web Apps", icon: "fas fa-mobile-alt" },
                { name: "Single Page Applications", icon: "fas fa-window-maximize" },
                { name: "Microservices", icon: "fas fa-cubes" },
                { name: "Serverless", icon: "fas fa-cloud" },
                { name: "API Development", icon: "fas fa-code" },
                { name: "Database Design", icon: "fas fa-database" },
                { name: "System Architecture", icon: "fas fa-sitemap" },
                { name: "DevOps", icon: "fas fa-infinity" },
                { name: "CI/CD", icon: "fas fa-sync" },
                { name: "Agile", icon: "fas fa-users" },
                { name: "Scrum", icon: "fas fa-tasks" },
                { name: "Kanban", icon: "fas fa-columns" },
                { name: "Test Driven Development", icon: "fas fa-vial" },
                { name: "Behavior Driven Development", icon: "fas fa-comments" },
                { name: "Code Review", icon: "fas fa-eye" },
                { name: "Pair Programming", icon: "fas fa-users" },
                { name: "Mentoring", icon: "fas fa-chalkboard-teacher" },
                { name: "Technical Writing", icon: "fas fa-pen" },
                { name: "Documentation", icon: "fas fa-book" },
                { name: "Performance Optimization", icon: "fas fa-tachometer-alt" },
                { name: "Security", icon: "fas fa-shield-alt" },
                { name: "SEO", icon: "fas fa-search" },
                { name: "Accessibility", icon: "fas fa-universal-access" },
                { name: "Internationalization", icon: "fas fa-globe" },
                { name: "Localization", icon: "fas fa-language" }
            ]
        };

        // Create dropdown for each category
        ['frontend', 'backend', 'tools'].forEach(category => {
            const dropdown = document.getElementById(`${category}-skills-dropdown`);
            if (dropdown) {
                dropdown.innerHTML = `
                    <option value="">Select a skill to add...</option>
                    ${predefinedSkills[category].map(skill => 
                        `<option value="${skill.name}|${skill.icon}">${skill.name}</option>`
                    ).join('')}
                `;
            }
        });
    }

    loadSkillsCategory(category) {
        const container = document.getElementById(`${category}-skills`);
        const skills = this.skills[category] || [];

        container.innerHTML = skills.map((skill, index) => `
            <div class="skill-item-admin">
                <div class="skill-item-left">
                    <i class="${skill.icon}"></i>
                    <span>${skill.name}</span>
                </div>
                <button class="btn btn-small btn-danger" onclick="adminPanel.removeSkill('${category}', ${index})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `).join('');
    }

    addSkill(category) {
        const dropdown = document.getElementById(`${category}-skills-dropdown`);
        const customSkillInput = document.getElementById(`new-${category}-skill`);
        const customIconInput = document.getElementById(`new-${category}-icon`);

        let skillName, iconClass;

        // Check if dropdown has a selected value
        if (dropdown && dropdown.value) {
            const [name, icon] = dropdown.value.split('|');
            skillName = name;
            iconClass = icon;
        } else {
            // Use custom input values
            skillName = customSkillInput.value.trim();
            iconClass = customIconInput.value.trim();
        }

        if (!skillName || !iconClass) {
            this.showNotification('Please select a skill from the dropdown or enter custom skill details', 'error');
            return;
        }

        // Check if skill already exists
        const existingSkills = this.skills[category] || [];
        const skillExists = existingSkills.some(skill => skill.name.toLowerCase() === skillName.toLowerCase());
        
        if (skillExists) {
            this.showNotification(`${skillName} is already in your ${category} skills`, 'error');
            return;
        }

        const newSkill = {
            name: skillName,
            icon: iconClass
        };

        portfolioDB.addSkill(category, newSkill);
        this.skills = portfolioDB.getSkills();
        this.loadSkillsCategory(category);

        // Clear inputs
        if (dropdown) dropdown.value = '';
        if (customSkillInput) customSkillInput.value = '';
        if (customIconInput) customIconInput.value = '';

        this.showNotification(`${skillName} added successfully!`, 'success');
    }

    removeSkill(category, index) {
        portfolioDB.removeSkill(category, index);
        this.skills = portfolioDB.getSkills();
        this.loadSkillsCategory(category);
        this.showNotification('Skill removed successfully!', 'success');
    }

    saveSkills() {
        portfolioDB.updateLastUpdate();
        this.showNotification('Skills updated successfully!', 'success');
    }

    // Image Management
    loadImageManagement() {
        this.setupImageUploads();
        this.loadCurrentImages();
        this.loadProjectImages();
    }

    setupImageUploads() {
        // Profile image upload
        document.getElementById('profile-image-input').addEventListener('change', (e) => {
            this.handleImageUpload(e, 'profile');
        });

        // Hero image upload
        document.getElementById('hero-image-input').addEventListener('change', (e) => {
            this.handleImageUpload(e, 'hero');
        });
    }

    handleImageUpload(event, imageType) {
        const file = event.target.files[0];
        if (!file) return;

        // Validate file type
        if (!file.type.startsWith('image/')) {
            this.showNotification('Please select a valid image file', 'error');
            return;
        }

        // Validate file size (5MB limit)
        if (file.size > 5 * 1024 * 1024) {
            this.showNotification('Image file size must be less than 5MB', 'error');
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            const imageData = e.target.result;
            portfolioDB.saveImage(imageData, imageType);
            this.loadCurrentImages();
            this.showNotification(`${imageType} image uploaded successfully!`, 'success');
        };
        reader.readAsDataURL(file);
    }

    loadCurrentImages() {
        // Load profile image
        const profileImage = portfolioDB.getImage('profile');
        const profileContainer = document.getElementById('current-profile-image');
        
        if (profileImage) {
            profileContainer.innerHTML = `<img src="${profileImage}" alt="Profile picture">`;
        } else {
            profileContainer.innerHTML = `
                <i class="fas fa-user-circle"></i>
                <p>No profile image uploaded</p>
            `;
        }

        // Load hero image
        const heroImage = portfolioDB.getImage('hero');
        const heroContainer = document.getElementById('current-hero-image');
        
        if (heroImage) {
            heroContainer.innerHTML = `<img src="${heroImage}" alt="Hero background">`;
        } else {
            heroContainer.innerHTML = `
                <i class="fas fa-image"></i>
                <p>No hero background uploaded</p>
            `;
        }
    }

    loadProjectImages() {
        const container = document.getElementById('project-images-list');
        const projectsWithImages = this.projects.filter(p => p.image);

        if (projectsWithImages.length === 0) {
            container.innerHTML = '<p class="no-data">No project images uploaded yet</p>';
            return;
        }

        container.innerHTML = projectsWithImages.map(project => `
            <div class="project-image-item">
                <img src="${project.image}" alt="${project.title}">
                <h4>${project.title}</h4>
            </div>
        `).join('');
    }

    removeImage(imageType) {
        if (confirm(`Are you sure you want to remove the ${imageType} image?`)) {
            portfolioDB.saveImage(null, imageType);
            this.loadCurrentImages();
            this.showNotification(`${imageType} image removed successfully!`, 'success');
        }
    }

    async loadData() {
        try {
            // Load all data from the database
            this.projects = portfolioDB.getAllProjects();
            this.messages = portfolioDB.getAllMessages();
            this.personalInfo = portfolioDB.getPersonalInfo();
            this.skills = portfolioDB.getSkills();
        } catch (error) {
            console.error('Error loading data:', error);
        }
    }

    getDefaultProjects() {
        return [
            {
                id: 1,
                title: "E-Commerce Platform",
                description: "A full-stack e-commerce solution with React frontend, Node.js backend, and MongoDB database. Features include user authentication, payment integration, and admin dashboard.",
                technologies: ["React", "Node.js", "MongoDB"],
                demoLink: "#",
                githubLink: "#",
                icon: "fas fa-project-diagram"
            },
            {
                id: 2,
                title: "Task Management App",
                description: "A responsive task management application with drag-and-drop functionality, real-time updates, and team collaboration features. Built with Vue.js and Firebase.",
                technologies: ["Vue.js", "Firebase", "CSS3"],
                demoLink: "#",
                githubLink: "#",
                icon: "fas fa-mobile-alt"
            },
            {
                id: 3,
                title: "Data Visualization Dashboard",
                description: "An interactive dashboard for data analysis and visualization. Features multiple chart types, real-time data updates, and export functionality.",
                technologies: ["Python", "D3.js", "Flask"],
                demoLink: "#",
                githubLink: "#",
                icon: "fas fa-chart-line"
            },
            {
                id: 4,
                title: "AI Chatbot",
                description: "A conversational AI chatbot built with natural language processing. Integrates with multiple platforms and provides intelligent responses.",
                technologies: ["Python", "TensorFlow", "NLP"],
                demoLink: "#",
                githubLink: "#",
                icon: "fas fa-robot"
            }
        ];
    }

    updateDashboard() {
        // Get statistics from database
        const stats = portfolioDB.getStats();
        
        // Update statistics
        document.getElementById('total-projects').textContent = stats.totalProjects;
        document.getElementById('total-messages').textContent = stats.unreadMessages;
        document.getElementById('total-views').textContent = stats.portfolioViews;
        document.getElementById('last-update').textContent = this.formatLastUpdate(stats.lastUpdate);

        // Load recent messages
        this.loadRecentMessages();
    }

    formatLastUpdate(lastUpdate) {
        if (!lastUpdate || lastUpdate === 'Never') return 'Today';
        
        const date = new Date(lastUpdate);
        const today = new Date();
        const diffTime = Math.abs(today - date);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        if (diffDays === 0) return 'Today';
        if (diffDays === 1) return 'Yesterday';
        return `${diffDays} days ago`;
    }

    loadRecentMessages() {
        const recentMessagesList = document.getElementById('recent-messages-list');
        const recentMessages = this.messages.slice(0, 5);

        if (recentMessages.length === 0) {
            recentMessagesList.innerHTML = '<p class="no-data">No messages yet</p>';
            return;
        }

        recentMessagesList.innerHTML = recentMessages.map(message => `
            <div class="message-item ${message.read ? '' : 'unread'}" onclick="adminPanel.showMessageDetails(${message.id})">
                <div class="message-header">
                    <span class="message-sender">${message.name}</span>
                    <span class="message-date">${this.formatDate(message.date)}</span>
                </div>
                <div class="message-subject">${message.subject}</div>
                <div class="message-preview">${message.message.substring(0, 100)}${message.message.length > 100 ? '...' : ''}</div>
            </div>
        `).join('');
    }

    loadProjects() {
        const tableBody = document.getElementById('projects-table-body');
        
        tableBody.innerHTML = this.projects.map(project => `
            <tr>
                <td>
                    <div class="project-icon">
                        <i class="${project.icon}"></i>
                    </div>
                </td>
                <td>
                    <strong>${project.title}</strong>
                </td>
                <td>${project.description.substring(0, 100)}${project.description.length > 100 ? '...' : ''}</td>
                <td>
                    <div class="tech-tags">
                        ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                    </div>
                </td>
                <td>
                    <div class="project-actions">
                        <button class="btn btn-small btn-primary" onclick="adminPanel.editProject(${project.id})">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn btn-small btn-danger" onclick="adminPanel.deleteProject(${project.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
    }

    loadMessages() {
        const messagesList = document.getElementById('messages-list');
        
        if (this.messages.length === 0) {
            messagesList.innerHTML = '<p class="no-data">No messages yet</p>';
            return;
        }

        messagesList.innerHTML = this.messages.map(message => `
            <div class="message-item ${message.read ? '' : 'unread'}" onclick="adminPanel.showMessageDetails(${message.id})">
                <div class="message-header">
                    <span class="message-sender">${message.name}</span>
                    <span class="message-date">${this.formatDate(message.date)}</span>
                </div>
                <div class="message-subject">${message.subject}</div>
                <div class="message-preview">${message.message.substring(0, 150)}${message.message.length > 150 ? '...' : ''}</div>
            </div>
        `).join('');
    }

    filterMessages(filter) {
        const messagesList = document.getElementById('messages-list');
        let filteredMessages = this.messages;

        if (filter === 'unread') {
            filteredMessages = this.messages.filter(m => !m.read);
        } else if (filter === 'read') {
            filteredMessages = this.messages.filter(m => m.read);
        }

        if (filteredMessages.length === 0) {
            messagesList.innerHTML = '<p class="no-data">No messages found</p>';
            return;
        }

        messagesList.innerHTML = filteredMessages.map(message => `
            <div class="message-item ${message.read ? '' : 'unread'}" onclick="adminPanel.showMessageDetails(${message.id})">
                <div class="message-header">
                    <span class="message-sender">${message.name}</span>
                    <span class="message-date">${this.formatDate(message.date)}</span>
                </div>
                <div class="message-subject">${message.subject}</div>
                <div class="message-preview">${message.message.substring(0, 150)}${message.message.length > 150 ? '...' : ''}</div>
            </div>
        `).join('');
    }

    showAddProjectModal() {
        document.getElementById('modal-title').textContent = 'Add New Project';
        document.getElementById('project-form').reset();
        document.getElementById('project-modal').classList.add('active');
    }

    editProject(projectId) {
        const project = this.projects.find(p => p.id === projectId);
        if (!project) return;

        document.getElementById('modal-title').textContent = 'Edit Project';
        document.getElementById('project-title').value = project.title;
        document.getElementById('project-description').value = project.description;
        document.getElementById('project-technologies').value = project.technologies.join(', ');
        document.getElementById('project-icon').value = project.icon;
        document.getElementById('project-demo').value = project.demoLink;
        document.getElementById('project-github').value = project.githubLink;

        // Store project ID for editing
        document.getElementById('project-form').dataset.editId = projectId;
        document.getElementById('project-modal').classList.add('active');
    }

    async saveProject() {
        const form = document.getElementById('project-form');
        const editId = form.dataset.editId;

        const projectData = {
            title: document.getElementById('project-title').value,
            description: document.getElementById('project-description').value,
            technologies: document.getElementById('project-technologies').value.split(',').map(t => t.trim()).filter(t => t),
            icon: document.getElementById('project-icon').value,
            demoLink: document.getElementById('project-demo').value,
            githubLink: document.getElementById('project-github').value
        };

        if (editId) {
            // Update existing project
            const index = this.projects.findIndex(p => p.id === parseInt(editId));
            if (index !== -1) {
                this.projects[index] = { ...this.projects[index], ...projectData };
            }
        } else {
            // Add new project
            projectData.id = Date.now();
            this.projects.push(projectData);
        }

        // Save to database
        if (editId) {
            portfolioDB.updateProject(parseInt(editId), projectData);
        } else {
            portfolioDB.addProject(projectData);
        }
        portfolioDB.updateLastUpdate();

        // Update dashboard and close modal
        this.updateDashboard();
        if (this.currentSection === 'projects') {
            this.loadProjects();
        }
        this.closeAllModals();

        // Show success message
        this.showNotification('Project saved successfully!', 'success');
    }

    deleteProject(projectId) {
        if (confirm('Are you sure you want to delete this project?')) {
            portfolioDB.deleteProject(projectId);
            portfolioDB.updateLastUpdate();
            
            // Reload data from database
            this.loadData();

            this.updateDashboard();
            if (this.currentSection === 'projects') {
                this.loadProjects();
            }

            this.showNotification('Project deleted successfully!', 'success');
        }
    }

    showMessageDetails(messageId) {
        const message = this.messages.find(m => m.id === messageId);
        if (!message) return;

        document.getElementById('message-details').innerHTML = `
            <div class="message-detail-content">
                <div class="message-detail-header">
                    <div class="message-detail-sender">
                        <strong>From:</strong> ${message.name} (${message.email})
                    </div>
                    <div class="message-detail-date">
                        <strong>Date:</strong> ${this.formatDate(message.date)}
                    </div>
                </div>
                <div class="message-detail-subject">
                    <strong>Subject:</strong> ${message.subject}
                </div>
                <div class="message-detail-body">
                    <strong>Message:</strong><br>
                    ${message.message.replace(/\n/g, '<br>')}
                </div>
            </div>
        `;

        document.getElementById('message-modal').classList.add('active');
        document.getElementById('message-modal').dataset.messageId = messageId;
    }

    markAsRead() {
        const messageId = parseInt(document.getElementById('message-modal').dataset.messageId);
        
        if (portfolioDB.markMessageAsRead(messageId)) {
            // Reload data from database
            this.loadData();
            
            this.updateDashboard();
            if (this.currentSection === 'messages') {
                this.loadMessages();
            }
        }

        this.closeAllModals();
        this.showNotification('Message marked as read!', 'success');
    }

    closeAllModals() {
        document.querySelectorAll('.modal').forEach(modal => {
            modal.classList.remove('active');
        });
        delete document.getElementById('project-form').dataset.editId;
    }

    saveSettings() {
        const settings = {
            adminEmail: document.getElementById('admin-email').value,
            notificationEmail: document.getElementById('notification-email').value,
            autoNotify: document.getElementById('auto-notify').checked
        };

        localStorage.setItem('admin_settings', JSON.stringify(settings));
        this.showNotification('Settings saved successfully!', 'success');
    }

    logout() {
        if (confirm('Are you sure you want to logout?')) {
            try { localStorage.removeItem('admin_logged_in'); } catch (e) {}
            const loginScreen = document.getElementById('login-screen');
            const adminContainer = document.querySelector('.admin-container');
            if (loginScreen) loginScreen.style.display = 'flex';
            if (adminContainer) adminContainer.style.display = 'none';
        }
    }

    refreshData() {
        this.loadData();
        this.updateDashboard();
        if (this.currentSection === 'projects') {
            this.loadProjects();
        } else if (this.currentSection === 'messages') {
            this.loadMessages();
        }
        this.showNotification('Data refreshed successfully!', 'success');
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-message">${message}</span>
                <button class="notification-close">&times;</button>
            </div>
        `;

        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
            z-index: 10000;
            max-width: 400px;
            animation: slideInRight 0.3s ease-out;
        `;

        // Add to page
        document.body.appendChild(notification);

        // Close button functionality
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            notification.remove();
        });

        // Auto-remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 5000);
    }
}

// Initialize admin panel when DOM is loaded
let adminPanel;
document.addEventListener('DOMContentLoaded', () => {
    adminPanel = new AdminPanel();
});

// Global functions for onclick handlers
function showAddProjectModal() {
    adminPanel.showAddProjectModal();
}

function closeProjectModal() {
    adminPanel.closeAllModals();
}

function closeMessageModal() {
    adminPanel.closeAllModals();
}

function markAsRead() {
    adminPanel.markAsRead();
}

function saveSettings() {
    adminPanel.saveSettings();
}

function refreshData() {
    adminPanel.refreshData();
}

// Personal Info functions
function savePersonalInfo() {
    adminPanel.savePersonalInfo();
}

// Skills functions
function addSkill(category) {
    adminPanel.addSkill(category);
}

function saveSkills() {
    adminPanel.saveSkills();
}

// Image functions
function removeImage(imageType) {
    adminPanel.removeImage(imageType);
}

// Add CSS for tech tags and other elements
const additionalStyles = `
    .tech-tags {
        display: flex;
        flex-wrap: wrap;
        gap: 0.25rem;
    }
    
    .tech-tag {
        background: #e0e7ff;
        color: #3730a3;
        padding: 0.25rem 0.5rem;
        border-radius: 12px;
        font-size: 0.75rem;
        font-weight: 500;
    }
    
    .project-icon {
        width: 40px;
        height: 40px;
        background: linear-gradient(135deg, #667eea, #764ba2);
        border-radius: 8px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-size: 1.25rem;
    }
    
    .no-data {
        text-align: center;
        color: #6b7280;
        padding: 2rem;
        font-style: italic;
    }
    
    .message-detail-content {
        padding: 1.5rem;
    }
    
    .message-detail-header {
        margin-bottom: 1rem;
        padding-bottom: 1rem;
        border-bottom: 1px solid #e5e7eb;
    }
    
    .message-detail-sender,
    .message-detail-date {
        margin-bottom: 0.5rem;
    }
    
    .message-detail-subject {
        margin-bottom: 1rem;
        font-weight: 600;
        color: #1f2937;
    }
    
    .message-detail-body {
        line-height: 1.6;
        color: #374151;
    }
    
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;

// Add styles to document
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);
