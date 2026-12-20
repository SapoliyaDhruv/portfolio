/* =============================================
   THEME TOGGLE
   ============================================= */

const themeToggle = document.getElementById('themeToggle');
const bodyElement = document.body;

function initializeTheme() {
    const savedTheme = localStorage.getItem('portfolio-theme');
    bodyElement.setAttribute('data-theme', savedTheme === 'light' ? 'light' : 'dark');
}

window.addEventListener('DOMContentLoaded', initializeTheme);

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const currentTheme = bodyElement.getAttribute('data-theme') || 'dark';
        const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
        bodyElement.setAttribute('data-theme', nextTheme);
        localStorage.setItem('portfolio-theme', nextTheme);
    });
}

/* =============================================
   MOBILE NAVIGATION MENU
   ============================================= */

const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const primaryNav = document.getElementById('primaryNav');

function closeMobileMenu() {
    if (!mobileMenuToggle || !primaryNav) return;
    primaryNav.classList.remove('open');
    mobileMenuToggle.classList.remove('active');
    mobileMenuToggle.setAttribute('aria-expanded', 'false');
}

if (mobileMenuToggle && primaryNav) {
    mobileMenuToggle.addEventListener('click', () => {
        const isOpen = primaryNav.classList.toggle('open');
        mobileMenuToggle.classList.toggle('active', isOpen);
        mobileMenuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    primaryNav.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeMobileMenu();
        }
    });
}

/* =============================================
   PROJECT CATEGORY FILTERING & DOSSIER JUMP
   ============================================= */

const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
const dossierTrackButtons = document.querySelectorAll('[data-jump-filter]');

function applyProjectFilter(selectedFilter) {
    filterButtons.forEach(btn => {
        const isMatch = btn.getAttribute('data-filter') === selectedFilter;
        btn.classList.toggle('active', isMatch);
        btn.setAttribute('aria-selected', String(isMatch));
    });

    projectCards.forEach(card => {
        const cardCategories = (card.getAttribute('data-category') || '').split(/\s+/);
        const shouldShow = selectedFilter === 'all' || cardCategories.includes(selectedFilter);
        card.classList.toggle('hidden-by-filter', !shouldShow);
    });
}

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        applyProjectFilter(button.getAttribute('data-filter') || 'all');
    });
});

dossierTrackButtons.forEach(button => {
    button.addEventListener('click', () => {
        const targetFilter = button.getAttribute('data-jump-filter') || 'all';
        applyProjectFilter(targetFilter);
        const projectsSection = document.getElementById('projects');
        if (projectsSection) {
            projectsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

/* =============================================
   ACTIVE NAV LINK HIGHLIGHTING
   ============================================= */

const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

function updateActiveNav() {
    const scrollPosition = window.scrollY + 140;
    const isAtBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 20;

    if (isAtBottom && sections.length) {
        const lastId = sections[sections.length - 1].getAttribute('id');
        navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${lastId}`);
        });
        return;
    }

    let currentId = '';
    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        if (scrollPosition >= top && scrollPosition < top + height) {
            currentId = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
}

window.addEventListener('scroll', updateActiveNav, { passive: true });
window.addEventListener('DOMContentLoaded', updateActiveNav);

/* =============================================
   EMAILJS CONTACT FORM
   ============================================= */

const EMAILJS_PUBLIC_KEY = 'BGEZefBKEBedpSAyx';
const EMAILJS_SERVICE_ID = 'service_5s6u7ao';
const EMAILJS_TEMPLATE_ID = 'template_odwxvce';

if (typeof emailjs !== 'undefined' && EMAILJS_PUBLIC_KEY) {
    emailjs.init(EMAILJS_PUBLIC_KEY);
}

const contactForm = document.getElementById('contactForm');

function showFormFeedback(type, message) {
    const formContainer = document.querySelector('.contact-form-container');
    if (!formContainer) return;

    const existing = formContainer.querySelector('.form-feedback');
    if (existing) existing.remove();

    const feedback = document.createElement('div');
    feedback.className = `form-feedback ${type === 'success' ? 'is-success' : 'is-error'}`;
    feedback.setAttribute('role', 'status');
    feedback.textContent = message;

    formContainer.insertBefore(feedback, formContainer.firstChild);

    setTimeout(() => {
        feedback.remove();
    }, 5000);
}

if (contactForm) {
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const subjectInput = document.getElementById('subject');
    const messageInput = document.getElementById('message');

    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!nameInput.value.trim() || !subjectInput.value.trim() || !messageInput.value.trim()) {
            showFormFeedback('error', 'Fill in your name, subject, and message before sending.');
            return;
        }
        if (!emailRegex.test(emailInput.value.trim())) {
            showFormFeedback('error', 'Enter a valid email address so I can reply.');
            return;
        }

        const submitBtn = contactForm.querySelector('button[type="submit"]');
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';

        try {
            const response = await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
                from_name: nameInput.value.trim(),
                from_email: emailInput.value.trim(),
                subject: subjectInput.value.trim(),
                message: messageInput.value.trim(),
                to_email: 'sapoliyadhruv30@gmail.com'
            });

            if (response.status === 200) {
                showFormFeedback('success', 'Message sent. I will reply soon.');
                contactForm.reset();
            }
        } catch (error) {
            console.error('EmailJS error:', error);
            showFormFeedback('error', 'Could not send message right now. Email sapoliyadhruv30@gmail.com directly.');
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Send message';
        }
    });
}
