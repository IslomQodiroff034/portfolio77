// Main Application Script - Video Editor Portfolio
// Qodirov Islom - Creative Video Editor

// Import modules
document.addEventListener('DOMContentLoaded', function() {
    // Load all modules
    Promise.all([
        loadScript('js/translations.js'),
        loadScript('js/utils.js'),
        loadScript('js/animations.js'),
        loadScript('js/ui-handlers.js'),
        loadScript('js/form-handlers.js')
    ]).then(() => {
        initializeApp();
    }).catch(error => {
        console.error('Error loading modules:', error);
        // Fallback initialization
        initializeApp();
    });
});

// Global Variables
let currentLanguage = 'uz';
let scrollProgress = 0;

// Utility function to load scripts
function loadScript(src) {
    return new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = src;
        script.onload = resolve;
        script.onerror = reject;
        document.head.appendChild(script);
    });
}

// Main initialization
function initializeApp() {
    console.log('🚀 Initializing Video Editor Portfolio...');
    
    // Load saved language
    const savedLanguage = localStorage.getItem('language');
    if (savedLanguage && window.translations && window.translations[savedLanguage]) {
        currentLanguage = savedLanguage;
        if (window.updateLanguageUI) {
            window.updateLanguageUI();
        }
    }
    
    // Initialize all modules
    if (window.initializeLanguageSystem) {
        window.initializeLanguageSystem();
    }
    
    if (window.initializeUIHandlers) {
        window.initializeUIHandlers();
    }
    
    if (window.initializeFormHandlers) {
        window.initializeFormHandlers();
    }
    
    if (window.initializeAnimations) {
        window.initializeAnimations();
    }
    
    // Initialize cursor trail (only on desktop)
    if (window.innerWidth > 767 && window.initializeCursorTrail) {
        window.initializeCursorTrail();
    }
    
    // Initialize scroll effects
    if (window.initializeScrollEffects) {
        window.initializeScrollEffects();
    }
    
    // Update all translations
    if (window.updateTranslations) {
        window.updateTranslations();
    }
    
    // Initialize intersection observer for skill bars
    if (window.initializeSkillBars) {
        window.initializeSkillBars();
    }
    
    // Setup scroll listener
    window.addEventListener('scroll', debounce(handleScroll, 10));
    
    // Window resize handler
    window.addEventListener('resize', debounce(function() {
        if (window.innerWidth > 767 && !window.cursorTrail && window.initializeCursorTrail) {
            window.initializeCursorTrail();
        } else if (window.innerWidth <= 767 && window.cursorTrail) {
            window.cursorTrail = null;
            const cursorTrailElement = document.getElementById('cursor-trail');
            if (cursorTrailElement) {
                cursorTrailElement.style.display = 'none';
            }
        }
    }, 100));
    
    console.log('✅ Portfolio website loaded successfully!');
    console.log('📧 Contact: islomqodirov025@gmail.com');
    console.log('💬 Telegram: @islomqodiroff');
}

// Main scroll handler
function handleScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    scrollProgress = Math.min(scrollTop / docHeight, 1);
    
    // Update scroll indicator
    const scrollIndicator = document.getElementById('scroll-indicator');
    const scrollProgressElement = document.getElementById('scroll-progress');
    const scrollPercentageElement = document.getElementById('scroll-percentage');
    
    if (scrollIndicator && window.innerWidth > 767) {
        if (scrollProgress > 0.1) {
            scrollIndicator.classList.add('visible');
        } else {
            scrollIndicator.classList.remove('visible');
        }
        
        // Update progress circle
        const percentage = Math.round(scrollProgress * 100);
        if (scrollPercentageElement) {
            scrollPercentageElement.textContent = percentage + '%';
        }
        
        if (scrollProgressElement) {
            scrollProgressElement.style.background = 
                `conic-gradient(from 0deg, rgba(62, 96, 248, 0.8) ${percentage * 3.6}deg, transparent ${percentage * 3.6}deg)`;
        }
    }
}

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Make global functions available
window.initializeApp = initializeApp;
window.currentLanguage = currentLanguage;
window.scrollProgress = scrollProgress;