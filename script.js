// script.js

document.addEventListener('DOMContentLoaded', () => {
    // Select all elements with the 'fade-in' class
    const fadeElements = document.querySelectorAll('.fade-in');

    // Create an Intersection Observer to handle the scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Triggers when 15% of the element is visible
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add the 'visible' class to trigger the CSS transition
                entry.target.classList.add('visible');
                // Unobserve the element once it has faded in
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Attach the observer to each fade element
    fadeElements.forEach(element => {
        scrollObserver.observe(element);
    });
});
