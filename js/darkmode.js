// Dark Mode Controller
class DarkModeManager {
    constructor() {
        this.storageKey = 'theme-preference';
        this.init();
    }

    init() {
        this.applyTheme();
        this.setupToggle();
    }

    setupToggle() {
        const toggle = document.getElementById('darkModeToggle');
        if (toggle) {
            toggle.addEventListener('click', () => this.toggleTheme());
        }
    }

    toggleTheme() {
        const html = document.documentElement;
        const isDark = html.classList.contains('dark-mode');
        
        if (isDark) {
            html.classList.remove('dark-mode');
            localStorage.setItem(this.storageKey, 'light');
            document.getElementById('darkModeToggle').textContent = '🌙';
        } else {
            html.classList.add('dark-mode');
            localStorage.setItem(this.storageKey, 'dark');
            document.getElementById('darkModeToggle').textContent = '☀️';
        }
    }

    applyTheme() {
        const preference = localStorage.getItem(this.storageKey) || 'light';
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const theme = preference === 'dark' || (preference === 'auto' && prefersDark) ? 'dark' : 'light';

        if (theme === 'dark') {
            document.documentElement.classList.add('dark-mode');
            document.getElementById('darkModeToggle').textContent = '☀️';
        } else {
            document.documentElement.classList.remove('dark-mode');
            document.getElementById('darkModeToggle').textContent = '🌙';
        }
    }
}

// Initialize dark mode
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new DarkModeManager();
    });
} else {
    new DarkModeManager();
}