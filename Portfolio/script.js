/* =============================================
   THEME TOGGLE - SIMPLE & WORKING VERSION
   ============================================= */

// Get elements
const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;
const bodyElement = document.body;

// Initialize theme on page load
function initializeTheme() {
    const savedTheme = localStorage.getItem('portfolio-theme');
    
    if (savedTheme === 'light') {
        bodyElement.setAttribute('data-theme', 'light');
    } else {
        bodyElement.setAttribute('data-theme', 'dark');
    }
}

// Run on page load
window.addEventListener('DOMContentLoaded', initializeTheme);

// Theme toggle click handler
if (themeToggle) {
    themeToggle.addEventListener('click', function() {
        const currentTheme = bodyElement.getAttribute('data-theme') || 'dark';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        bodyElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('portfolio-theme', newTheme);
        
        console.log('Theme changed to:', newTheme);
    });
}

/* =============================================
   MOBILE NAVIGATION MENU
   ============================================= */

const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const primaryNav = document.getElementById('primaryNav');

if (mobileMenuToggle && primaryNav) {
    mobileMenuToggle.addEventListener('click', () => {
        const isOpen = primaryNav.classList.toggle('open');
        mobileMenuToggle.classList.toggle('active', isOpen);
        mobileMenuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    primaryNav.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            primaryNav.classList.remove('open');
            mobileMenuToggle.classList.remove('active');
            mobileMenuToggle.setAttribute('aria-expanded', 'false');
        });
    });
}

/* =============================================
   PROJECT CATEGORY FILTERING
   ============================================= */

const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

if (filterButtons.length && projectCards.length) {
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const selectedFilter = button.getAttribute('data-filter');

            filterButtons.forEach(btn => {
                btn.classList.remove('active');
                btn.setAttribute('aria-selected', 'false');
            });
            button.classList.add('active');
            button.setAttribute('aria-selected', 'true');

            projectCards.forEach(card => {
                const cardCategories = (card.getAttribute('data-category') || '').split(/\s+/);
                const shouldShow = selectedFilter === 'all' || cardCategories.includes(selectedFilter);

                card.classList.toggle('hidden-by-filter', !shouldShow);
                if (shouldShow) {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }
            });
        });
    });
}

/* =============================================
   EMAILJS INITIALIZATION
   ============================================= */

const EMAILJS_PUBLIC_KEY = "BGEZefBKEBedpSAyx";
const EMAILJS_SERVICE_ID = "service_5s6u7ao";
const EMAILJS_TEMPLATE_ID = "template_odwxvce";

if (EMAILJS_PUBLIC_KEY) {
    emailjs.init(EMAILJS_PUBLIC_KEY);
}

/* =============================================
   SMOOTH SCROLL FOR NAV LINKS
   ============================================= */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

/* =============================================
   CONTACT FORM HANDLING WITH EMAILJS
   ============================================= */

const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const subjectInput = document.getElementById('subject');
        const messageInput = document.getElementById('message');
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        
        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailInput.value)) {
            showErrorMessage('Please enter a valid email address');
            return;
        }
        
        // Show loading state
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
        
        try {
            // Send email using EmailJS with environment variables
            const response = await emailjs.send(
                EMAILJS_SERVICE_ID,
                EMAILJS_TEMPLATE_ID,
                {
                    from_name: nameInput.value,
                    from_email: emailInput.value,
                    subject: subjectInput.value,
                    message: messageInput.value,
                    to_email: "sapoliyadhruv30@gmail.com"
                }
            );
            
            if (response.status === 200) {
                showSuccessMessage();
                contactForm.reset();
            }
        } catch (error) {
            console.error('Error:', error);
            showErrorMessage('Failed to send message. Please try again.');
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Send Message';
        }
    });
}

function showSuccessMessage() {
    const formContainer = document.querySelector('.contact-form-container');
    
    // Remove existing messages
    const existingMsg = formContainer.querySelector('[data-message-type]');
    if (existingMsg) existingMsg.remove();
    
    const successMsg = document.createElement('div');
    successMsg.setAttribute('data-message-type', 'success');
    successMsg.textContent = '✓ Message sent successfully! I\'ll get back to you soon.';
    successMsg.style.cssText = `
        padding: 1rem;
        background: rgba(34, 197, 94, 0.1);
        border: 2px solid #22c55e;
        border-radius: 6px;
        color: #22c55e;
        font-weight: 600;
        margin-bottom: 1.5rem;
        animation: slideInDown 0.5s ease;
        font-size: 0.95rem;
    `;
    
    formContainer.insertBefore(successMsg, formContainer.firstChild);
    
    // Remove message after 5 seconds
    setTimeout(() => {
        successMsg.style.animation = 'slideOutUp 0.5s ease';
        setTimeout(() => successMsg.remove(), 500);
    }, 5000);
}

function showErrorMessage(message) {
    const formContainer = document.querySelector('.contact-form-container');
    
    // Remove existing messages
    const existingMsg = formContainer.querySelector('[data-message-type]');
    if (existingMsg) existingMsg.remove();
    
    const errorMsg = document.createElement('div');
    errorMsg.setAttribute('data-message-type', 'error');
    errorMsg.textContent = '✗ ' + message;
    errorMsg.style.cssText = `
        padding: 1rem;
        background: rgba(239, 68, 68, 0.1);
        border: 2px solid #ef4444;
        border-radius: 6px;
        color: #ef4444;
        font-weight: 600;
        margin-bottom: 1.5rem;
        animation: slideInDown 0.5s ease;
        font-size: 0.95rem;
    `;
    
    formContainer.insertBefore(errorMsg, formContainer.firstChild);
    
    // Remove message after 5 seconds
    setTimeout(() => {
        errorMsg.style.animation = 'slideOutUp 0.5s ease';
        setTimeout(() => errorMsg.remove(), 500);
    }, 5000);
}

/* =============================================
   INTERSECTION OBSERVER FOR ANIMATIONS
   ============================================= */

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all project cards and skill categories
document.querySelectorAll('.project-card, .skill-category, .stat').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(element);
});

/* =============================================
   ACTIVE NAV LINK HIGHLIGHTING
   ============================================= */

const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    const scrollPosition = window.scrollY + 100;
    
    // Get all sections
    const sections = document.querySelectorAll('section[id]');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.style.color = 'var(--accent)';
                }
            });
        } else {
            navLinks.forEach(link => {
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.style.color = 'var(--text-muted)';
                }
            });
        }
    });
});

/* =============================================
   ADD ANIMATIONS VIA CSS
   ============================================= */

const style = document.createElement('style');
style.textContent = `
    @keyframes slideOutUp {
        from {
            opacity: 1;
            transform: translateY(0);
        }
        to {
            opacity: 0;
            transform: translateY(-20px);
        }
    }
    
    @keyframes slideInDown {
        from {
            opacity: 0;
            transform: translateY(-20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

/* =============================================
   PARALLAX EFFECT
   ============================================= */

window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    if (hero) {
        const scrollY = window.scrollY;
        hero.style.backgroundPosition = `center ${scrollY * 0.5}px`;
    }
});

/* =============================================
   FORM VALIDATION
   ============================================= */

if (contactForm) {
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    
    nameInput.addEventListener('blur', () => {
        if (nameInput.value.length < 2) {
            nameInput.style.borderColor = '#ef4444';
        } else {
            nameInput.style.borderColor = 'var(--border)';
        }
    });
    
    emailInput.addEventListener('blur', () => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (emailInput.value && !emailRegex.test(emailInput.value)) {
            emailInput.style.borderColor = '#ef4444';
        } else {
            emailInput.style.borderColor = 'var(--border)';
        }
    });
    
    contactForm.addEventListener('input', () => {
        const existingMsg = document.querySelector('[data-message-type]');
        if (existingMsg) {
            existingMsg.remove();
        }
    });
}

/* =============================================
   CONSOLE EASTER EGG
   ============================================= */

console.log(`
    %cWelcome to Dhruv Sapoliya's Portfolio! 🚀
    %cFull-Stack, Mobile & Cybersecurity Developer
    %cOpen to internship opportunities and entry-level roles!
    %cGet in touch: sapoliyadhruv30@gmail.com
    %cGitHub: https://github.com/SapoliyaDhruv/
    %cLinkedIn: https://www.linkedin.com/in/sapoliya-dhruv/
    `,
    'font-size: 20px; font-weight: bold; color: #0ea5e9;',
    'font-size: 14px; color: #6366f1;',
    'font-size: 12px; color: #22c55e;',
    'font-size: 12px; color: #8892a8;',
    'font-size: 12px; color: #8892a8;',
    'font-size: 12px; color: #8892a8;'
);