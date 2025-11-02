// Theme Toggle with Dark Mode

document.addEventListener('DOMContentLoaded', function() {
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;

    // Get saved settings
    const currentTheme = localStorage.getItem('theme') || 'purple';
    const isDarkMode = localStorage.getItem('darkMode') === 'true';

    // Apply saved theme
    if (isDarkMode) {
        body.classList.add('dark-mode');
        updateDarkModeIcon(true);
    } else {
        body.classList.remove('dark-mode');
        updateDarkModeIcon(false);
    }

    // Apply saved color theme
    const root = document.documentElement;
    root.classList.remove('theme-purple', 'theme-ocean', 'theme-sunset', 'theme-forest', 
                          'theme-cyberpunk', 'theme-coral', 'theme-mint', 'theme-royal');
    root.classList.add(`theme-${currentTheme}`);

    // Toggle dark mode
    themeToggle.addEventListener('click', function() {
        body.classList.toggle('dark-mode');
        
        if (body.classList.contains('dark-mode')) {
            localStorage.setItem('darkMode', 'true');
            updateDarkModeIcon(true);
        } else {
            localStorage.setItem('darkMode', 'false');
            updateDarkModeIcon(false);
        }
    });

    function updateDarkModeIcon(isDark) {
        const icon = themeToggle.querySelector('i');
        if (isDark) {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
    }
});