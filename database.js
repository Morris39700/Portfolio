// Database Configuration and Functions
// This file handles all database operations for the portfolio

class PortfolioDatabase {
    constructor() {
        this.storageKey = 'portfolio_data';
        this.init();
    }

    init() {
        // Initialize database with default data if empty
        if (!localStorage.getItem(this.storageKey)) {
            this.initializeDefaultData();
        }
    }

    initializeDefaultData() {
        const defaultData = {
            personalInfo: {
                name: "Achia",
                title: "Full Stack Developer & Creative Problem Solver",
                description: "I create innovative digital solutions that make a difference. Passionate about clean code, user experience, and cutting-edge technology.",
                aboutText: [
                    "I'm a passionate developer with a love for creating meaningful digital experiences. With expertise in both frontend and backend development, I bring ideas to life through clean, efficient code and intuitive user interfaces.",
                    "When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, or sharing knowledge with the developer community."
                ],
                stats: [
                    { number: "3+", label: "Years Experience" },
                    { number: "20+", label: "Projects Completed" },
                    { number: "15+", label: "Happy Clients" }
                ],
                contact: {
                    email: "achia@example.com",
                    phone: "+1 (555) 123-4567",
                    location: "Your City, Country"
                },
                social: {
                    github: "#",
                    linkedin: "#",
                    twitter: "#",
                    instagram: "#"
                },
                profileImage: null,
                heroImage: null
            },
            skills: {
                frontend: [
                    { name: "HTML5", icon: "fab fa-html5" },
                    { name: "CSS3", icon: "fab fa-css3-alt" },
                    { name: "JavaScript", icon: "fab fa-js-square" },
                    { name: "React", icon: "fab fa-react" },
                    { name: "Vue.js", icon: "fab fa-vuejs" }
                ],
                backend: [
                    { name: "Node.js", icon: "fab fa-node-js" },
                    { name: "Python", icon: "fab fa-python" },
                    { name: "MongoDB", icon: "fas fa-database" },
                    { name: "Express.js", icon: "fas fa-server" }
                ],
                tools: [
                    { name: "Git", icon: "fab fa-git-alt" },
                    { name: "Docker", icon: "fab fa-docker" },
                    { name: "AWS", icon: "fab fa-aws" },
                    { name: "Responsive Design", icon: "fas fa-mobile-alt" }
                ]
            },
            projects: [
                {
                    id: 1,
                    title: "E-Commerce Platform",
                    description: "A full-stack e-commerce solution with React frontend, Node.js backend, and MongoDB database. Features include user authentication, payment integration, and admin dashboard.",
                    technologies: ["React", "Node.js", "MongoDB"],
                    demoLink: "#",
                    githubLink: "#",
                    icon: "fas fa-project-diagram",
                    featured: true,
                    order: 1
                },
                {
                    id: 2,
                    title: "Task Management App",
                    description: "A responsive task management application with drag-and-drop functionality, real-time updates, and team collaboration features. Built with Vue.js and Firebase.",
                    technologies: ["Vue.js", "Firebase", "CSS3"],
                    demoLink: "#",
                    githubLink: "#",
                    icon: "fas fa-mobile-alt",
                    featured: true,
                    order: 2
                },
                {
                    id: 3,
                    title: "Data Visualization Dashboard",
                    description: "An interactive dashboard for data analysis and visualization. Features multiple chart types, real-time data updates, and export functionality.",
                    technologies: ["Python", "D3.js", "Flask"],
                    demoLink: "#",
                    githubLink: "#",
                    icon: "fas fa-chart-line",
                    featured: true,
                    order: 3
                },
                {
                    id: 4,
                    title: "AI Chatbot",
                    description: "A conversational AI chatbot built with natural language processing. Integrates with multiple platforms and provides intelligent responses.",
                    technologies: ["Python", "TensorFlow", "NLP"],
                    demoLink: "#",
                    githubLink: "#",
                    icon: "fas fa-robot",
                    featured: true,
                    order: 4
                }
            ],
            messages: [],
            settings: {
                adminEmail: "admin@example.com",
                notificationEmail: "notifications@example.com",
                autoNotify: true,
                portfolioViews: 0,
                lastUpdate: new Date().toISOString()
            }
        };

        localStorage.setItem(this.storageKey, JSON.stringify(defaultData));
    }

    // Project Management
    getAllProjects() {
        const data = this.getData();
        return data.projects.sort((a, b) => a.order - b.order);
    }

    getFeaturedProjects() {
        const data = this.getData();
        return data.projects.filter(p => p.featured).sort((a, b) => a.order - b.order);
    }

    getProjectById(id) {
        const data = this.getData();
        return data.projects.find(p => p.id === id);
    }

    addProject(project) {
        const data = this.getData();
        project.id = Date.now();
        project.order = data.projects.length + 1;
        project.featured = true;
        data.projects.push(project);
        this.saveData(data);
        return project;
    }

    updateProject(id, updates) {
        const data = this.getData();
        const index = data.projects.findIndex(p => p.id === id);
        if (index !== -1) {
            data.projects[index] = { ...data.projects[index], ...updates };
            this.saveData(data);
            return data.projects[index];
        }
        return null;
    }

    deleteProject(id) {
        const data = this.getData();
        data.projects = data.projects.filter(p => p.id !== id);
        // Reorder remaining projects
        data.projects.forEach((project, index) => {
            project.order = index + 1;
        });
        this.saveData(data);
        return true;
    }

    // Message Management
    getAllMessages() {
        const data = this.getData();
        return data.messages.sort((a, b) => new Date(b.date) - new Date(a.date));
    }

    getUnreadMessages() {
        const data = this.getData();
        return data.messages.filter(m => !m.read);
    }

    addMessage(message) {
        const data = this.getData();
        message.id = Date.now();
        message.date = new Date().toISOString();
        message.read = false;
        data.messages.unshift(message);
        this.saveData(data);
        return message;
    }

    markMessageAsRead(id) {
        const data = this.getData();
        const message = data.messages.find(m => m.id === id);
        if (message) {
            message.read = true;
            this.saveData(data);
            return true;
        }
        return false;
    }

    deleteMessage(id) {
        const data = this.getData();
        data.messages = data.messages.filter(m => m.id !== id);
        this.saveData(data);
        return true;
    }

    // Settings Management
    getSettings() {
        const data = this.getData();
        return data.settings;
    }

    updateSettings(updates) {
        const data = this.getData();
        data.settings = { ...data.settings, ...updates };
        this.saveData(data);
        return data.settings;
    }

    incrementPortfolioViews() {
        const data = this.getData();
        data.settings.portfolioViews = (data.settings.portfolioViews || 0) + 1;
        this.saveData(data);
        return data.settings.portfolioViews;
    }

    updateLastUpdate() {
        const data = this.getData();
        data.settings.lastUpdate = new Date().toISOString();
        this.saveData(data);
        return data.settings.lastUpdate;
    }

    // Utility Methods
    getData() {
        try {
            return JSON.parse(localStorage.getItem(this.storageKey)) || {};
        } catch (error) {
            console.error('Error parsing database data:', error);
            return {};
        }
    }

    saveData(data) {
        try {
            localStorage.setItem(this.storageKey, JSON.stringify(data));
            return true;
        } catch (error) {
            console.error('Error saving database data:', error);
            return false;
        }
    }

    // Database Export/Import (for backup purposes)
    exportData() {
        const data = this.getData();
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `portfolio_backup_${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);
    }

    importData(jsonData) {
        try {
            const data = JSON.parse(jsonData);
            if (data.projects && data.messages && data.settings) {
                localStorage.setItem(this.storageKey, JSON.stringify(data));
                return true;
            }
            return false;
        } catch (error) {
            console.error('Error importing data:', error);
            return false;
        }
    }

    // Clear all data (use with caution!)
    clearAllData() {
        localStorage.removeItem(this.storageKey);
        this.initializeDefaultData();
    }

    // Personal Information Management
    getPersonalInfo() {
        const data = this.getData();
        return data.personalInfo;
    }

    updatePersonalInfo(updates) {
        const data = this.getData();
        data.personalInfo = { ...data.personalInfo, ...updates };
        this.saveData(data);
        return data.personalInfo;
    }

    // Skills Management
    getSkills() {
        const data = this.getData();
        return data.skills;
    }

    updateSkills(category, skills) {
        const data = this.getData();
        if (!data.skills) data.skills = {};
        data.skills[category] = skills;
        this.saveData(data);
        return data.skills;
    }

    addSkill(category, skill) {
        const data = this.getData();
        if (!data.skills[category]) data.skills[category] = [];
        data.skills[category].push(skill);
        this.saveData(data);
        return data.skills[category];
    }

    removeSkill(category, skillIndex) {
        const data = this.getData();
        if (data.skills[category]) {
            data.skills[category].splice(skillIndex, 1);
            this.saveData(data);
        }
        return data.skills[category];
    }

    // Image Management
    saveImage(imageData, imageType) {
        const data = this.getData();
        if (imageType === 'profile') {
            data.personalInfo.profileImage = imageData;
        } else if (imageType === 'hero') {
            data.personalInfo.heroImage = imageData;
        }
        this.saveData(data);
        return imageData;
    }

    getImage(imageType) {
        const data = this.getData();
        if (imageType === 'profile') {
            return data.personalInfo?.profileImage;
        } else if (imageType === 'hero') {
            return data.personalInfo?.heroImage;
        }
        return null;
    }

    // Project Image Management
    saveProjectImage(projectId, imageData) {
        const data = this.getData();
        const projectIndex = data.projects.findIndex(p => p.id === projectId);
        if (projectIndex !== -1) {
            data.projects[projectIndex].image = imageData;
            this.saveData(data);
            return data.projects[projectIndex];
        }
        return null;
    }

    // Get database statistics
    getStats() {
        const data = this.getData();
        return {
            totalProjects: data.projects?.length || 0,
            featuredProjects: data.projects?.filter(p => p.featured).length || 0,
            totalMessages: data.messages?.length || 0,
            unreadMessages: data.messages?.filter(m => !m.read).length || 0,
            portfolioViews: data.settings?.portfolioViews || 0,
            lastUpdate: data.settings?.lastUpdate || 'Never'
        };
    }
}

// Create global database instance
const portfolioDB = new PortfolioDatabase();

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PortfolioDatabase;
}
