// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Form submission handling
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const name = formData.get('name');
        const email = formData.get('email');
        const subject = formData.get('subject');
        const message = formData.get('message');
        
        // Simple validation
        if (!name || !email || !subject || !message) {
            showNotification('Please fill in all fields', 'error');
            return;
        }
        
        if (!isValidEmail(email)) {
            showNotification('Please enter a valid email address', 'error');
            return;
        }
        
        // Save message to database
        const newMessage = {
            name: name,
            email: email,
            subject: subject,
            message: message
        };
        
        portfolioDB.addMessage(newMessage);
        portfolioDB.updateLastUpdate();
        
        // Show success message
        showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
        
        // Reset form
        this.reset();
    });
}

// Email validation function
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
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
    
    // Add animation keyframes
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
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
            @keyframes slideOutRight {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    // Add to page
    document.body.appendChild(notification);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    });
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOutRight 0.3s ease-out';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.skill-category, .project-card, .stat');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Typing effect for hero title
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Initialize typing effect when page loads
document.addEventListener('DOMContentLoaded', () => {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.innerHTML;
        typeWriter(heroTitle, originalText, 50);
    }
});

// Load projects dynamically from database
function loadProjectsFromDatabase() {
    const projectsGrid = document.querySelector('.projects-grid');
    if (!projectsGrid) return;

    const projects = portfolioDB.getFeaturedProjects();
    
    projectsGrid.innerHTML = projects.map(project => `
        <div class="project-card">
            <div class="project-image">
                ${project.image ? 
                    `<img src="${project.image}" alt="${project.title}" style="width: 100%; height: 100%; object-fit: cover;">` :
                    `<i class="${project.icon}"></i>`
                }
            </div>
            <div class="project-content">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <div class="project-tech">
                    ${project.technologies.map(tech => `<span>${tech}</span>`).join('')}
                </div>
                <div class="project-links">
                    <a href="${project.demoLink}" class="btn btn-small" target="_blank">Live Demo</a>
                    <a href="${project.githubLink}" class="btn btn-small btn-outline" target="_blank">GitHub</a>
                </div>
            </div>
        </div>
    `).join('');

    // Add loading animation for project cards
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });
}

// Load all portfolio content dynamically
function loadPortfolioContent() {
    loadPersonalInfo();
    loadSkills();
    loadProjectsFromDatabase();
    loadImages();
}

// Load personal information
function loadPersonalInfo() {
    const personalInfo = portfolioDB.getPersonalInfo();
    if (!personalInfo) return;

    // Update hero section
    const heroTitle = document.querySelector('.hero-title');
    const heroSubtitle = document.querySelector('.hero-subtitle');
    const heroDescription = document.querySelector('.hero-description');

    if (heroTitle && personalInfo.name) {
        heroTitle.innerHTML = `Hi, I'm <span class="highlight">${personalInfo.name}</span>`;
    }
    if (heroSubtitle && personalInfo.title) {
        heroSubtitle.textContent = personalInfo.title;
    }
    if (heroDescription && personalInfo.description) {
        heroDescription.textContent = personalInfo.description;
    }

    // Update about section
    const aboutParagraphs = document.querySelectorAll('.about-text p');
    if (personalInfo.aboutText) {
        if (aboutParagraphs[0] && personalInfo.aboutText[0]) {
            aboutParagraphs[0].textContent = personalInfo.aboutText[0];
        }
        if (aboutParagraphs[1] && personalInfo.aboutText[1]) {
            aboutParagraphs[1].textContent = personalInfo.aboutText[1];
        }
    }

    // Update stats
    if (personalInfo.stats) {
        const stats = document.querySelectorAll('.stat');
        personalInfo.stats.forEach((stat, index) => {
            if (stats[index]) {
                const h3 = stats[index].querySelector('h3');
                const p = stats[index].querySelector('p');
                if (h3 && stat.number) h3.textContent = stat.number;
                if (p && stat.label) p.textContent = stat.label;
            }
        });
    }

    // Update contact information
    if (personalInfo.contact) {
        const contactItems = document.querySelectorAll('.contact-item span');
        if (contactItems[0] && personalInfo.contact.email) {
            contactItems[0].textContent = personalInfo.contact.email;
        }
        if (contactItems[1] && personalInfo.contact.phone) {
            contactItems[1].textContent = personalInfo.contact.phone;
        }
        if (contactItems[2] && personalInfo.contact.location) {
            contactItems[2].textContent = personalInfo.contact.location;
        }
    }

    // Update social links
    if (personalInfo.social) {
        const socialLinks = document.querySelectorAll('.social-link');
        const socialOrder = ['github', 'linkedin', 'twitter', 'instagram'];
        
        socialOrder.forEach((platform, index) => {
            if (socialLinks[index] && personalInfo.social[platform]) {
                socialLinks[index].href = personalInfo.social[platform];
            }
        });
    }
}

// Load skills dynamically
function loadSkills() {
    const skills = portfolioDB.getSkills();
    if (!skills) return;

    // Load frontend skills
    loadSkillCategory('frontend', skills.frontend);
    loadSkillCategory('backend', skills.backend);
    loadSkillCategory('tools', skills.tools);
}

function loadSkillCategory(category, skillsData) {
    const categoryMap = {
        'frontend': 0,
        'backend': 1,
        'tools': 2
    };
    
    const categoryIndex = categoryMap[category];
    const skillCategories = document.querySelectorAll('.skill-category');
    
    if (skillCategories[categoryIndex] && skillsData) {
        const skillItems = skillCategories[categoryIndex].querySelector('.skill-items');
        if (skillItems) {
            skillItems.innerHTML = skillsData.map(skill => `
                <div class="skill-item">
                    <i class="${skill.icon}"></i>
                    <span>${skill.name}</span>
                </div>
            `).join('');
        }
    }
}

// Load images
function loadImages() {
    // Load profile image
    const profileImage = portfolioDB.getImage('profile');
    const heroAvatar = document.querySelector('.hero-avatar');
    const aboutAvatar = document.querySelector('.about-avatar');

    if (profileImage) {
        if (heroAvatar) {
            heroAvatar.innerHTML = `<img src="${profileImage}" alt="Profile picture" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%;">`;
        }
        if (aboutAvatar) {
            aboutAvatar.innerHTML = `<img src="${profileImage}" alt="Profile picture" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%;">`;
        }
    }

    // Load hero background
    const heroImage = portfolioDB.getImage('hero');
    const heroSection = document.querySelector('.hero');
    
    if (heroImage && heroSection) {
        heroSection.style.backgroundImage = `linear-gradient(135deg, rgba(102, 126, 234, 0.8) 0%, rgba(118, 75, 162, 0.8) 100%), url(${heroImage})`;
        heroSection.style.backgroundSize = 'cover';
        heroSection.style.backgroundPosition = 'center';
    }
}

// Add loading animation for project cards
document.addEventListener('DOMContentLoaded', () => {
    loadPortfolioContent();
    
    // Increment portfolio views
    portfolioDB.incrementPortfolioViews();
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        const rate = scrolled * -0.5;
        hero.style.transform = `translateY(${rate}px)`;
    }
});

// Add active state to navigation based on scroll position
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Add CSS for active navigation state
const style = document.createElement('style');
style.textContent = `
    .nav-link.active {
        color: #2563eb !important;
    }
    .nav-link.active::after {
        width: 100% !important;
    }
`;
document.head.appendChild(style);

// Smooth reveal animation for skills
function revealSkills() {
    const skillItems = document.querySelectorAll('.skill-item');
    skillItems.forEach((item, index) => {
        setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
        }, index * 100);
    });
}

// Initialize skill animations
document.addEventListener('DOMContentLoaded', () => {
    const skillItems = document.querySelectorAll('.skill-item');
    skillItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-20px)';
        item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    
    // Trigger animation when skills section is visible
    const skillsSection = document.querySelector('.skills');
    if (skillsSection) {
        const skillsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    revealSkills();
                    skillsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });
        
        skillsObserver.observe(skillsSection);
    }
});

// Add hover effects for project cards
document.addEventListener('DOMContentLoaded', () => {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-15px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Add scroll progress indicator
function createScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(90deg, #2563eb, #fbbf24);
        z-index: 10001;
        transition: width 0.1s ease;
    `;
    
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const scrolled = (window.pageYOffset / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
        progressBar.style.width = scrolled + '%';
    });
}

// Initialize scroll progress
document.addEventListener('DOMContentLoaded', createScrollProgress);
