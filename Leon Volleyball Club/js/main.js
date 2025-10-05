// Mobile menu and smooth scroll functionality
function initMobileMenu() {
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-links a');
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;
    
    // Toggle menu
    const toggleMenu = () => {
        const isOpen = menuToggle.classList.contains('active');
        menuToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
        document.body.style.overflow = !isOpen ? 'hidden' : '';
        
        // Add/remove no-scroll class to body
        if (!isOpen) {
            document.body.classList.add('no-scroll');
        } else {
            document.body.classList.remove('no-scroll');
        }
    };
    
    menuToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleMenu();
    });
    
    // Close menu when clicking on nav items
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                toggleMenu();
            }
            
            // Smooth scroll to section
            const targetId = item.getAttribute('href');
            if (targetId.startsWith('#')) {
                e.preventDefault();
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
            if (navLinks.classList.contains('active')) {
                toggleMenu();
            }
        }
    });
    
    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        // Add/remove scrolled class based on scroll position
        if (currentScroll <= 10) {
            navbar.classList.remove('scrolled');
        } else {
            navbar.classList.add('scrolled');
        }
        
        // Hide/show navbar on scroll
        if (currentScroll <= 0) {
            navbar.style.transform = 'translateY(0)';
        } else if (currentScroll > lastScroll && currentScroll > 100) {
            navbar.style.transform = 'translateY(-100%)';
            if (navLinks.classList.contains('active')) {
                toggleMenu();
            }
        } else {
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScroll = currentScroll;
    });
    
    // Initialize navbar state
    if (window.scrollY > 10) {
        navbar.classList.add('scrolled');
    }
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            const headerOffset = 80;
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Sticky header on scroll
const header = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll <= 0) {
        header.classList.remove('scroll-up');
        return;
    }
    
    if (currentScroll > lastScroll && !header.classList.contains('scroll-down')) {
        // Scroll down
        header.classList.remove('scroll-up');
        header.classList.add('scroll-down');
    } else if (currentScroll < lastScroll && header.classList.contains('scroll-down')) {
        // Scroll up
        header.classList.remove('scroll-down');
        header.classList.add('scroll-up');
    }
    
    lastScroll = currentScroll;
});

// Sample player data (replace with actual data)
const playersData = {
    male: [
        { id: 1, name: 'И. Ариунболд', position: 'Багын ахлагч', image: 'images/player1.jpg' },
        { id: 2, name: 'Б. Мөнх-Эрдэнэ', position: 'Өндрийн довтлогч', image: 'images/player2.jpg' },
        { id: 3, name: 'Б. Санж-Очир', position: 'Голын хаагч', image: 'images/player3.jpg' },
        { id: 4, name: 'Э. Амин-Эрдэнэ', position: 'Өндрийн довтлогч', image: 'images/player4.jpg' },
        { id: 5, name: 'Э. Энхгүрэн', position: 'Өндрийн довтлогч', image: 'images/player5.jpg' },
        { id: 6, name: 'Б. Анартөгс', position: 'Либеро', image: 'images/player6.jpg' },
        { id: 7, name: 'Т. Төгсмөнх', position: 'Холбогч', image: 'images/player7.jpg' },
        { id: 8, name: 'Б. Гарид', position: 'Голын хаагч', image: 'images/player8.jpg' },
        { id: 9, name: 'Б. Азбаяр', position: 'Голын хаагч', image: 'images/player9.jpg' },
        { id: 10, name: 'Ш. Ангараг', position: 'Өндрийн Довтлогч', image: 'images/player10.jpg'},
        { id: 11, name: 'Г. Ананд', position: 'Либеро', image: 'images/player11.jpg'}
    ],
    female: [
        { id: 1, name: 'Б. Энхжин', position: 'Outside Hitter', image: 'images/player20.jpg' },
        { id: 2, name: 'Есүй', position: 'Middle Blocker', image: 'images/player21.jpg' },
        { id: 3, name: '', position: 'Setter', image: 'images/player22.jpg' },
        { id: 4, name: '', position: 'Opposite', image: 'images/player23.jpg' },
        { id: 5, name: '', position: 'Libero', image: 'images/player24.jpg' },
        { id: 6, name: '', position: 'Outside Hitter', image: 'images/player25.jpg' }
    ]
};

// Function to generate player cards
function generatePlayerCards(players, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = players.map(player => `
        <div class="player-card">
            <div class="player-image">
                <img src="${player.image}" alt="${player.name}">
                <div class="player-overlay"></div>
            </div>
            <div class="player-info">
                <h3>${player.name}</h3>
                <span class="player-position">${player.position}</span>
            </div>
        </div>
    `).join('');
}

// Team tabs functionality
const tabButtons = document.querySelectorAll('.tab-btn');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        tabButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        
        // Show/hide player grids
        const team = button.getAttribute('data-team');
        document.querySelectorAll('.players-grid').forEach(grid => {
            grid.style.display = 'none';
        });
        document.getElementById(`${team}-players`).style.display = 'grid';
    });
});

// Initialize player grids
if (document.getElementById('male-players')) {
    generatePlayerCards(playersData.male, 'male-players');
    generatePlayerCards(playersData.female, 'female-players');
}

// Calendar functionality
function generateWeekDates(startDate) {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    
    const currentDate = new Date(startDate);
    const currentDay = currentDate.getDay(); // 0 (Sunday) to 6 (Saturday)
    
    // Find the previous Sunday
    const sunday = new Date(currentDate);
    sunday.setDate(currentDate.getDate() - currentDay);
    
    // Generate the week's dates
    const weekDates = [];
    for (let i = 0; i < 7; i++) {
        const date = new Date(sunday);
        date.setDate(sunday.getDate() + i);
        weekDates.push({
            day: days[i],
            date: date.getDate(),
            month: months[date.getMonth()],
            fullDate: date
        });
    }
    
    return weekDates;
}

// Sample schedule data (replace with actual data)
const scheduleData = {
    '2025-09-08': [
        { time: '16:00 - 18:00', class: 'Class A' },
        { time: '18:30 - 20:30', class: 'Class B' }
    ],
    '2025-09-09': [
        { time: '17:00 - 19:00', class: 'Class C' },
        { time: '19:30 - 21:30', class: 'VIP Class' }
    ],
    '2025-09-10': [
        { time: '16:00 - 18:00', class: 'Class D' },
        { time: '18:30 - 20:30', class: 'Class A' }
    ],
    '2025-09-11': [
        { time: '17:00 - 19:00', class: 'Class B' },
        { time: '19:30 - 21:30', class: 'VIP Class' }
    ],
    '2025-09-12': [
        { time: '16:00 - 18:00', class: 'Class C' },
        { time: '18:30 - 20:30', class: 'Class D' }
    ],
    '2025-09-13': [
        { time: '10:00 - 12:00', class: 'Weekend Training' },
        { time: '14:00 - 16:00', class: 'Weekend Training' }
    ],
    '2025-09-14': [
        { time: '10:00 - 12:00', class: 'Weekend Training' },
        { time: '14:00 - 16:00', class: 'Weekend Training' }
    ]
};

function generateSchedule(weekDates) {
    const scheduleGrid = document.querySelector('.schedule-grid');
    if (!scheduleGrid) return;
    
    scheduleGrid.innerHTML = '';
    
    weekDates.forEach(day => {
        const dateStr = day.fullDate.toISOString().split('T')[0];
        const daySchedule = scheduleData[dateStr] || [];
        
        const dayElement = document.createElement('div');
        dayElement.className = 'schedule-day';
        dayElement.innerHTML = `
            <div class="day-name">${day.day}</div>
            <div class="day-date">${day.date} ${day.month}</div>
            <div class="schedule-items">
                ${daySchedule.length > 0 
                    ? daySchedule.map(item => `
                        <div class="schedule-item">
                            <div class="schedule-time">${item.time}</div>
                            <div class="schedule-class">${item.class}</div>
                        </div>
                    `).join('')
                    : '<div class="no-schedule">No training</div>'
                }
            </div>
        `;
        
        // Add 'today' class if the date is today
        const today = new Date();
        if (day.fullDate.toDateString() === today.toDateString()) {
            dayElement.classList.add('today');
        }
        
        scheduleGrid.appendChild(dayElement);
    });
    
    // Update current week display
    const currentWeekElement = document.getElementById('current-week');
    if (currentWeekElement) {
        const startDate = weekDates[0];
        const endDate = weekDates[6];
        currentWeekElement.textContent = `Week of ${startDate.month} ${startDate.date} - ${endDate.month} ${endDate.date}, ${endDate.fullDate.getFullYear()}`;
    }
}

// Initialize calendar
let currentDate = new Date();

// Set to the nearest Sunday
const currentDay = currentDate.getDay();
currentDate.setDate(currentDate.getDate() - currentDay);

// Generate initial schedule
const weekDates = generateWeekDates(currentDate);
generateSchedule(weekDates);

// Previous/Next week navigation
const prevWeekBtn = document.getElementById('prev-week');
const nextWeekBtn = document.getElementById('next-week');

if (prevWeekBtn) {
    prevWeekBtn.addEventListener('click', () => {
        currentDate.setDate(currentDate.getDate() - 7);
        const newWeekDates = generateWeekDates(currentDate);
        generateSchedule(newWeekDates);
    });
}

if (nextWeekBtn) {
    nextWeekBtn.addEventListener('click', () => {
        currentDate.setDate(currentDate.getDate() + 7);
        const newWeekDates = generateWeekDates(currentDate);
        generateSchedule(newWeekDates);
    });
}

// Form submission
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const formObject = {};
        formData.forEach((value, key) => {
            formObject[key] = value;
        });
        
        // Here you would typically send the form data to a server
        console.log('Form submitted:', formObject);
        
        // Show success message
        alert('Thank you for your message! We will get back to you soon.');
        this.reset();
    });
}

// Newsletter subscription
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = this.querySelector('input[type="email"]').value;
        
        // Here you would typically send the email to your server
        console.log('Newsletter subscription:', email);
        
        // Show success message
        alert('Thank you for subscribing to our newsletter!');
        this.reset();
    });
}

// Add animation on scroll
function animateOnScroll() {
    const elements = document.querySelectorAll('.animate-on-scroll');
    
    elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;
        
        if (elementPosition < screenPosition) {
            element.classList.add('animate-fade-in');
        }
    });
}

// Initial check for elements in viewport
window.addEventListener('load', animateOnScroll);
window.addEventListener('scroll', animateOnScroll);

// Add animation classes to sections
document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('section');
    sections.forEach((section, index) => {
        section.classList.add('animate-on-scroll');
        // Add delay based on section order
        section.style.animationDelay = `${index * 0.1}s`;
    });
});

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    initMobileMenu();
    initSmoothScroll();
    initStickyHeader();
    initPlayerTabs();
    initCalendar();
    initContactForm();
    initNewsletterForm();
    initScrollAnimations();
    initLazyLoading();
    initMemoriesTabs();
    initGroupFilter();
    
    // Navbar scroll behavior
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;
    
    // Add 'top' class if at the top of the page
    if (window.scrollY === 0) {
        navbar.classList.add('top');
    }
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        // Add/remove 'top' and 'scrolled' classes based on scroll position
        if (currentScroll <= 10) {
            navbar.classList.add('top');
            navbar.classList.remove('scrolled');
        } else {
            navbar.classList.remove('top');
            navbar.classList.add('scrolled');
        }
        
        // Always show navbar
        navbar.style.transform = 'translateY(0)';
        
        lastScroll = currentScroll;
    });
});

// Initialize Memories Tabs
function initMemoriesTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons and panes
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanes.forEach(pane => pane.classList.remove('active'));
            
            // Add active class to clicked button and corresponding pane
            this.classList.add('active');
            const tabId = this.getAttribute('data-tab');
            document.getElementById(`${tabId}-tab`).classList.add('active');
        });
    });
}

// Initialize Group Filter
function initGroupFilter() {
    const groupButtons = document.querySelectorAll('.group-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    groupButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Update active state
            groupButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            const group = this.getAttribute('data-group');
            
            // Filter items
            galleryItems.forEach(item => {
                if (group === 'all' || item.getAttribute('data-group') === group) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
            
            // Add animation class
            const grid = document.querySelector('.gallery-grid');
            grid.classList.add('filtering');
            setTimeout(() => {
                grid.classList.remove('filtering');
            }, 300);
        });
    });
}

// Lazy loading for images
document.addEventListener('DOMContentLoaded', function() {
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });
    
    lazyImages.forEach(img => {
        imageObserver.observe(img);
    });
});
