document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    // ========== CONTACT FORM SUBMISSION ==========
    const contactForm = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const fullName = document.getElementById('fullName').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value.trim();
            const newsletter = document.getElementById('newsletter').checked;
            
            // Basic validation
            if (!fullName) {
                showNotification('Please enter your full name', 'error');
                return;
            }
            
            if (!email) {
                showNotification('Please enter your email address', 'error');
                return;
            }
            
            if (!isValidEmail(email)) {
                showNotification('Please enter a valid email address', 'error');
                return;
            }
            
            if (!subject) {
                showNotification('Please select a subject', 'error');
                return;
            }
            
            if (!message) {
                showNotification('Please enter your message', 'error');
                return;
            }
            
            // Simulate form submission
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            
            setTimeout(() => {
                showNotification(
                    `Thank you ${fullName}! Your message has been sent successfully. Our team will get back to you within 24 hours.`,
                    'success'
                );
                contactForm.reset();
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<span>Send Message</span> <i class="fas fa-paper-plane"></i>';
            }, 1500);
        });
    }
    
    // Email validation helper
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    // Notification system
    function showNotification(message, type) {
        // Remove existing notification if any
        const existingNotification = document.querySelector('.notification-toast');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        const notification = document.createElement('div');
        notification.className = `notification-toast ${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
                <span>${message}</span>
            </div>
            <button class="notification-close">&times;</button>
        `;
        
        // Style the notification
        notification.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: ${type === 'success' ? 'rgba(46, 204, 113, 0.95)' : 'rgba(231, 76, 60, 0.95)'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 16px;
            display: flex;
            align-items: center;
            gap: 1rem;
            z-index: 1000;
            backdrop-filter: blur(10px);
            font-size: 0.9rem;
            max-width: 350px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.3);
            animation: slideIn 0.3s ease;
        `;
        
        const notificationContent = notification.querySelector('.notification-content');
        notificationContent.style.cssText = `
            display: flex;
            align-items: center;
            gap: 0.8rem;
            flex: 1;
        `;
        
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.style.cssText = `
            background: none;
            border: none;
            color: white;
            font-size: 1.2rem;
            cursor: pointer;
            padding: 0 0.5rem;
        `;
        
        document.body.appendChild(notification);
        
        // Add close functionality
        closeBtn.addEventListener('click', () => {
            notification.remove();
        });
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 5000);
    }
    
    // Add animation keyframes
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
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
    document.head.appendChild(style);
    
    // ========== FAQ ACCORDION ==========
    const faqCards = document.querySelectorAll('.faq-card');
    
    faqCards.forEach(card => {
        const question = card.querySelector('.faq-question');
        question.addEventListener('click', () => {
            // Close other FAQs
            faqCards.forEach(otherCard => {
                if (otherCard !== card && otherCard.classList.contains('active')) {
                    otherCard.classList.remove('active');
                }
            });
            card.classList.toggle('active');
        });
    });
    
    // ========== MAP BUTTON ==========
    const mapBtn = document.getElementById('mapBtn');
    if (mapBtn) {
        mapBtn.addEventListener('click', () => {
            // Open Google Maps with Nebula Voyage location (Bengaluru)
            const address = encodeURIComponent('MG Road, Bengaluru, Karnataka, India');
            window.open(`https://maps.google.com/?q=${address}`, '_blank');
            showNotification('Opening Google Maps with directions', 'success');
        });
    }
    
    // ========== MOBILE MENU TOGGLE ==========
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', function() {
            if (navLinks.style.display === 'flex') {
                navLinks.style.display = '';
                navLinks.style.removeProperty('flex-direction');
                navLinks.style.removeProperty('position');
                navLinks.style.removeProperty('top');
                navLinks.style.removeProperty('left');
                navLinks.style.removeProperty('width');
                navLinks.style.removeProperty('background');
                navLinks.style.removeProperty('backdropFilter');
                navLinks.style.removeProperty('padding');
                navLinks.style.removeProperty('gap');
                navLinks.style.removeProperty('zIndex');
            } else {
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '70px';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.backgroundColor = '#0a0c12cc';
                navLinks.style.backdropFilter = 'blur(20px)';
                navLinks.style.padding = '1.5rem';
                navLinks.style.gap = '1.2rem';
                navLinks.style.zIndex = '99';
            }
        });
        
        window.addEventListener('resize', function() {
            if (window.innerWidth > 950 && navLinks.style.display === 'flex') {
                navLinks.removeAttribute('style');
            }
        });
    }
    
    // ========== PARALLAX ORB EFFECT ==========
    const orb = document.querySelector('.orb-bg');
    if (orb) {
        document.body.addEventListener('mousemove', function(e) {
            let x = (e.clientX / window.innerWidth) * 20;
            let y = (e.clientY / window.innerHeight) * 20;
            orb.style.transform = 'translate(' + (x * 0.3) + 'px, ' + (y * 0.2) + 'px) scale(1.05)';
        });
    }
    
    // ========== PHONE NUMBER FORMATTING ==========
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/[^\d+]/g, '');
            if (value.startsWith('+')) {
                value = '+' + value.slice(1).replace(/[^\d]/g, '');
            } else {
                value = value.replace(/[^\d]/g, '');
            }
            e.target.value = value;
        });
    }
    
    // ========== CONTACT CARDS INTERACTION ==========
    const contactCards = document.querySelectorAll('.contact-card');
    contactCards.forEach(card => {
        card.addEventListener('click', function(e) {
            // Don't trigger if clicking on links
            if (e.target.tagName === 'A' || e.target.closest('a')) {
                return;
            }
            const phoneLink = this.querySelector('.contact-link');
            if (phoneLink && phoneLink.href && phoneLink.href.includes('tel:')) {
                // Optional: subtle feedback
                console.log('Contact card clicked');
            }
        });
    });
    
    // ========== SMOOTH SCROLL FOR ANCHOR LINKS ==========
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '') {
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
    
    console.log('Contact page loaded — ready to connect with explorers');
});