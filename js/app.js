const themeToggleBtn = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;

// Modo Oscuro
if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-bs-theme');
        
        if (currentTheme === 'dark') {
            htmlElement.setAttribute('data-bs-theme', 'light');
            themeToggleBtn.innerText = 'Modo Oscuro';
            themeToggleBtn.classList.replace('btn-light', 'btn-outline-dark');
        } else {
            htmlElement.setAttribute('data-bs-theme', 'dark');
            themeToggleBtn.innerText = 'Modo Claro';
            themeToggleBtn.classList.replace('btn-outline-dark', 'btn-light');
        }
    });
}

// Login
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', (event) => {
        if (!loginForm.checkValidity()) {
            event.preventDefault();
            event.stopPropagation();
        } else {
            event.preventDefault();
            // Redirección al Dashboard
            window.location.href = 'dashboard.html';
        }
        loginForm.classList.add('was-validated');
    });
}

// Nuevo resporte
const reportForm = document.getElementById('reportForm');
if (reportForm) {
    reportForm.addEventListener('submit', (event) => {        
        event.preventDefault(); 
        event.stopPropagation();

        if (reportForm.checkValidity()) {            
            alert("¡Reporte guardado exitosamente!\n\nSerás redirigido a tus reportes.");
            window.location.href = 'dashboard.html';
        } else {            
            reportForm.classList.add('was-validated');            
            const firstInvalid = reportForm.querySelector(':invalid');
            if (firstInvalid) {
                firstInvalid.focus();
            }
        }
    });
}