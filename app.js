// Application state
let currentSlide = 1;
const totalSlides = 20;
let presentationStarted = false;

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    updateSlideCounter();
    updateNavigationButtons();
    updateNavigationHighlight();
}

// Start presentation
function startPresentation() {
    const welcomeScreen = document.getElementById('welcome-screen');
    const mainApp = document.getElementById('main-app');
    
    welcomeScreen.classList.add('hidden');
    mainApp.classList.remove('hidden');
    
    presentationStarted = true;
    goToSlide(1);
}

// Restart presentation
function restartPresentation() {
    const welcomeScreen = document.getElementById('welcome-screen');
    const mainApp = document.getElementById('main-app');
    
    mainApp.classList.add('hidden');
    welcomeScreen.classList.remove('hidden');
    
    presentationStarted = false;
    currentSlide = 1;
    
    // Reset all interactive elements
    resetInteractiveElements();
}

// Navigation functions
function goToSlide(slideNumber) {
    if (slideNumber < 1 || slideNumber > totalSlides) return;
    
    // Hide current slide
    const currentSlideElement = document.querySelector('.slide.active');
    if (currentSlideElement) {
        currentSlideElement.classList.remove('active');
    }
    
    // Show target slide
    const targetSlide = document.getElementById(`slide-${slideNumber}`);
    if (targetSlide) {
        targetSlide.classList.add('active');
        currentSlide = slideNumber;
        
        updateSlideCounter();
        updateNavigationButtons();
        updateNavigationHighlight();
    }
}

function nextSlide() {
    if (currentSlide < totalSlides) {
        goToSlide(currentSlide + 1);
    }
}

function previousSlide() {
    if (currentSlide > 1) {
        goToSlide(currentSlide - 1);
    }
}

// Update UI elements
function updateSlideCounter() {
    const currentSlideSpan = document.getElementById('current-slide');
    const totalSlidesSpan = document.getElementById('total-slides');
    
    if (currentSlideSpan) currentSlideSpan.textContent = currentSlide;
    if (totalSlidesSpan) totalSlidesSpan.textContent = totalSlides;
}

function updateNavigationButtons() {
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    
    if (prevBtn) {
        prevBtn.disabled = currentSlide === 1;
        prevBtn.style.opacity = currentSlide === 1 ? '0.5' : '1';
    }
    
    if (nextBtn) {
        if (currentSlide === totalSlides) {
            nextBtn.textContent = 'Tamamla';
        } else {
            nextBtn.textContent = 'Sonraki →';
        }
    }
}

function updateNavigationHighlight() {
    // Remove active class from all navigation links
    const navLinks = document.querySelectorAll('.nav-list a');
    navLinks.forEach(link => {
        link.classList.remove('active');
    });
    
    // Add active class to current slide link
    const currentNavLink = document.querySelector(`[data-slide="${currentSlide}"]`);
    if (currentNavLink) {
        currentNavLink.classList.add('active');
    }
}

// Interactive card functionality
function flipCard(cardElement) {
    cardElement.classList.toggle('flipped');
}

// Base highlighting
function highlightBase(baseType) {
    // Remove previous highlights
    document.querySelectorAll('.base').forEach(base => {
        base.classList.remove('highlighted');
    });
    
    // Add highlight to clicked base
    const baseElement = document.querySelector(`.base.${baseType}`);
    if (baseElement) {
        baseElement.classList.add('highlighted');
        
        // Remove highlight after animation
        setTimeout(() => {
            baseElement.classList.remove('highlighted');
        }, 2000);
    }
}

// Histone animation
function animateHistone() {
    const histoneModel = document.querySelector('.histone-dna-model');
    if (histoneModel) {
        histoneModel.style.transform = 'scale(1.1)';
        histoneModel.style.transition = 'transform 0.3s ease';
        
        setTimeout(() => {
            histoneModel.style.transform = 'scale(1)';
        }, 300);
    }
}

// Component highlighting
function highlightComponent(componentType) {
    // Remove previous highlights
    document.querySelectorAll('.component-item').forEach(item => {
        item.classList.remove('highlighted');
    });
    
    // Add highlight based on component type
    let selector;
    switch(componentType) {
        case 'core':
            selector = '.component-item:nth-child(1)';
            break;
        case 'dna':
            selector = '.component-item:nth-child(2)';
            break;
        case 'linker':
            selector = '.component-item:nth-child(3)';
            break;
        case 'structure':
            selector = '.component-item:nth-child(4)';
            break;
    }
    
    const element = document.querySelector(selector);
    if (element) {
        element.classList.add('highlighted');
        
        setTimeout(() => {
            element.classList.remove('highlighted');
        }, 3000);
    }
}

// Chromatin highlighting
function highlightChromatin(chromatinType) {
    const chromatinElements = document.querySelectorAll('.chromatin-type');
    
    // Remove previous highlights
    chromatinElements.forEach(element => {
        element.style.transform = 'scale(1)';
    });
    
    // Highlight selected chromatin type
    const targetElement = document.querySelector(`.chromatin-type.${chromatinType}`);
    if (targetElement) {
        targetElement.style.transform = 'scale(1.05)';
        
        setTimeout(() => {
            targetElement.style.transform = 'scale(1)';
        }, 2000);
    }
}

// Chromosome part highlighting
function highlightPart(partType) {
    // Remove previous highlights
    document.querySelectorAll('.part-item').forEach(item => {
        item.style.backgroundColor = '';
        item.style.borderColor = '';
    });
    
    // Find and highlight the correct part
    const partItems = document.querySelectorAll('.part-item');
    let targetIndex;
    
    switch(partType) {
        case 'telomeres':
            targetIndex = 0;
            break;
        case 'centromeres':
            targetIndex = 1;
            break;
        case 'origins':
            targetIndex = 2;
            break;
        case 'arms':
            targetIndex = 3;
            break;
    }
    
    if (partItems[targetIndex]) {
        const element = partItems[targetIndex];
        element.style.backgroundColor = 'var(--color-bg-1)';
        element.style.borderColor = 'var(--color-primary)';
        element.style.transform = 'translateY(-4px)';
        
        setTimeout(() => {
            element.style.backgroundColor = '';
            element.style.borderColor = '';
            element.style.transform = '';
        }, 2000);
    }
}

// Sequence expansion
function expandSequence(sequenceType) {
    const details = document.getElementById(`${sequenceType}-details`);
    if (details) {
        details.classList.toggle('hidden');
    }
}

// Epigenetic mechanism display
function showMechanism(mechanismType) {
    const mechanisms = document.querySelectorAll('.mechanism-item');
    
    // Reset all mechanisms
    mechanisms.forEach(item => {
        item.style.transform = 'scale(1)';
    });
    
    // Highlight selected mechanism
    let targetMechanism;
    if (mechanismType === 'methylation') {
        targetMechanism = mechanisms[0];
    } else if (mechanismType === 'histone') {
        targetMechanism = mechanisms[1];
    }
    
    if (targetMechanism) {
        targetMechanism.style.transform = 'scale(1.1)';
        
        setTimeout(() => {
            targetMechanism.style.transform = 'scale(1)';
        }, 1500);
    }
}

// Methylation animation
function animateMethylation() {
    const model = document.querySelector('.dna-methylation-model');
    if (model) {
        const cytosine = model.querySelector('.cytosine');
        const arrow = model.querySelector('.methylation-arrow');
        const methylatedCytosine = model.querySelector('.methylated-cytosine');
        
        // Animation sequence
        cytosine.style.transform = 'scale(1.2)';
        
        setTimeout(() => {
            cytosine.style.transform = 'scale(1)';
            arrow.style.color = 'var(--color-success)';
        }, 500);
        
        setTimeout(() => {
            methylatedCytosine.style.transform = 'scale(1.2)';
            arrow.style.color = 'var(--color-primary)';
        }, 1000);
        
        setTimeout(() => {
            methylatedCytosine.style.transform = 'scale(1)';
        }, 1500);
    }
}

// Histone modification highlighting
function highlightModification(modificationType) {
    const modifications = document.querySelectorAll('.modification-item');
    
    // Reset all modifications
    modifications.forEach(item => {
        item.style.transform = 'scale(1)';
        item.style.boxShadow = '';
    });
    
    // Highlight selected modification
    let targetModification;
    if (modificationType === 'acetylation') {
        targetModification = modifications[0];
    } else if (modificationType === 'deacetylation') {
        targetModification = modifications[1];
    }
    
    if (targetModification) {
        targetModification.style.transform = 'scale(1.1)';
        targetModification.style.boxShadow = '0 0 20px rgba(var(--color-primary-rgb, 33, 128, 141), 0.5)';
        
        setTimeout(() => {
            targetModification.style.transform = 'scale(1)';
            targetModification.style.boxShadow = '';
        }, 2000);
    }
}

// Assessment question reveal
function revealAnswer(questionNumber) {
    const answer = document.getElementById(`answer-${questionNumber}`);
    if (answer) {
        answer.classList.toggle('hidden');
    }
}

// Pharmacy-specific interactive functions
function showExample(exampleType) {
    const details = document.getElementById(`${exampleType}-details`);
    if (details) {
        details.classList.toggle('hidden');
    }
}

function highlightTarget(targetType) {
    // Remove previous highlights
    document.querySelectorAll('.target-item').forEach(item => {
        item.style.backgroundColor = '';
        item.style.borderColor = '';
        item.style.transform = '';
    });
    
    // Find and highlight the correct target
    const targetItems = document.querySelectorAll('.target-item');
    let targetIndex;
    
    switch(targetType) {
        case 'dnmt':
            targetIndex = 0;
            break;
        case 'hdac':
            targetIndex = 1;
            break;
        case 'reader':
            targetIndex = 2;
            break;
    }
    
    if (targetItems[targetIndex]) {
        const element = targetItems[targetIndex];
        element.style.backgroundColor = 'var(--color-bg-1)';
        element.style.borderColor = 'var(--color-primary)';
        element.style.transform = 'scale(1.05)';
        
        setTimeout(() => {
            element.style.backgroundColor = '';
            element.style.borderColor = '';
            element.style.transform = '';
        }, 2000);
    }
}

function showDrugDetails(drugType) {
    const details = document.getElementById(`${drugType}-details`);
    if (details) {
        details.classList.toggle('hidden');
    }
}

function showHdacDetails(drugType) {
    const details = document.getElementById(`${drugType}-details`);
    if (details) {
        details.classList.toggle('hidden');
    }
}

function showStrategy(strategyType) {
    const details = document.getElementById(`${strategyType}-details`);
    if (details) {
        details.classList.toggle('hidden');
    }
}

function showTestDetails(testType) {
    const details = document.getElementById(`${testType}-details`);
    if (details) {
        details.classList.toggle('hidden');
    }
}

function expandArea(areaType) {
    const details = document.getElementById(`${areaType}-details`);
    if (details) {
        details.classList.toggle('hidden');
    }
}

function showComboDetails(comboType) {
    const details = document.getElementById(`${comboType}-details`);
    if (details) {
        details.classList.toggle('hidden');
    }
}

function expandInnovation(innovationType) {
    const details = document.getElementById(`${innovationType}-details`);
    if (details) {
        details.classList.toggle('hidden');
    }
}

// Reset all interactive elements
function resetInteractiveElements() {
    // Reset flipped cards
    document.querySelectorAll('.interactive-card').forEach(card => {
        card.classList.remove('flipped');
    });
    
    // Reset highlighted elements
    document.querySelectorAll('.highlighted').forEach(element => {
        element.classList.remove('highlighted');
    });
    
    // Reset expanded sequences
    document.querySelectorAll('.sequence-details').forEach(details => {
        details.classList.add('hidden');
    });
    
    // Reset revealed answers
    document.querySelectorAll('.answer').forEach(answer => {
        answer.classList.add('hidden');
    });
    
    // Reset pharmacy-specific hidden elements
    document.querySelectorAll('.example-details, .drug-details, .hdac-details, .test-details, .area-details, .strategy-details, .combo-details, .innovation-details').forEach(element => {
        element.classList.add('hidden');
    });
    
    // Reset any transformed elements
    document.querySelectorAll('[style]').forEach(element => {
        element.removeAttribute('style');
    });
}

// Keyboard navigation
document.addEventListener('keydown', function(event) {
    if (!presentationStarted) return;
    
    switch(event.key) {
        case 'ArrowLeft':
        case 'ArrowUp':
            event.preventDefault();
            previousSlide();
            break;
        case 'ArrowRight':
        case 'ArrowDown':
        case ' ': // Space bar
            event.preventDefault();
            nextSlide();
            break;
        case 'Home':
            event.preventDefault();
            goToSlide(1);
            break;
        case 'End':
            event.preventDefault();
            goToSlide(totalSlides);
            break;
        case 'Escape':
            event.preventDefault();
            restartPresentation();
            break;
    }
});

// Touch/swipe support for mobile
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', function(event) {
    touchStartX = event.changedTouches[0].screenX;
});

document.addEventListener('touchend', function(event) {
    if (!presentationStarted) return;
    
    touchEndX = event.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const swipeDistance = touchEndX - touchStartX;
    
    if (Math.abs(swipeDistance) > swipeThreshold) {
        if (swipeDistance > 0) {
            // Swipe right - go to previous slide
            previousSlide();
        } else {
            // Swipe left - go to next slide
            nextSlide();
        }
    }
}

// Auto-save presentation progress (using variables instead of localStorage)
let presentationProgress = {
    currentSlide: 1,
    completedSlides: [],
    interactionData: {}
};

function saveProgress() {
    presentationProgress.currentSlide = currentSlide;
    
    // Mark slide as completed if user stayed for more than 10 seconds
    if (!presentationProgress.completedSlides.includes(currentSlide)) {
        presentationProgress.completedSlides.push(currentSlide);
    }
}

// Track slide viewing time
let slideStartTime = Date.now();

// Update slide start time when slide changes
function trackSlideTime() {
    const currentTime = Date.now();
    const timeSpent = currentTime - slideStartTime;
    
    // Save progress if user spent more than 10 seconds on slide
    if (timeSpent > 10000) {
        saveProgress();
    }
    
    slideStartTime = currentTime;
}

// Call trackSlideTime when slide changes
const originalGoToSlide = goToSlide;
goToSlide = function(slideNumber) {
    trackSlideTime();
    originalGoToSlide(slideNumber);
};

// Progress indicator
function updateProgressIndicator() {
    const progress = (currentSlide / totalSlides) * 100;
    const progressBar = document.querySelector('.progress-bar');
    
    if (progressBar) {
        progressBar.style.width = `${progress}%`;
    }
}

// Add smooth scrolling to navigation
function smoothScrollToSlide(slideNumber) {
    const targetSlide = document.getElementById(`slide-${slideNumber}`);
    if (targetSlide && targetSlide.scrollIntoView) {
        targetSlide.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Enhanced accessibility features
function announceSlideChange() {
    const slideTitle = document.querySelector(`#slide-${currentSlide} .slide-header h1`);
    if (slideTitle && 'speechSynthesis' in window) {
        const announcement = `Slayt ${currentSlide}: ${slideTitle.textContent}`;
        const utterance = new SpeechSynthesisUtterance(announcement);
        utterance.lang = 'tr-TR';
        utterance.volume = 0.3;
        speechSynthesis.speak(utterance);
    }
}

// Focus management for keyboard navigation
function manageFocus() {
    const currentSlideElement = document.querySelector('.slide.active');
    if (currentSlideElement) {
        const firstFocusable = currentSlideElement.querySelector(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (firstFocusable) {
            firstFocusable.focus();
        }
    }
}

// Initialize enhanced features
function initializeEnhancedFeatures() {
    // Add ARIA labels for better accessibility
    const slides = document.querySelectorAll('.slide');
    slides.forEach((slide, index) => {
        slide.setAttribute('role', 'region');
        slide.setAttribute('aria-label', `Slayt ${index + 1}`);
    });
    
    // Add keyboard shortcut help
    const helpText = document.createElement('div');
    helpText.innerHTML = `
        <div style="position: fixed; bottom: 60px; left: 20px; background: var(--color-surface); 
                    padding: 10px; border-radius: 8px; border: 1px solid var(--color-border); 
                    font-size: 12px; color: var(--color-text-secondary); opacity: 0.8;">
            <strong>Kısayollar:</strong> ← → Ok tuşları, Space, Home, End, Esc
        </div>
    `;
    document.body.appendChild(helpText);
    
    // Hide help after 5 seconds
    setTimeout(() => {
        helpText.style.display = 'none';
    }, 5000);
}

// Call enhanced features when presentation starts
const originalStartPresentation = startPresentation;
startPresentation = function() {
    originalStartPresentation();
    initializeEnhancedFeatures();
};