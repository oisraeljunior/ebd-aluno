/* ==========================================================================
   EBD ALUNO - LÓGICA DA PÁGINA DE LEITURA (ESTÁTICA)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // SELEÇÃO DE TEMA (CLARO / ESCURO)
    // ==========================================
    const btnThemeToggle = document.getElementById('btn-theme-toggle');
    const sunIcon = document.getElementById('sun-icon');
    const moonIcon = document.getElementById('moon-icon');

    function initTheme() {
        const savedTheme = localStorage.getItem('ebd-student-static-theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
        updateThemeIcons(savedTheme);
    }

    function toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('ebd-student-static-theme', newTheme);
        updateThemeIcons(newTheme);
    }

    function updateThemeIcons(theme) {
        if (theme === 'dark') {
            sunIcon.classList.add('hidden');
            moonIcon.classList.remove('hidden');
        } else {
            sunIcon.classList.remove('hidden');
            moonIcon.classList.add('hidden');
        }
    }

    btnThemeToggle.addEventListener('click', toggleTheme);
    initTheme();

});
