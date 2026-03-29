// theme.js - Gerenciamento de tema dark/light para Eliflix
class ThemeManager {
    constructor() {
        this.themeToggle = document.getElementById('theme-toggle');
        this.init();
    }

    init() {
        // Carrega tema salvo ou usa dark como padrão
        const savedTheme = localStorage.getItem('theme') || 'dark';
        this.setTheme(savedTheme);

        // Configura evento do botão
        this.themeToggle.addEventListener('click', () => this.toggleTheme());

        // Atualiza aparência inicial do botão
        this.updateButton();
    }

    setTheme(theme) {
        // Remove classes existentes
        document.body.classList.remove('light-theme', 'dark-theme');

        // Aplica tema
        if (theme === 'light') {
            document.body.classList.add('light-theme');
        } else {
            document.body.classList.add('dark-theme');
        }

        // Salva preferência
        localStorage.setItem('theme', theme);
    }

    toggleTheme() {
        const currentTheme = document.body.classList.contains('light-theme') ? 'light' : 'dark';
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        this.setTheme(newTheme);
        this.updateButton();
    }

    updateButton() {
        const isLight = document.body.classList.contains('light-theme');
        this.themeToggle.textContent = isLight ? '☀️' : '🌙';
        this.themeToggle.setAttribute('aria-label',
            isLight ? 'Alternar para modo escuro' : 'Alternar para modo claro'
        );
    }
}

// Inicializa quando DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    new ThemeManager();
});