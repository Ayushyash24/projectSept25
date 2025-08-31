// // Initialize GSAP
// gsap.registerPlugin();

// // DOM Elements
// const menuToggle = document.getElementById('menuToggle');
// const sidebar = document.getElementById('sidebar');
// const overlay = document.getElementById('overlay');
// const statusToggle = document.getElementById('statusToggle');
// const notificationBell = document.getElementById('notificationBell');
// const navItems = document.querySelectorAll('.nav-item');
// const contentSections = document.querySelectorAll('.content-section');

// // Initialize the dashboard
// document.addEventListener('DOMContentLoaded', function() {
//     initializeAnimations();
//     setupEventListeners();
//     animateCounters();
//     animateCharts();
//     animateCards();
// });

// function initializeAnimations() {
//     // Initial page load animations
//     gsap.set('.top-nav', { y: -100 });
//     gsap.set('.sidebar', { x: -100 });
//     gsap.set('.stat-card', { y: 50, opacity: 0 });
//     gsap.set('.content-card', { y: 30, opacity: 0 });
    
//     // Animate in sequence
//     const tl = gsap.timeline();
    
//     tl.to('.top-nav', {
//         y: 0,
//         duration: 0.6,
//         ease: 'power3.out'
//     })
//     .to('.sidebar', {
//         x: 0,
//         duration: 0.6,
//         ease: 'power3.out'
//     }, '-=0.3')
//     .to('.stat-card', {
//         y: 0,
//         opacity: 1,
//         duration: 0.6,
//         stagger: 0.1,
//         ease: 'power3.out'
//     }, '-=0.2')
//     .to('.content-card', {
//         y: 0,
//         opacity: 1,
//         duration: 0.6,
//         stagger: 0.1,
//         ease: 'power3.out'
//     }, '-=0.3');
// }

// function setupEventListeners() {
//     // Mobile menu toggle
//     menuToggle.addEventListener('click', toggleSidebar);
//     overlay.addEventListener('click', closeSidebar);
    
//     // Status toggle
//     statusToggle.addEventListener('click', toggleStatusDropdown);
    
//     // Status options
//     document.querySelectorAll('.status-option').forEach(option => {
//         option.addEventListener('click', (e) => {
//             const status = e.currentTarget.dataset.status;
//             updateStatus(status);
//         });
//     });
    
//     // Navigation items
//     navItems.forEach(item => {
//         item.addEventListener('click', (e) => {
//             e.preventDefault();
//             const section = e.currentTarget.dataset.section;
//             switchSection(section);
//         });
//     });
    
//     // Notification bell animation
//     notificationBell.addEventListener('click', () => {
//         gsap.to('.notification-bell', {
//             scale: 1.1,
//             duration: 0.1,
//             yoyo: true,
//             repeat: 1
//         });
//     });
    
//     // Close status dropdown when clicking outside
//     document.addEventListener('click', (e) => {
//         if (!statusToggle.contains(e.target)) {
//             statusToggle.classList.remove('active');
//         }
//     });
    
//     // Add hover animations to cards
//     document.querySelectorAll('.stat-card, .appointment-card, .student-card').forEach(card => {
//         card.addEventListener('mouseenter', () => {
//             gsap.to(card, {
//                 scale: 1.02,
//                 duration: 0.3,
//                 ease: 'power2.out'
//             });
//         });
        
//         card.addEventListener('mouseleave', () => {
//             gsap.to(card, {
//                 scale: 1,
//                 duration: 0.3,
//                 ease: 'power2.out'
//             });
//         });
//     });
// }

// function toggleSidebar() {
//     sidebar.classList.toggle('active');
//     overlay.classList.toggle('active');
    
//     // Animate hamburger menu
//     const spans = menuToggle.querySelectorAll('span');
//     if (sidebar.classList.contains('active')) {
//         gsap.to(spans[0], { rotation: 45, y: 6, duration: 0.3 });
//         gsap.to(spans[1], { opacity: 0, duration: 0.3 });
//         gsap.to(spans[2], { rotation: -45, y: -6, duration: 0.3 });
//     } else {
//         gsap.to(spans[0], { rotation: 0, y: 0, duration: 0.3 });
//         gsap.to(spans[1], { opacity: 1, duration: 0.3 });
//         gsap.to(spans[2], { rotation: 0, y: 0, duration: 0.3 });
//     }
// }

// function closeSidebar() {
//     sidebar.classList.remove('active');
//     overlay.classList.remove('active');
    
//     const spans = menuToggle.querySelectorAll('span');
//     gsap.to(spans[0], { rotation: 0, y: 0, duration: 0.3 });
//     gsap.to(spans[1], { opacity: 1, duration: 0.3 });
//     gsap.to(spans[2], { rotation: 0, y: 0, duration: 0.3 });
// }

// function toggleStatusDropdown() {
//     statusToggle.classList.toggle('active');
// }

// function updateStatus(status) {
//     const indicator = document.querySelector('.status-indicator');
//     const statusText = document.querySelector('.status-text');
    
//     // Remove all status classes
//     indicator.classList.remove('available', 'busy', 'offline');
//     indicator.classList.add(status);
    
//     // Update text
//     statusText.textContent = status.charAt(0).toUpperCase() + status.slice(1);
    
//     // Close dropdown
//     statusToggle.classList.remove('active');
    
//     // Animate status change
//     gsap.to(indicator, {
//         scale: 1.3,
//         duration: 0.2,
//         yoyo: true,
//         repeat: 1
//     });
// }

// function switchSection(sectionName) {
//     // Update active nav item
//     navItems.forEach(item => item.classList.remove('active'));
//     document.querySelector(`[data-section="${sectionName}"]`).classList.add('active');
    
//     // Hide all sections
//     contentSections.forEach(section => section.classList.remove('active'));
    
//     // Show target section
//     const targetSection = document.getElementById(`${sectionName}Section`);
//     if (targetSection) {
//         targetSection.classList.add('active');
        
//         // Animate section transition
//         gsap.fromTo(targetSection, 
//             { opacity: 0, y: 20 },
//             { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }
//         );
//     }
    
//     // Close sidebar on mobile
//     if (window.innerWidth <= 768) {
//         closeSidebar();
//     }
// }

// function animateCounters() {
//     document.querySelectorAll('.stat-value[data-value]').forEach(element => {
//         const targetValue = parseInt(element.dataset.value);
//         const isEarning = element.textContent.includes('$');
        
//         gsap.to({ value: 0 }, {
//             value: targetValue,
//             duration: 2,
//             ease: 'power3.out',
//             onUpdate: function() {
//                 const currentValue = Math.round(this.targets()[0].value);
//                 if (isEarning) {
//                     element.textContent = `$${currentValue.toLocaleString()}`;
//                 } else {
//                     element.textContent = currentValue.toLocaleString();
//                 }
//             }
//         });
//     });
    
//     // Animate quick stats
//     document.querySelectorAll('.quick-stat-value[data-value]').forEach(element => {
//         const targetValue = parseInt(element.dataset.value);
//         const isPercentage = element.textContent.includes('%');
        
//         gsap.to({ value: 0 }, {
//             value: targetValue,
//             duration: 2,
//             delay: 0.5,
//             ease: 'power3.out',
//             onUpdate: function() {
//                 const currentValue = Math.round(this.targets()[0].value);
//                 if (isPercentage) {
//                     element.textContent = `${currentValue}%`;
//                 } else {
//                     element.textContent = currentValue.toLocaleString();
//                 }
//             }
//         });
//     });
// }

// function animateCharts() {
//     // Animate chart bars
//     document.querySelectorAll('.chart-bar').forEach((bar, index) => {
//         const height = bar.dataset.height;
//         const barElement = bar.querySelector('.bar');
        
//         gsap.set(barElement, { height: 0 });
//         gsap.to(barElement, {
//             height: `${height}%`,
//             duration: 1,
//             delay: index * 0.1,
//             ease: 'power3.out'
//         });
//     });
    
//     // Animate progress bars
//     document.querySelectorAll('.progress-fill[data-progress]').forEach(progress => {
//         const targetWidth = progress.dataset.progress;
        
//         gsap.set(progress, { width: 0 });
//         gsap.to(progress, {
//             width: `${targetWidth}%`,
//             duration: 1.5,
//             delay: 1,
//             ease: 'power3.out'
//         });
//     });
// }

// function animateCards() {
//     // Stagger animation for appointment cards
//     gsap.set('.appointment-card', { x: -30, opacity: 0 });
//     gsap.to('.appointment-card', {
//         x: 0,
//         opacity: 1,
//         duration: 0.6,
//         stagger: 0.1,
//         delay: 1,
//         ease: 'power3.out'
//     });
    
//     // Pulse animation for active status
//     gsap.to('.appointment-card.active', {
//         scale: 1.02,
//         duration: 2,
//         yoyo: true,
//         repeat: -1,
//         ease: 'power2.inOut'
//     });
// }

// // Smooth scrolling for long content
// function smoothScroll(target) {
//     gsap.to(window, {
//         scrollTo: target,
//         duration: 1,
//         ease: 'power3.inOut'
//     });
// }

// // Real-time clock update
// function updateClock() {
//     const now = new Date();
//     const timeString = now.toLocaleTimeString('en-US', {
//         hour: '2-digit',
//         minute: '2-digit',
//         hour12: true
//     });
    
//     // You can add a clock element if needed
//     // const clockElement = document.getElementById('clock');
//     // if (clockElement) clockElement.textContent = timeString;
// }

// // Update clock every minute
// setInterval(updateClock, 60000);

// // Add floating animations to profile images
// gsap.to('.profile-image, .sidebar-profile-image, .student-avatar', {
//     y: -5,
//     duration: 3,
//     yoyo: true,
//     repeat: -1,
//     ease: 'power2.inOut',
//     stagger: 0.2
// });

// // Notification bell shake animation
// function shakeNotificationBell() {
//     gsap.to('.notification-bell', {
//         rotation: 15,
//         duration: 0.1,
//         yoyo: true,
//         repeat: 5,
//         ease: 'power2.inOut'
//     });
// }

// // Trigger notification animation every 30 seconds
// setInterval(shakeNotificationBell, 30000);

// // Add sparkle effect to earnings cards
// function addSparkleEffect() {
//     const earningsCards = document.querySelectorAll('.stat-card.earnings, .stat-card.total-earnings');
    
//     earningsCards.forEach(card => {
//         card.addEventListener('mouseenter', () => {
//             // Create sparkle elements
//             for (let i = 0; i < 5; i++) {
//                 const sparkle = document.createElement('div');
//                 sparkle.style.cssText = `
//                     position: absolute;
//                     width: 4px;
//                     height: 4px;
//                     background: #FFD700;
//                     border-radius: 50%;
//                     pointer-events: none;
//                     top: ${Math.random() * 100}%;
//                     left: ${Math.random() * 100}%;
//                 `;
//                 card.appendChild(sparkle);
                
//                 gsap.to(sparkle, {
//                     scale: 0,
//                     opacity: 0,
//                     duration: 0.8,
//                     ease: 'power2.out',
//                     onComplete: () => sparkle.remove()
//                 });
//             }
//         });
//     });
// }

// // Initialize sparkle effect
// addSparkleEffect();

// // Responsive navigation handling
// window.addEventListener('resize', () => {
//     if (window.innerWidth > 768) {
//         sidebar.classList.remove('active');
//         overlay.classList.remove('active');
//     }
// });

// // Initialize everything
// updateClock();


// Initialize GSAP
gsap.registerPlugin();

// DOM Elements
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');
const statusToggle = document.getElementById('statusToggle');
const notificationBell = document.getElementById('notificationBell');
const navItems = document.querySelectorAll('.nav-item');
const contentSections = document.querySelectorAll('.content-section');

// Initialize the dashboard
document.addEventListener('DOMContentLoaded', function() {
    initializeAnimations();
    setupEventListeners();
    animateCounters();
    animateCharts();
    animateCards();
});

// -------------------- Animations --------------------
function initializeAnimations() {
    gsap.set('.top-nav', { y: -100 });
    gsap.set('.sidebar', { x: -100 });
    gsap.set('.stat-card', { y: 50, opacity: 0 });
    gsap.set('.content-card', { y: 30, opacity: 0 });

    const tl = gsap.timeline();
    tl.to('.top-nav', { y: 0, duration: 0.6, ease: 'power3.out' })
      .to('.sidebar', { x: 0, duration: 0.6, ease: 'power3.out' }, '-=0.3')
      .to('.stat-card', { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power3.out' }, '-=0.2')
      .to('.content-card', { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power3.out' }, '-=0.3');
}

// -------------------- Event Listeners --------------------
function setupEventListeners() {
    menuToggle.addEventListener('click', toggleSidebar);
    overlay.addEventListener('click', closeSidebar);
    statusToggle.addEventListener('click', toggleStatusDropdown);

    document.querySelectorAll('.status-option').forEach(option => {
        option.addEventListener('click', e => {
            const status = e.currentTarget.dataset.status;
            updateStatus(status);
        });
    });

    navItems.forEach(item => {
        item.addEventListener('click', e => {
            e.preventDefault();
            const section = e.currentTarget.dataset.section;
            switchSection(section);
        });
    });

    notificationBell.addEventListener('click', () => {
        gsap.to('.notification-bell', { scale: 1.1, duration: 0.1, yoyo: true, repeat: 1 });
    });

    document.addEventListener('click', e => {
        if (!statusToggle.contains(e.target)) statusToggle.classList.remove('active');
    });

    document.querySelectorAll('.stat-card, .appointment-card, .student-card').forEach(card => {
        card.addEventListener('mouseenter', () => gsap.to(card, { scale: 1.02, duration: 0.3, ease: 'power2.out' }));
        card.addEventListener('mouseleave', () => gsap.to(card, { scale: 1, duration: 0.3, ease: 'power2.out' }));
    });
}

// -------------------- Sidebar --------------------
function toggleSidebar() {
    sidebar.classList.toggle('active');
    overlay.classList.toggle('active');

    const spans = menuToggle.querySelectorAll('span');
    if (sidebar.classList.contains('active')) {
        gsap.to(spans[0], { rotation: 45, y: 6, duration: 0.3 });
        gsap.to(spans[1], { opacity: 0, duration: 0.3 });
        gsap.to(spans[2], { rotation: -45, y: -6, duration: 0.3 });
    } else {
        gsap.to(spans[0], { rotation: 0, y: 0, duration: 0.3 });
        gsap.to(spans[1], { opacity: 1, duration: 0.3 });
        gsap.to(spans[2], { rotation: 0, y: 0, duration: 0.3 });
    }
}

function closeSidebar() {
    sidebar.classList.remove('active');
    overlay.classList.remove('active');

    const spans = menuToggle.querySelectorAll('span');
    gsap.to(spans[0], { rotation: 0, y: 0, duration: 0.3 });
    gsap.to(spans[1], { opacity: 1, duration: 0.3 });
    gsap.to(spans[2], { rotation: 0, y: 0, duration: 0.3 });
}

// -------------------- Status --------------------
function toggleStatusDropdown() {
    statusToggle.classList.toggle('active');
}

function updateStatus(status) {
    const indicator = document.querySelector('.status-indicator');
    const statusText = document.querySelector('.status-text');

    indicator.classList.remove('available', 'busy', 'offline');
    indicator.classList.add(status);
    statusText.textContent = status.charAt(0).toUpperCase() + status.slice(1);
    statusToggle.classList.remove('active');

    gsap.to(indicator, { scale: 1.3, duration: 0.2, yoyo: true, repeat: 1 });
}

// -------------------- Navigation --------------------
function switchSection(sectionName) {
    navItems.forEach(item => item.classList.remove('active'));
    document.querySelector(`[data-section="${sectionName}"]`).classList.add('active');

    contentSections.forEach(section => section.classList.remove('active'));

    const targetSection = document.getElementById(`${sectionName}Section`);
    if (targetSection) {
        targetSection.classList.add('active');
        gsap.fromTo(targetSection, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' });
    }

    if (window.innerWidth <= 768) closeSidebar();
}

// -------------------- Counters --------------------
function animateCounters() {
    document.querySelectorAll('.stat-value[data-value]').forEach(element => {
        const targetValue = parseInt(element.dataset.value);
        const isEarning = element.textContent.includes('$');

        gsap.to({ value: 0 }, {
            value: targetValue,
            duration: 2,
            ease: 'power3.out',
            onUpdate: function() {
                const currentValue = Math.round(this.targets()[0].value);
                element.textContent = isEarning ? `$${currentValue.toLocaleString()}` : currentValue.toLocaleString();
            }
        });
    });

    document.querySelectorAll('.quick-stat-value[data-value]').forEach(element => {
        const targetValue = parseInt(element.dataset.value);
        const isPercentage = element.textContent.includes('%');

        gsap.to({ value: 0 }, {
            value: targetValue,
            duration: 2,
            delay: 0.5,
            ease: 'power3.out',
            onUpdate: function() {
                const currentValue = Math.round(this.targets()[0].value);
                element.textContent = isPercentage ? `${currentValue}%` : currentValue.toLocaleString();
            }
        });
    });
}

// -------------------- Charts --------------------
function animateCharts() {
    document.querySelectorAll('.chart-bar').forEach((bar, index) => {
        const height = bar.dataset.height;
        const barElement = bar.querySelector('.bar');
        gsap.set(barElement, { height: 0 });
        gsap.to(barElement, { height: `${height}%`, duration: 1, delay: index * 0.1, ease: 'power3.out' });
    });

    document.querySelectorAll('.progress-fill[data-progress]').forEach(progress => {
        const targetWidth = progress.dataset.progress;
        gsap.set(progress, { width: 0 });
        gsap.to(progress, { width: `${targetWidth}%`, duration: 1.5, delay: 1, ease: 'power3.out' });
    });
}

// -------------------- Cards --------------------
function animateCards() {
    gsap.set('.appointment-card', { x: -30, opacity: 0 });
    gsap.to('.appointment-card', { x: 0, opacity: 1, duration: 0.6, stagger: 0.1, delay: 1, ease: 'power3.out' });

    gsap.to('.appointment-card.active', { scale: 1.02, duration: 2, yoyo: true, repeat: -1, ease: 'power2.inOut' });

    // Make student details anonymous
    document.querySelectorAll('.student-card .student-name, .student-card .student-email').forEach(el => {
        el.textContent = 'Anonymous';
    });
}

// -------------------- Clock --------------------
function updateClock() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
    const clockElement = document.getElementById('clock');
    if (clockElement) clockElement.textContent = timeString;
}
setInterval(updateClock, 60000);
updateClock();

// -------------------- Profile Floating --------------------
gsap.to('.profile-image, .sidebar-profile-image, .student-avatar', { y: -5, duration: 3, yoyo: true, repeat: -1, ease: 'power2.inOut', stagger: 0.2 });

// -------------------- Notification --------------------
function shakeNotificationBell() {
    gsap.to('.notification-bell', { rotation: 15, duration: 0.1, yoyo: true, repeat: 5, ease: 'power2.inOut' });
}
setInterval(shakeNotificationBell, 30000);

// -------------------- Sparkle Effect --------------------
function addSparkleEffect() {
    const earningsCards = document.querySelectorAll('.stat-card.earnings, .stat-card.total-earnings');
    earningsCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            for (let i = 0; i < 5; i++) {
                const sparkle = document.createElement('div');
                sparkle.style.cssText = `
                    position: absolute;
                    width: 4px; height: 4px;
                    background: #FFD700;
                    border-radius: 50%;
                    pointer-events: none;
                    top: ${Math.random() * 100}%;
                    left: ${Math.random() * 100}%;
                `;
                card.appendChild(sparkle);
                gsap.to(sparkle, { scale: 0, opacity: 0, duration: 0.8, ease: 'power2.out', onComplete: () => sparkle.remove() });
            }
        });
    });
}
addSparkleEffect();

// -------------------- Responsive --------------------
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        sidebar.classList.remove('active');
        overlay.classList.remove('active');
    }
});
