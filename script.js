/**
 * PAWS & PALMS - Luxury Pet Hotel
 * Complete JavaScript Functionality
 */

// ============================================
// TAB SWITCHING
// ============================================

function switchTab(tabName, event) {
    event.preventDefault();
    
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(btn => btn.classList.remove('active'));
    tabContents.forEach(content => content.classList.remove('active'));

    event.target.classList.add('active');
    document.getElementById(tabName + '-tab').classList.add('active');
}

// ============================================
// SEARCH FUNCTIONALITY
// ============================================

function handleSearch(type) {
    if (type === 'hotel') {
        const checkin = document.getElementById('checkin').value;
        const checkout = document.getElementById('checkout').value;
        const guests = document.getElementById('guests').value;

        if (!checkin || !checkout) {
            alert('Please select both check-in and check-out dates');
            return;
        }

        if (new Date(checkin) >= new Date(checkout)) {
            alert('Check-out date must be after check-in date');
            return;
        }

        alert(`🎉 Hotel Booking Search!\n\nCheck-in: ${checkin}\nCheck-out: ${checkout}\nGuests: ${guests}\n\nContact us at +1 234 567 890 to complete your booking!`);
    } else if (type === 'pet') {
        const serviceType = document.getElementById('service-type').value;
        const serviceDate = document.getElementById('service-date').value;
        const petName = document.getElementById('pet-name').value;

        if (!serviceDate || !petName) {
            alert('Please fill in all fields');
            return;
        }

        alert(`🐾 Pet Service Booking!\n\nService: ${serviceType}\nDate: ${serviceDate}\nPet Name: ${petName}\n\nWe'll confirm shortly!`);
    }
}

// ============================================
// SCROLL TO BOOKING
// ============================================

function scrollToBooking() {
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        heroSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    // Smooth scroll for anchor links
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#') {
                return;
            }

            e.preventDefault();
            
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Update active nav link on click
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            const href = this.getAttribute('href');
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Update active nav link on scroll
    window.addEventListener('scroll', function() {
        let current = '';
        const sections = document.querySelectorAll('section');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });

    // Add scroll effect to header
    const header = document.querySelector('.header');
    let lastScrollTop = 0;

    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 50) {
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
        }
        
        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    });

    // Animate elements on scroll
    observeElements();
});

// ============================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ============================================

function observeElements() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });

    // Observe service cards
    document.querySelectorAll('.service-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.6s ease';
        observer.observe(card);
    });

    // Observe showcase cards
    document.querySelectorAll('.showcase-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.6s ease';
        observer.observe(card);
    });

    // Observe testimonial cards
    document.querySelectorAll('.testimonial-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.6s ease';
        observer.observe(card);
    });

    // Observe stat items
    document.querySelectorAll('.stat-item').forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'all 0.6s ease';
        observer.observe(item);
    });
}

// ============================================
// FORM VALIDATION
// ============================================

function validateForm(type) {
    if (type === 'hotel') {
        const checkin = document.getElementById('checkin');
        const checkout = document.getElementById('checkout');

        let isValid = true;

        if (!checkin.value) {
            checkin.style.borderColor = '#EF4444';
            isValid = false;
        } else {
            checkin.style.borderColor = '#E5E7EB';
        }

        if (!checkout.value) {
            checkout.style.borderColor = '#EF4444';
            isValid = false;
        } else {
            checkout.style.borderColor = '#E5E7EB';
        }

        return isValid;
    }
}

// ============================================
// KEYBOARD SHORTCUTS
// ============================================

document.addEventListener('keydown', function(event) {
    // Press 'B' to focus on booking
    if (event.key === 'b' || event.key === 'B') {
        const searchBtn = document.querySelector('.btn-search');
        if (searchBtn) {
            searchBtn.focus();
        }
    }

    // Press 'Escape' to blur focused element
    if (event.key === 'Escape') {
        document.activeElement.blur();
    }
});

const themes = ['default', 'theme-purple', 'theme-blue', 'theme-red', 'theme-green', 'theme-indigo'];
let currentThemeIndex = 0;

function toggleTheme() {
    const body = document.body;
    
    themes.forEach(theme => body.classList.remove(theme));
    
    currentThemeIndex = (currentThemeIndex + 1) % themes.length;
    
    if (currentThemeIndex > 0) {
        body.classList.add(themes[currentThemeIndex]);
    }
    
    localStorage.setItem('selectedTheme', currentThemeIndex);
    
    const button = document.getElementById('themeToggle');
    button.style.transform = 'scale(0.9) rotate(360deg)';
    setTimeout(() => {
        button.style.transform = '';
    }, 300);
}

window.addEventListener('load', function() {
    const savedTheme = localStorage.getItem('selectedTheme');
    if (savedTheme) {
        currentThemeIndex = parseInt(savedTheme);
        const body = document.body;
        themes.forEach(theme => body.classList.remove(theme));
        if (currentThemeIndex > 0) {
            body.classList.add(themes[currentThemeIndex]);
        }
    }
});
