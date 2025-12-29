// Referencias comunes
const themeToggleBtn = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;

// 1. Lógica del Modo Oscuro (Funciona en todas las páginas)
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

// 2. Lógica solo para la página de LOGIN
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

// 3. Lógica solo para la página de NUEVO REPORTE
const reportForm = document.getElementById('reportForm');
if (reportForm) {
    reportForm.addEventListener('submit', (event) => {
        // Prevenir el envío automático para validar primero
        event.preventDefault(); 
        event.stopPropagation();

        if (reportForm.checkValidity()) {
            // Si todo está correcto, mostramos alerta y redirigimos
            alert("✅ ¡Reporte guardado exitosamente!\n\nSerás redirigido a tus reportes.");
            window.location.href = 'dashboard.html';
        } else {
            // Si falta algo, Bootstrap muestra los errores rojos
            reportForm.classList.add('was-validated');
            
            // Lógica de accesibilidad: Poner foco en el primer error
            const firstInvalid = reportForm.querySelector(':invalid');
            if (firstInvalid) {
                firstInvalid.focus();
            }
        }
    });
}