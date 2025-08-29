// Wait for the page to load completely
document.addEventListener('DOMContentLoaded', function() {
    
    // Get all images on the page
    const images = document.querySelectorAll('section img');
    
    // Add click event to each image
    images.forEach(function(img) {
        img.addEventListener('click', function() {
            // Toggle between normal and large size
            if (img.style.transform === 'scale(1.2)') {
                img.style.transform = 'scale(1)';
                img.style.cursor = 'pointer';
            } else {
                img.style.transform = 'scale(1.2)';
                img.style.cursor = 'zoom-out';
            }
        });
        
        // Show pointer cursor on hover
        img.style.cursor = 'pointer';
        img.style.transition = 'transform 0.3s ease';
    });
    
    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
    });
    
    // Close menu when clicking on a link
    document.querySelectorAll('.nav-menu a').forEach(function(link) {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
        });
    });
    
    // Scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Observe all fade-in elements
    document.querySelectorAll('.fade-in').forEach(function(element) {
        observer.observe(element);
    });
    
    console.log('Travel Mantra website loaded successfully!');
});