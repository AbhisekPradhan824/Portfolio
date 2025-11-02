// ============================================
// COLORFUL THEME SWITCHER
// ============================================

const THEMES = [
    {
        id: 'purple',
        name: 'Purple Gradient',
        icon: '🟣',
        colors: ['#667eea', '#764ba2']
    },
    {
        id: 'ocean',
        name: 'Ocean Blue',
        icon: '🌊',
        colors: ['#0084ff', '#00d4ff']
    },
    {
        id: 'sunset',
        name: 'Sunset',
        icon: '🌅',
        colors: ['#ff6b6b', '#ffa502']
    },
    {
        id: 'forest',
        name: 'Forest Green',
        icon: '🌲',
        colors: ['#2ecc71', '#27ae60']
    },
    {
        id: 'cyberpunk',
        name: 'Cyberpunk',
        icon: '⚡',
        colors: ['#ff006e', '#8338ec']
    },
    {
        id: 'coral',
        name: 'Coral Dream',
        icon: '🪸',
        colors: ['#ff7675', '#ff5c93']
    },
    {
        id: 'mint',
        name: 'Mint Fresh',
        icon: '🌿',
        colors: ['#00d4aa', '#13c2c2']
    },
    {
        id: 'royal',
        name: 'Royal Purple',
        icon: '👑',
        colors: ['#722ed1', '#9254de']
    }
];

class ThemeSwitcher {
    constructor() {
        this.currentTheme = localStorage.getItem('theme') || 'purple';
        this.isDarkMode = localStorage.getItem('darkMode') === 'true';
        this.init();
    }

    init() {
        this.applyTheme(this.currentTheme);
        this.createThemeSwitcher();
        this.setupEventListeners();
    }

    createThemeSwitcher() {
        // Create theme switcher button
        const themeButton = document.createElement('button');
        themeButton.id = 'themeMenuToggle';
        themeButton.className = 'btn btn-outline-light ms-3 theme-menu-toggle';
        themeButton.innerHTML = '<i class="fas fa-palette"></i>';
        themeButton.title = 'Change Theme';
        themeButton.style.cssText = `
            padding: 0.5rem 0.75rem;
            border-radius: 50%;
            width: 45px;
            height: 45px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.2rem;
            transition: all 0.3s ease;
        `;

        // Insert before theme toggle
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.parentNode.insertBefore(themeButton, themeToggle);
        }

        // Create theme menu
        const themeMenu = document.createElement('div');
        themeMenu.id = 'themeMenu';
        themeMenu.className = 'theme-menu';
        themeMenu.style.cssText = `
            position: fixed;
            top: 70px;
            right: 20px;
            background: var(--bg-primary);
            border: 2px solid var(--primary-color);
            border-radius: 15px;
            padding: 20px;
            display: none;
            z-index: 9999;
            box-shadow: var(--shadow-lg);
            min-width: 300px;
            backdrop-filter: blur(10px);
        `;

        let themeHTML = '<h5 style="margin-bottom: 15px; color: var(--text-primary);">Choose Theme</h5>';
        themeHTML += '<div class="theme-grid" style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">';

        THEMES.forEach(theme => {
            themeHTML += `
                <button class="theme-option" data-theme="${theme.id}" 
                    style="
                        padding: 12px 15px;
                        border: 2px solid ${theme.colors[0]};
                        background: linear-gradient(135deg, ${theme.colors[0]} 0%, ${theme.colors[1]} 100%);
                        color: white;
                        border-radius: 10px;
                        cursor: pointer;
                        font-weight: 600;
                        transition: all 0.3s ease;
                        text-align: center;
                        ${this.currentTheme === theme.id ? 'box-shadow: 0 0 15px rgba(0,0,0,0.3); transform: scale(1.05);' : ''}
                    ">
                    ${theme.icon} ${theme.name}
                </button>
            `;
        });

        themeHTML += '</div>';
        themeMenu.innerHTML = themeHTML;
        document.body.appendChild(themeMenu);

        // Add event listeners to theme options
        document.querySelectorAll('.theme-option').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.setTheme(e.target.closest('.theme-option').dataset.theme);
            });
        });
    }

    setupEventListeners() {
        const themeButton = document.getElementById('themeMenuToggle');
        const themeMenu = document.getElementById('themeMenu');

        if (themeButton) {
            themeButton.addEventListener('click', () => {
                themeMenu.style.display = themeMenu.style.display === 'none' ? 'block' : 'none';
            });
        }

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (themeMenu && !e.target.closest('#themeMenuToggle') && !e.target.closest('#themeMenu')) {
                themeMenu.style.display = 'none';
            }
        });
    }

    setTheme(themeName) {
        this.currentTheme = themeName;
        localStorage.setItem('theme', themeName);
        this.applyTheme(themeName);
        this.updateThemeSwitcherUI();
    }

    applyTheme(themeName) {
        const root = document.documentElement;
        
        // Remove all theme classes
        THEMES.forEach(theme => {
            root.classList.remove(`theme-${theme.id}`);
        });

        // Add new theme class
        root.classList.add(`theme-${themeName}`);

        // Apply CSS variables from theme
        const theme = THEMES.find(t => t.id === themeName);
        if (theme) {
            document.documentElement.style.setProperty('--primary-color', theme.colors[0]);
            document.documentElement.style.setProperty('--secondary-color', theme.colors[1]);
        }
    }

    updateThemeSwitcherUI() {
        document.querySelectorAll('.theme-option').forEach(btn => {
            if (btn.dataset.theme === this.currentTheme) {
                btn.style.boxShadow = '0 0 15px rgba(0,0,0,0.3)';
                btn.style.transform = 'scale(1.05)';
            } else {
                btn.style.boxShadow = 'none';
                btn.style.transform = 'scale(1)';
            }
        });
    }

    // Get current theme colors
    getCurrentTheme() {
        return THEMES.find(t => t.id === this.currentTheme);
    }

    // Get all themes
    getAllThemes() {
        return THEMES;
    }
}

// Initialize theme switcher
document.addEventListener('DOMContentLoaded', () => {
    window.themeSwitcher = new ThemeSwitcher();
});