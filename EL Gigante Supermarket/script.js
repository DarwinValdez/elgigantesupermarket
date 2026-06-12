// ==========================================================================
// JAVASCRIPT PERSONALIZADO - CONTROL DE MENÚS Y PESTAÑAS (100% SEGURO)
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. CONTROL DEL MENÚ HAMBURGUESA EN MÓVILES
    const menuToggle = document.getElementById('menu-toggle');
    const navLinksMenu = document.getElementById('nav-links-menu');
    const mobileLinks = document.querySelectorAll('.nav-item');

    if (menuToggle && navLinksMenu) {
        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            navLinksMenu.classList.toggle('mobile-open');
        });

        // Cerrar menú automáticamente al presionar cualquier enlace
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                navLinksMenu.classList.remove('mobile-open');
            });
        });

        // Cerrar menú si se hace clic fuera del área de navegación
        document.addEventListener('click', (e) => {
            if (!navLinksMenu.contains(e.target) && !menuToggle.contains(e.target)) {
                navLinksMenu.classList.remove('mobile-open');
            }
        });
    }
});

// 2. SISTEMA INTERACTIVO DE PESTAÑAS PARA LA CARNICERÍA
function switchTab(category) {
    // Buscar todos los bloques de contenido y ocultarlos
    const contents = document.querySelectorAll('.tab-content');
    contents.forEach(content => {
        content.classList.remove('block-content');
        content.classList.add('hidden-content');
    });

    // Buscar todos los botones de las pestañas y desactivarlos
    const buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(btn => {
        btn.classList.remove('active');
    });

    // Activar el bloque de contenido correspondiente
    const targetContent = document.getElementById('tab-' + category);
    if (targetContent) {
        targetContent.classList.remove('hidden-content');
        targetContent.classList.add('block-content');
    }

    // Activar el botón correspondiente con su estilo rojo activo
    const targetButton = document.getElementById('btn-' + category);
    if (targetButton) {
        targetButton.classList.add('active');
    }
}