// ==========================================
// APOLOGY WEBSITE - JAVASCRIPT
// Page Navigation & Interactions
// ==========================================

let currentPage = 1;
const totalPages = 4;
let audioPlaying = true; // Music starts ON by default

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeEventListeners();
    showPage(1);
    initializeAudio();
});

// ==========================================
// NAVIGATION FUNCTIONS
// ==========================================

/**
 * Navigate to next page
 */
function nextPage() {
    if (currentPage < totalPages) {
        currentPage++;
        showPage(currentPage);
        // Add some celebratory effect when advancing pages
        triggerPageTransition();
    }
}

/**
 * Show specific page
 * @param {number} pageNum - Page number to display (1-4)
 */
function showPage(pageNum) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });

    // Show current page
    const currentPageElement = document.querySelector(`.page-${pageNum}`);
    if (currentPageElement) {
        currentPageElement.classList.add('active');
    }

    // Scroll to top
    window.scrollTo(0, 0);

    // Trigger fade-in animations for elements with fade-in-on-view class
    triggerFadeInAnimations();
}

/**
 * Trigger page transition animation
 */
function triggerPageTransition() {
    // Add subtle particle effect on navigation
    createConfetti();
}

/**
 * Create confetti effect for celebration
 */
function createConfetti() {
    const emojis = ['💕', '💖', '💗', '✨', '🌸'];
    
    for (let i = 0; i < 8; i++) {
        const emoji = emojis[Math.floor(Math.random() * emojis.length)];
        const confetti = document.createElement('div');
        confetti.textContent = emoji;
        confetti.style.position = 'fixed';
        confetti.style.left = Math.random() * window.innerWidth + 'px';
        confetti.style.top = '0px';
        confetti.style.fontSize = (Math.random() * 1.5 + 1.5) + 'rem';
        confetti.style.opacity = '0.8';
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '1000';
        confetti.style.animation = `fall ${Math.random() * 2 + 2}s linear forwards`;
        document.body.appendChild(confetti);

        // Remove after animation
        setTimeout(() => confetti.remove(), 3000);
    }
}

// Add fall animation to stylesheet dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes fall {
        from {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
        }
        to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ==========================================
// FADE IN ANIMATIONS
// ==========================================

/**
 * Trigger fade-in animations for elements with fade-in-on-view class
 */
function triggerFadeInAnimations() {
    // Delay animations slightly to create staggered effect
    const fadeElements = document.querySelectorAll('.fade-in-on-view');
    
    fadeElements.forEach((element, index) => {
        // Reset animation
        element.style.animation = 'none';
        
        // Trigger reflow to restart animation
        void element.offsetWidth;
        
        // Add animation with staggered delay
        element.style.animation = `fadeInUp 0.8s ease-out ${0.1 * index}s both`;
    });
}

// ==========================================
// EVENT LISTENERS INITIALIZATION
// ==========================================

/**
 * Initialize all event listeners
 */
function initializeEventListeners() {
    // Audio toggle button
    const audioToggle = document.getElementById('audioToggle');
    if (audioToggle) {
        audioToggle.addEventListener('click', toggleAudio);
    }

    // Add keyboard navigation (optional)
    document.addEventListener('keydown', handleKeyPress);

    // Add button hover effects with sound (optional)
    const buttons = document.querySelectorAll('.liquid-button');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', playButtonHoverSound);
        button.addEventListener('click', playButtonClickSound);
    });
}

/**
 * Handle keyboard navigation
 * @param {KeyboardEvent} event - Keyboard event
 */
function handleKeyPress(event) {
    if (event.key === 'ArrowRight' || event.key === 'Enter') {
        const nextButton = document.querySelector('.page.active .liquid-button');
        if (nextButton && currentPage < totalPages) {
            nextButton.click();
        }
    }
}

// ==========================================
// AUDIO FUNCTIONALITY
// ==========================================

/**
 * Initialize audio system - Auto-play music on load
 */
function initializeAudio() {
    const bgMusic = document.getElementById('bgMusic');
    const audioToggle = document.getElementById('audioToggle');
    
    if (bgMusic) {
        bgMusic.volume = 0.3; // Set volume to 30%
        
        // Unmute the audio (it was muted for autoplay to work on mobile)
        bgMusic.muted = false;
        
        // Try to play music
        const playPromise = bgMusic.play();
        if (playPromise !== undefined) {
            playPromise.catch(error => {
                console.log('Audio autoplay triggered. User may need to click to enable:', error);
            });
        }
    }
    
    // Set button to show music is ON
    if (audioToggle) {
        audioToggle.style.opacity = '1';
    }
}

/**
 * Toggle background music
 */
function toggleAudio() {
    const bgMusic = document.getElementById('bgMusic');
    const audioToggle = document.getElementById('audioToggle');
    
    if (!bgMusic) return;

    if (audioPlaying) {
        bgMusic.pause();
        audioPlaying = false;
        audioToggle.style.opacity = '0.6';
    } else {
        bgMusic.play().catch(error => {
            console.log('Audio autoplay not allowed:', error);
            // Browsers may block autoplay, so we just log the error
        });
        audioPlaying = true;
        audioToggle.style.opacity = '1';
    }
}

/**
 * Play button hover sound (optional - using Web Audio API)
 */
function playButtonHoverSound() {
    // Simple beep using Web Audio API
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = 1000;
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.1);
    } catch (e) {
        // Fallback if Web Audio API is not supported
    }
}

/**
 * Play button click sound (optional)
 */
function playButtonClickSound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = 1200;
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.15);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.15);
    } catch (e) {
        // Fallback if Web Audio API is not supported
    }
}

// ==========================================
// MICRO-INTERACTIONS & EFFECTS
// ==========================================

/**
 * Add click ripple effect to buttons
 */
function addRippleEffect(event) {
    const button = event.currentTarget;
    const ripple = document.createElement('span');
    
    ripple.style.position = 'absolute';
    ripple.style.borderRadius = '50%';
    ripple.style.backgroundColor = 'rgba(255, 255, 255, 0.6)';
    ripple.style.transform = 'scale(0)';
    ripple.style.animation = 'ripple 0.6s ease-out';
    
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    
    button.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
}

// Add ripple effect to buttons
document.addEventListener('DOMContentLoaded', function() {
    const buttons = document.querySelectorAll('.liquid-button');
    buttons.forEach(button => {
        button.addEventListener('click', addRippleEffect);
    });
});

// ==========================================
// UTILITY FUNCTIONS
// ==========================================

/**
 * Add animation to element
 * @param {HTMLElement} element - Element to animate
 * @param {string} animationName - Animation name
 * @param {number} duration - Duration in milliseconds
 */
function animateElement(element, animationName, duration = 500) {
    element.style.animation = `${animationName} ${duration}ms ease-out`;
    
    setTimeout(() => {
        element.style.animation = '';
    }, duration);
}

/**
 * Smooth scroll to element
 * @param {HTMLElement} element - Element to scroll to
 */
function smoothScroll(element) {
    element.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
    });
}

// ==========================================
// TOUCH & GESTURE SUPPORT
// ==========================================

let touchStartX = 0;

document.addEventListener('touchstart', function(e) {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', function(e) {
    const touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;

    // Swipe left to go next page
    if (diff > 50 && currentPage < totalPages) {
        nextPage();
    }

    // Swipe right to go previous page (optional)
    // if (diff < -50 && currentPage > 1) {
    //     previousPage();
    // }
});

// ==========================================
// ADDITIONAL FEATURES
// ==========================================

/**
 * Prevent right-click on page (optional, remove if not desired)
 */
// document.addEventListener('contextmenu', function(e) {
//     e.preventDefault();
//     return false;
// });

/**
 * Console message (fun easter egg)
 */
console.log('%cA Letter for You 💕', 'font-size: 24px; color: #ff91c9; font-weight: bold;');
console.log('%cMade with love and JavaScript ✨', 'font-size: 14px; color: #d9bfef;');
