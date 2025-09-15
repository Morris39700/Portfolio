// Admin and Portfolio Configuration File
// Edit credentials below. In production, use a real backend/auth.

const ADMIN_AUTH = {
    username: 'admin',
    password: 'admin123'
};

// Expose to browser global
if (typeof window !== 'undefined') {
    window.ADMIN_AUTH = ADMIN_AUTH;
}

const PORTFOLIO_CONFIG = {
    // Personal Information
    personal: {
        name: "Achia",
        title: "Full Stack Developer & Creative Problem Solver",
        description: "I create innovative digital solutions that make a difference. Passionate about clean code, user experience, and cutting-edge technology.",
        about: [
            "I'm a passionate developer with a love for creating meaningful digital experiences. With expertise in both frontend and backend development, I bring ideas to life through clean, efficient code and intuitive user interfaces.",
            "When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, or sharing knowledge with the developer community."
        ],
        stats: [
            { number: "3+", label: "Years Experience" },
            { number: "20+", label: "Projects Completed" },
            { number: "15+", label: "Happy Clients" }
        ]
    },

    // Contact Information
    contact: {
        email: "achia@example.com",
        phone: "+1 (555) 123-4567",
        location: "Your City, Country",
        social: {
            github: "#",
            linkedin: "#",
            twitter: "#",
            instagram: "#"
        }
    },

    // Skills & Technologies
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

    // Projects
    projects: [
        {
            title: "E-Commerce Platform",
            description: "A full-stack e-commerce solution with React frontend, Node.js backend, and MongoDB database. Features include user authentication, payment integration, and admin dashboard.",
            technologies: ["React", "Node.js", "MongoDB"],
            demoLink: "#",
            githubLink: "#",
            icon: "fas fa-project-diagram"
        },
        {
            title: "Task Management App",
            description: "A responsive task management application with drag-and-drop functionality, real-time updates, and team collaboration features. Built with Vue.js and Firebase.",
            technologies: ["Vue.js", "Firebase", "CSS3"],
            demoLink: "#",
            githubLink: "#",
            icon: "fas fa-mobile-alt"
        },
        {
            title: "Data Visualization Dashboard",
            description: "An interactive dashboard for data analysis and visualization. Features multiple chart types, real-time data updates, and export functionality.",
            technologies: ["Python", "D3.js", "Flask"],
            demoLink: "#",
            githubLink: "#",
            icon: "fas fa-chart-line"
        },
        {
            title: "AI Chatbot",
            description: "A conversational AI chatbot built with natural language processing. Integrates with multiple platforms and provides intelligent responses.",
            technologies: ["Python", "TensorFlow", "NLP"],
            demoLink: "#",
            githubLink: "#",
            icon: "fas fa-robot"
        }
    ],

    // Theme Colors (optional - you can customize these)
    theme: {
        primary: "#2563eb",
        secondary: "#fbbf24",
        accent: "#667eea",
        text: "#1f2937",
        background: "#f8fafc"
    }
};

// Export configuration for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PORTFOLIO_CONFIG;
}

// Expose portfolio config to browser global (optional)
if (typeof window !== 'undefined') {
    window.PORTFOLIO_CONFIG = PORTFOLIO_CONFIG;
}
