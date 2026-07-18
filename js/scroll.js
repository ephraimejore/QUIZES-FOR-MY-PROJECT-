// Smooth Scroll Handler
class ScrollManager {
    constructor() {
        this.init();
    }

    init() {
        this.setupSmoothScroll();
        this.setupScrollToTop();
    }

    setupSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const id = anchor.getAttribute('href');
                const element = document.querySelector(id);
                if (element) {
                    element.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    setupScrollToTop() {
        // Add scroll to top button if needed
        window.addEventListener('scroll', () => {
            const scrollBtn = document.getElementById('scrollToTopBtn');
            if (scrollBtn) {
                scrollBtn.style.display = window.scrollY > 300 ? 'block' : 'none';
            }
        });
    }
}

// Initialize scroll manager
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new ScrollManager();
    });
} else {
    new ScrollManager();
}