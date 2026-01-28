



(function() {
    'use strict';
    
    const THEME_KEY = 'portfolio-theme';
    const THEME_ATTRIBUTE = 'data-theme';
    
    
    initTheme();
    
    function initTheme() {
        const themeToggle = document.getElementById('themeToggle');
        
        if (!themeToggle) {
            console.warn('Theme toggle button not found');
            return;
        }
        
        
        const savedTheme = getSavedTheme();
        const theme = savedTheme || getSystemTheme();
        
        
        applyTheme(theme);
        
        
        themeToggle.addEventListener('click', toggleTheme);
        
        
        watchSystemTheme();
    }
    
    function toggleTheme() {
        const currentTheme = document.documentElement.getAttribute(THEME_ATTRIBUTE);
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        applyTheme(newTheme);
        saveTheme(newTheme);
        
        
        document.body.style.transition = 'background-color 0.3s ease, color 0.3s ease';
        setTimeout(() => {
            document.body.style.transition = '';
        }, 300);
    }
    
    function applyTheme(theme) {
        document.documentElement.setAttribute(THEME_ATTRIBUTE, theme);
        updateThemeIcon(theme);
    }
    
    function updateThemeIcon(theme) {
        const themeIcon = document.querySelector('.theme-icon');
        if (themeIcon) {
            
            themeIcon.style.transform = 'scale(0)';
            setTimeout(() => {
                themeIcon.style.transform = 'scale(1)';
            }, 150);
        }
    }
    
    function saveTheme(theme) {
        try {
            localStorage.setItem(THEME_KEY, theme);
        } catch (e) {
            console.warn('Unable to save theme preference:', e);
        }
    }
    
    function getSavedTheme() {
        try {
            return localStorage.getItem(THEME_KEY);
        } catch (e) {
            console.warn('Unable to retrieve theme preference:', e);
            return null;
        }
    }
    
    function getSystemTheme() {
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            return 'dark';
        }
        return 'light';
    }
    
    function watchSystemTheme() {
        if (!window.matchMedia) return;
        
        const darkModeQuery = window.matchMedia('(prefers-color-scheme: dark)');
        
        
        darkModeQuery.addEventListener('change', (e) => {
            const savedTheme = getSavedTheme();
            if (!savedTheme) {
                const newTheme = e.matches ? 'dark' : 'light';
                applyTheme(newTheme);
            }
        });
    }
    
    
    document.documentElement.style.setProperty('color-scheme', getSavedTheme() || getSystemTheme());
    
})();


window.portfolioTheme = {
    get current() {
        return document.documentElement.getAttribute('data-theme');
    },
    set(theme) {
        if (theme === 'dark' || theme === 'light') {
            document.documentElement.setAttribute('data-theme', theme);
            try {
                localStorage.setItem('portfolio-theme', theme);
            } catch (e) {
                console.warn('Unable to save theme:', e);
            }
        }
    },
    toggle() {
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.click();
        }
    }
};