// Espera a que todo el contenido HTML esté cargado antes de ejecutar el código
document.addEventListener('DOMContentLoaded', function() {
    // ====== MANEJO DEL FORMULARIO DE CONTACTO ======
    
    // Obtiene el formulario de contacto del HTML
    const contactForm = document.getElementById('contactForm');
    
    // Si existe el formulario en la página actual...
    if (contactForm) {
        // Cuando se envía el formulario...
        contactForm.addEventListener('submit', function(e) {
            // Previene que la página se recargue (comportamiento por defecto)
            e.preventDefault();
            
            // Recolecta los datos del formulario
            const formData = {
                nombre: document.getElementById('nombre').value,
                email: document.getElementById('email').value,
                telefono: document.getElementById('telefono').value,
                mensaje: document.getElementById('mensaje').value
            };
            
            // Guarda los datos en el almacenamiento local del navegador
            // Primero obtiene los contactos existentes (o un array vacío si no hay)
            const contactos = JSON.parse(localStorage.getItem('contactos') || '[]');
            
            // Agrega el nuevo contacto con la fecha actual
            contactos.push({
                ...formData,
                fecha: new Date().toISOString()
            });
            
            // Guarda la lista actualizada en el almacenamiento local
            localStorage.setItem('contactos', JSON.stringify(contactos));
            
            // Muestra mensaje de éxito al usuario
            alert('¡Mensaje enviado con éxito! Nos pondremos en contacto contigo pronto.');
            
            // Limpia el formulario
            contactForm.reset();
        });
    }

    // ====== DESPLAZAMIENTO SUAVE PARA ENLACES INTERNOS ======
    
    // Obtiene todos los enlaces que apuntan a secciones internas (comienzan con #)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        // Para cada enlace, cuando se hace clic...
        anchor.addEventListener('click', function (e) {
            // Previene el comportamiento por defecto del enlace
            e.preventDefault();
            
            // Obtiene el elemento al que apunta el enlace
            const target = document.querySelector(this.getAttribute('href'));
            
            // Si existe el elemento destino...
            if (target) {
                // Realiza el desplazamiento suave
                target.scrollIntoView({
                    behavior: 'smooth', // Hace que el desplazamiento sea suave
                    block: 'start'      // Alinea el elemento al inicio de la ventana
                });
            }
        });
    });

    // ====== MENÚ MÓVIL ======
    
    // Crea el botón del menú móvil
    const mobileMenuButton = document.createElement('button');
    mobileMenuButton.className = 'mobile-menu-btn';
    mobileMenuButton.innerHTML = '<i class="fas fa-bars"></i>';
    
    // Agrega el botón al inicio del contenedor de navegación
    document.querySelector('.nav-container').prepend(mobileMenuButton);

    // Cuando se hace clic en el botón del menú móvil...
    mobileMenuButton.addEventListener('click', function() {
        // Obtiene el menú de navegación
        const navMenu = document.querySelector('.nav-menu');
        
        // Alterna la visibilidad del menú
        // Si está visible, lo oculta; si está oculto, lo muestra
        navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
    });

    // ====== EFECTOS DE SCROLL ======
    
    // Función para manejar efectos al hacer scroll
    function handleScroll() {
        // Obtiene la posición actual del scroll
        const scrollPosition = window.scrollY;
        
        // Si el scroll es mayor a 100px, agrega sombra a la barra de navegación
        const navbar = document.querySelector('.navbar');
        if (navbar) {
            if (scrollPosition > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }
    }

    // Agrega el evento de scroll a la ventana
    window.addEventListener('scroll', handleScroll);
});
