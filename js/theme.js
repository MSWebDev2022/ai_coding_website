/* ========================================
   Theme Toggle - Dark Mode Functionality
   ======================================== */

class ThemeManager {
    constructor() {
        this.themeKey = 'portfolio-theme';
        this.darkThemeClass = 'dark-theme';
        this.themeToggle = document.getElementById('themeToggle');
        this.init();
    }

    /**
     * Initialize theme manager
     */
    init() {
        // Add preload class to prevent transition flashing
        document.body.classList.add('preload');

        // Load saved theme preference or use system preference
        this.loadTheme();

        // Set up event listeners
        this.themeToggle.addEventListener('click', () => this.toggleTheme());

        // Listen for system theme changes
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
            if (!this.getStoredTheme()) {
                this.setTheme(e.matches ? 'dark' : 'light');
            }
        });

        // Remove preload class after initialization
        setTimeout(() => {
            document.body.classList.remove('preload');
        }, 10);
    }

    /**
     * Load theme from localStorage or system preference
     */
    loadTheme() {
        const storedTheme = this.getStoredTheme();

        if (storedTheme) {
            this.setTheme(storedTheme);
        } else {
            // Use system preference
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            this.setTheme(prefersDark ? 'dark' : 'light');
        }
    }

    /**
     * Get stored theme preference
     * @returns {string|null} 'dark' or 'light' or null
     */
    getStoredTheme() {
        return localStorage.getItem(this.themeKey);
    }

    /**
     * Set theme and update UI
     * @param {string} theme - 'dark' or 'light'
     */
    setTheme(theme) {
        const isDark = theme === 'dark';

        if (isDark) {
            document.body.classList.add(this.darkThemeClass);
            this.themeToggle.textContent = '☀️';
            localStorage.setItem(this.themeKey, 'dark');
        } else {
            document.body.classList.remove(this.darkThemeClass);
            this.themeToggle.textContent = '🌙';
            localStorage.setItem(this.themeKey, 'light');
        }

        // Update meta theme color
        this.updateMetaThemeColor(isDark);
    }

    /**
     * Toggle between dark and light theme
     */
    toggleTheme() {
        const isDark = document.body.classList.contains(this.darkThemeClass);
        this.setTheme(isDark ? 'light' : 'dark');
    }

    /**
     * Update meta theme-color for mobile browsers
     * @param {boolean} isDark
     */
    updateMetaThemeColor(isDark) {
        let metaThemeColor = document.querySelector('meta[name="theme-color"]');
        if (!metaThemeColor) {
            metaThemeColor = document.createElement('meta');
            metaThemeColor.name = 'theme-color';
            document.head.appendChild(metaThemeColor);
        }
        metaThemeColor.content = isDark ? '#1a1a1a' : '#ffffff';
    }
}

// Initialize theme manager when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new ThemeManager();
    });
} else {
    new ThemeManager();
}
