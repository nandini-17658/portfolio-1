// Navigation Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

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
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.padding = '10px 0';
        navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.padding = '15px 0';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
});

// Animate progress bars when they come into view
const progressBars = document.querySelectorAll('.progress-fill');

const animateProgressBars = () => {
    progressBars.forEach(bar => {
        const rect = bar.getBoundingClientRect();
        const isVisible = (rect.top <= window.innerHeight && rect.bottom >= 0);
        
        if (isVisible && !bar.classList.contains('animated')) {
            const width = bar.getAttribute('data-width');
            bar.style.width = width + '%';
            bar.classList.add('animated');
        }
    });
};

// Initialize progress bars
window.addEventListener('scroll', animateProgressBars);
window.addEventListener('load', animateProgressBars);

// Form submission
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        // Here you would typically send the data to a server
        console.log('Form submitted:', data);
        
        // Show success message
        alert('Thank you for your message! I will get back to you soon.');
        
        // Reset form
        contactForm.reset();
    });
}

// Typing effect for hero title (optional)
const heroTitle = document.querySelector('.hero-title');
if (heroTitle) {
    const text = heroTitle.innerHTML;
    heroTitle.innerHTML = '';
    
    let i = 0;
    const typeWriter = () => {
        if (i < text.length) {
            heroTitle.innerHTML += text.charAt(i);
            i++;
            setTimeout(typeWriter, 50);
        }
    };
    
    // Start typing effect after a short delay
    setTimeout(typeWriter, 1000);
}

// Add animation to elements when they come into view
const animateOnScroll = () => {
    const elements = document.querySelectorAll('.timeline-content, .project-card, .cert-card, .platform-card');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
};

// Initialize elements with animation properties
const initAnimations = () => {
    const elements = document.querySelectorAll('.timeline-content, .project-card, .cert-card, .platform-card');
    
    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    // Trigger initial animation check
    animateOnScroll();
};

// Initialize animations when page loads
window.addEventListener('load', () => {
    initAnimations();
});

// Add scroll event listener for animations
window.addEventListener('scroll', animateOnScroll);

// Add hover effects to skill items
const skillItems = document.querySelectorAll('.skill-item');
skillItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
        item.style.transform = 'translateY(-5px)';
        item.style.boxShadow = '0 10px 20px rgba(0, 0, 0, 0.1)';
    });
    
    item.addEventListener('mouseleave', () => {
        item.style.transform = 'translateY(0)';
        item.style.boxShadow = 'none';
    });
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Add a simple theme toggle (optional)
const themeToggle = document.createElement('button');
themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
themeToggle.style.position = 'fixed';
themeToggle.style.bottom = '20px';
themeToggle.style.right = '20px';
themeToggle.style.zIndex = '1000';
themeToggle.style.width = '50px';
themeToggle.style.height = '50px';
themeToggle.style.borderRadius = '50%';
themeToggle.style.background = '#0071e3';
themeToggle.style.color = 'white';
themeToggle.style.border = 'none';
themeToggle.style.cursor = 'pointer';
themeToggle.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.2)';
themeToggle.style.display = 'flex';
themeToggle.style.alignItems = 'center';
themeToggle.style.justifyContent = 'center';
themeToggle.style.fontSize = '1.2rem';

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    
    if (document.body.classList.contains('dark-mode')) {
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        themeToggle.style.background = '#1d1d1f';
    } else {
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        themeToggle.style.background = '#0071e3';
    }
});

document.body.appendChild(themeToggle);

// Add dark mode styles
const darkModeStyles = `
    <style>
        body.dark-mode {
            background-color: #1d1d1f;
            color: #f5f5f7;
        }
        
        body.dark-mode .navbar {
            background: rgba(29, 29, 31, 0.95);
        }
        
        body.dark-mode .nav-logo,
        body.dark-mode .nav-link {
            color: #f5f5f7;
        }
        
        body.dark-mode .hero {
            background: linear-gradient(135deg, #1d1d1f 0%, #2d2d2f 100%);
        }
        
        body.dark-mode .hero-title,
        body.dark-mode .about-title,
        body.dark-mode .section-header h2,
        body.dark-mode .timeline-content h3,
        body.dark-mode .timeline-content h4,
        body.dark-mode .project-header h3,
        body.dark-mode .cert-card h3,
        body.dark-mode .platform-content h3,
        body.dark-mode .contact-info h3,
        body.dark-mode .form-header h3 {
            color: #f5f5f7;
        }
        
        body.dark-mode .hero-description,
        body.dark-mode .about-left p,
        body.dark-mode .timeline-content p,
        body.dark-mode .timeline-content li,
        body.dark-mode .project-content p,
        body.dark-mode .cert-description,
        body.dark-mode .contact-info > p,
        body.dark-mode .contact-item p {
            color: #a1a1a6;
        }
        
        body.dark-mode .about-section,
        body.dark-mode .projects,
        body.dark-mode .platforms {
            background: #1d1d1f;
        }
        
        body.dark-mode .education,
        body.dark-mode .experience,
        body.dark-mode .certifications,
        body.dark-mode .contact {
            background: #2d2d2f;
        }
        
        body.dark-mode .timeline-content,
        body.dark-mode .project-card,
        body.dark-mode .cert-card,
        body.dark-mode .contact-form {
            background: #2d2d2f;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        }
        
        body.dark-mode .skill-item,
        body.dark-mode .softskills-card,
        body.dark-mode .platform-card {
            background: #2d2d2f;
        }
        
        body.dark-mode .form-group input,
        body.dark-mode .form-group textarea {
            background: #1d1d1f;
            border-color: #424245;
            color: #f5f5f7;
        }
        
        body.dark-mode .footer {
            background: #000;
        }
    </style>
`;

document.head.insertAdjacentHTML('beforeend', darkModeStyles);