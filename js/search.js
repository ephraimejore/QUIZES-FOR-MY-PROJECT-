// Search Functionality
class SearchManager {
    constructor() {
        this.searchInput = document.getElementById('searchInput');
        this.results = [];
        this.init();
    }

    init() {
        if (this.searchInput) {
            this.searchInput.addEventListener('input', (e) => this.handleSearch(e));
        }
    }

    handleSearch(event) {
        const query = event.target.value.toLowerCase().trim();
        if (query.length < 2) {
            this.clearResults();
            return;
        }

        this.performSearch(query);
    }

    performSearch(query) {
        // Search implementation for index page
        const sections = document.querySelectorAll('section');
        let found = false;

        sections.forEach(section => {
            const text = section.textContent.toLowerCase();
            if (text.includes(query)) {
                section.style.display = 'block';
                found = true;
                this.highlightText(section, query);
            } else {
                section.style.display = 'none';
            }
        });

        if (!found) {
            console.log('No results found for:', query);
        }
    }

    highlightText(element, query) {
        const regex = new RegExp(`(${query})`, 'gi');
        const walker = document.createTreeWalker(
            element,
            NodeFilter.SHOW_TEXT,
            null,
            false
        );

        const nodesToReplace = [];
        let node;
        while (node = walker.nextNode()) {
            if (node.textContent.toLowerCase().includes(query)) {
                nodesToReplace.push(node);
            }
        }

        nodesToReplace.forEach(node => {
            const span = document.createElement('span');
            span.innerHTML = node.textContent.replace(regex, '<mark>$1</mark>');
            node.parentNode.replaceChild(span, node);
        });
    }

    clearResults() {
        document.querySelectorAll('section').forEach(section => {
            section.style.display = 'block';
        });
    }
}

// Initialize search
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new SearchManager();
    });
} else {
    new SearchManager();
}