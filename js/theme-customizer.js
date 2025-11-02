// ============================================
// ADVANCED THEME CUSTOMIZER
// ============================================

class ThemeCustomizer {
    constructor() {
        this.customThemes = JSON.parse(localStorage.getItem('customThemes')) || {};
        this.createCustomizerPanel();
    }

    createCustomizerPanel() {
        // Create customizer button
        const customizerBtn = document.createElement('button');
        customizerBtn.id = 'customizerBtn';
        customizerBtn.className = 'btn btn-outline-light ms-2';
        customizerBtn.innerHTML = '<i class="fas fa-sliders-h"></i>';
        customizerBtn.title = 'Customize Theme';
        customizerBtn.style.cssText = `
            padding: 0.5rem 0.75rem;
            border-radius: 50%;
            width: 45px;
            height: 45px;
            display: flex;
            align-items: center;
            justify-content: center;
        `;

        // Insert customizer button
        const navControls = document.querySelector('.navbar-controls');
        if (navControls) {
            navControls.appendChild(customizerBtn);
        }

        // Create customizer modal
        const modal = document.createElement('div');
        modal.id = 'customizerModal';
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.7);
            display: none;
            z-index: 10000;
            align-items: center;
            justify-content: center;
        `;

        modal.innerHTML = `
            <div style="
                background: var(--bg-primary);
                border-radius: 20px;
                padding: 40px;
                max-width: 500px;
                width: 90%;
                box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
                color: var(--text-primary);
                max-height: 80vh;
                overflow-y: auto;
            ">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 30px;">
                    <h2 style="margin: 0; font-weight: 700;">🎨 Theme Customizer</h2>
                    <button onclick="document.getElementById('customizerModal').style.display = 'none'" 
                        style="background: none; border: none; font-size: 1.5rem; cursor: pointer; color: var(--text-primary);">
                        ✕
                    </button>
                </div>

                <div style="margin-bottom: 25px;">
                    <label style="display: block; margin-bottom: 10px; font-weight: 600;">Primary Color</label>
                    <div style="display: flex; gap: 10px;">
                        <input type="color" id="primaryColor" style="width: 60px; height: 40px; border: none; border-radius: 8px; cursor: pointer;">
                        <input type="text" id="primaryColorValue" style="flex: 1; padding: 8px 12px; border: 1px solid var(--border-color); border-radius: 8px; color: var(--text-primary); background: var(--bg-secondary);">
                    </div>
                </div>

                <div style="margin-bottom: 25px;">
                    <label style="display: block; margin-bottom: 10px; font-weight: 600;">Secondary Color</label>
                    <div style="display: flex; gap: 10px;">
                        <input type="color" id="secondaryColor" style="width: 60px; height: 40px; border: none; border-radius: 8px; cursor: pointer;">
                        <input type="text" id="secondaryColorValue" style="flex: 1; padding: 8px 12px; border: 1px solid var(--border-color); border-radius: 8px; color: var(--text-primary); background: var(--bg-secondary);">
                    </div>
                </div>

                <div style="margin-bottom: 25px;">
                    <label style="display: block; margin-bottom: 10px; font-weight: 600;">Preview</label>
                    <div style="
                        width: 100%;
                        height: 100px;
                        background: linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%);
                        border-radius: 12px;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        color: white;
                        font-weight: 600;
                        font-size: 1.1rem;
                    ">
                        Custom Theme Preview
                    </div>
                </div>

                <div style="display: flex; gap: 10px;">
                    <button onclick="themeCustomizer.applyCustomTheme()" style="
                        flex: 1;
                        padding: 12px;
                        background: var(--gradient-1);
                        color: white;
                        border: none;
                        border-radius: 8px;
                        font-weight: 600;
                        cursor: pointer;
                        transition: all 0.3s ease;
                    " onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'">
                        Apply Custom Theme
                    </button>
                    <button onclick="themeCustomizer.resetCustomTheme()" style="
                        flex: 1;
                        padding: 12px;
                        background: var(--bg-tertiary);
                        color: var(--text-primary);
                        border: 1px solid var(--border-color);
                        border-radius: 8px;
                        font-weight: 600;
                        cursor: pointer;
                    ">
                        Reset
                    </button>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        // Event listeners
        customizerBtn.addEventListener('click', () => {
            modal.style.display = 'flex';
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });

        // Color input listeners
        const primaryInput = document.getElementById('primaryColor');
        const primaryValue = document.getElementById('primaryColorValue');
        const secondaryInput = document.getElementById('secondaryColor');
        const secondaryValue = document.getElementById('secondaryColorValue');

        primaryInput.addEventListener('change', (e) => {
            primaryValue.value = e.target.value;
        });

        primaryValue.addEventListener('change', (e) => {
            primaryInput.value = e.target.value;
        });

        secondaryInput.addEventListener('change', (e) => {
            secondaryValue.value = e.target.value;
        });

        secondaryValue.addEventListener('change', (e) => {
            secondaryInput.value = e.target.value;
        });
    }

    applyCustomTheme() {
        const primary = document.getElementById('primaryColorValue').value;
        const secondary = document.getElementById('secondaryColorValue').value;

        if (!this.isValidColor(primary) || !this.isValidColor(secondary)) {
            alert('Please enter valid colors');
            return;
        }

        document.documentElement.style.setProperty('--primary-color', primary);
        document.documentElement.style.setProperty('--secondary-color', secondary);

        localStorage.setItem('customPrimary', primary);
        localStorage.setItem('customSecondary', secondary);
        localStorage.setItem('theme', 'custom');

        alert('Custom theme applied!');
    }

    resetCustomTheme() {
        localStorage.removeItem('customPrimary');
        localStorage.removeItem('customSecondary');
        localStorage.setItem('theme', 'purple');
        location.reload();
    }

    isValidColor(color) {
        const s = new Option().style;
        s.color = color;
        return s.color !== '';
    }
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    window.themeCustomizer = new ThemeCustomizer();

    // Load custom theme if exists
    const customPrimary = localStorage.getItem('customPrimary');
    const customSecondary = localStorage.getItem('customSecondary');

    if (customPrimary && customSecondary) {
        document.documentElement.style.setProperty('--primary-color', customPrimary);
        document.documentElement.style.setProperty('--secondary-color', customSecondary);
    }
});