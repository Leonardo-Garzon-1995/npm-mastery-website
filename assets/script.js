// Module Data
const modules = [
    { 
        id: 1, 
        title: 'NPM Fundamentals', 
        duration: '45-60 min',
        topics: ['Installation & Setup', 'Configuration', 'Basic Commands', 'Understanding NPM'],
        difficulty: 'beginner'
    },
    { 
        id: 2, 
        title: 'Package.json Deep Dive', 
        duration: '60-75 min',
        topics: ['Structure', 'Essential Fields', 'Dependencies', 'Scripts'],
        difficulty: 'beginner'
    },
    { 
        id: 3, 
        title: 'Installing Packages', 
        duration: '50-60 min',
        topics: ['Dependencies', 'DevDependencies', 'Global Packages', 'Installation Flags'],
        difficulty: 'beginner'
    },
    { 
        id: 4, 
        title: 'Semantic Versioning', 
        duration: '40-50 min',
        topics: ['MAJOR.MINOR.PATCH', 'Version Symbols', 'Caret vs Tilde', 'Version Ranges'],
        difficulty: 'intermediate'
    },
    { 
        id: 5, 
        title: 'Package-lock.json', 
        duration: '35-45 min',
        topics: ['Reproducible Installs', 'Lock File Structure', 'npm ci vs npm install', 'Troubleshooting'],
        difficulty: 'intermediate'
    },
    { 
        id: 6, 
        title: 'NPM Scripts', 
        duration: '55-65 min',
        topics: ['Script Automation', 'Pre & Post Scripts', 'Custom Scripts', 'Workflow Optimization'],
        difficulty: 'intermediate'
    },
    { 
        id: 7, 
        title: 'Managing Packages', 
        duration: '45-55 min',
        topics: ['Updating', 'Removing', 'Viewing Packages', 'Best Practices'],
        difficulty: 'intermediate'
    },
    { 
        id: 8, 
        title: 'NPM Cache', 
        duration: '30-40 min',
        topics: ['Cache Management', 'Performance', 'Troubleshooting', 'Cache Commands'],
        difficulty: 'intermediate'
    },
    { 
        id: 9, 
        title: 'Security & Auditing', 
        duration: '50-60 min',
        topics: ['npm audit', 'Vulnerability Fixes', 'Security Best Practices', 'Package Verification'],
        difficulty: 'advanced'
    },
    { 
        id: 10, 
        title: 'Publishing Packages', 
        duration: '60-70 min',
        topics: ['Package Preparation', 'NPM Registry', 'Publishing Process', 'Version Management'],
        difficulty: 'advanced'
    },
    { 
        id: 11, 
        title: 'Advanced NPM Features', 
        duration: '55-65 min',
        topics: ['Workspaces', 'npx', 'npm link', 'Advanced Configurations'],
        difficulty: 'advanced'
    },
    { 
        id: 12, 
        title: 'Troubleshooting & Best Practices', 
        duration: '45-55 min',
        topics: ['Common Issues', 'Professional Workflows', 'Team Collaboration', 'Performance Tips'],
        difficulty: 'advanced'
    },
    { 
        id: 13, 
        title: 'Real-World Project', 
        duration: '90-120 min',
        topics: ['REST API Build', 'Dependency Management', 'Production Setup', 'Deployment'],
        difficulty: 'advanced'
    },
    { 
        id: 14, 
        title: 'CI/CD with NPM', 
        duration: '60-75 min',
        topics: ['Pipeline Integration', 'Automated Testing', 'Deployment Automation', 'Best Practices'],
        difficulty: 'advanced'
    },
    { 
        id: 15, 
        title: 'Final Project', 
        duration: '120-150 min',
        topics: ['Create Your Package', 'Publish to NPM', 'Documentation', 'Maintenance'],
        difficulty: 'advanced'
    }
];

// State
let activeModuleId = null;

// DOM Elements
const themeToggle = document.getElementById('theme-toggle');
const mobileThemeToggle = document.getElementById('mobile-theme-toggle');
const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const modulesList = document.getElementById('modules-list');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    renderModules();
    setupEventListeners();
});

// Theme Management
function initTheme() {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const savedTheme = localStorage.getItem('theme');
    
    if (savedTheme === 'light' || (!savedTheme && !prefersDark)) {
        document.body.classList.remove('dark-mode');
    } else {
        document.body.classList.add('dark-mode');
    }
}

function toggleTheme() {
    const isDark = document.body.classList.toggle('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

// Mobile Menu
function toggleMobileMenu() {
    mobileMenu.classList.toggle('active');
    mobileMenuToggle.classList.toggle('active');
}

function closeMobileMenu() {
    mobileMenu.classList.remove('active');
    mobileMenuToggle.classList.remove('active');
}

// Render Modules
function renderModules() {
    modulesList.innerHTML = modules.map(module => createModuleCard(module)).join('');
}

function createModuleCard(module) {
    const difficultyClass = module.difficulty.toLowerCase();
    const difficultyLabel = module.difficulty.charAt(0).toUpperCase() + module.difficulty.slice(1);
    
    return `
        <div class="module-card" data-module-id="${module.id}">
            <div class="module-header">
                <div class="module-content">
                    <div class="module-title-row">
                        <span class="module-number">${String(module.id).padStart(2, '0')}</span>
                        <h3 class="module-title">${module.title}</h3>
                    </div>
                    <div class="module-meta">
                        <span class="module-badge">${module.duration}</span>
                        <span class="module-badge ${difficultyClass}">${difficultyLabel}</span>
                    </div>
                    <div class="module-details" style="display: none;">
                        <p class="topics-title">Topics Covered:</p>
                        <ul class="topics-list">
                            ${module.topics.map(topic => `
                                <li class="topic-item">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                                        <polyline points="22 4 12 14.01 9 11.01"></polyline>
                                    </svg>
                                    <span>${topic}</span>
                                </li>
                            `).join('')}
                        </ul>
                    </div>
                </div>
                <svg class="chevron-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="9 18 15 12 9 6"></polyline>
                </svg>
            </div>
        </div>
    `;
}

// Toggle Module Details
function toggleModule(moduleId) {
    const moduleCard = document.querySelector(`[data-module-id="${moduleId}"]`);
    const moduleDetails = moduleCard.querySelector('.module-details');
    
    if (activeModuleId === moduleId) {
        // Close current module
        moduleCard.classList.remove('active');
        moduleDetails.style.display = 'none';
        activeModuleId = null;
    } else {
        // Close previously active module
        if (activeModuleId !== null) {
            const prevCard = document.querySelector(`[data-module-id="${activeModuleId}"]`);
            if (prevCard) {
                prevCard.classList.remove('active');
                prevCard.querySelector('.module-details').style.display = 'none';
            }
        }
        
        // Open new module
        moduleCard.classList.add('active');
        moduleDetails.style.display = 'block';
        activeModuleId = moduleId;
    }
}

// Event Listeners
function setupEventListeners() {
    // Theme toggles
    themeToggle.addEventListener('click', toggleTheme);
    mobileThemeToggle.addEventListener('click', toggleTheme);
    
    // Mobile menu
    mobileMenuToggle.addEventListener('click', toggleMobileMenu);
    
    // Close mobile menu on link click
    const mobileMenuLinks = document.querySelectorAll('.mobile-menu-link');
    mobileMenuLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });
    
    // Module cards
    modulesList.addEventListener('click', (e) => {
        const moduleCard = e.target.closest('.module-card');
        if (moduleCard) {
            const moduleId = parseInt(moduleCard.dataset.moduleId);
            toggleModule(moduleId);
        }
    });
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const navHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = target.offsetTop - navHeight - 20;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                closeMobileMenu();
            }
        });
    });
    
    // Close mobile menu on outside click
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.mobile-menu') && 
            !e.target.closest('.mobile-menu-toggle') &&
            mobileMenu.classList.contains('active')) {
            closeMobileMenu();
        }
    });
    
    // Close mobile menu on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
            closeMobileMenu();
        }
    });
}

// Navbar background on scroll
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
        navbar.style.boxShadow = document.body.classList.contains('dark-mode')
            ? '0 4px 6px rgba(0, 0, 0, 0.3)'
            : '0 4px 6px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});