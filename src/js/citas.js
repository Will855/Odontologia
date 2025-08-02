// Espera a que todo el contenido HTML esté cargado antes de ejecutar el código
document.addEventListener('DOMContentLoaded', function() {
    // ====== INICIALIZACIÓN DEL CALENDARIO ======
    
    // Configura el selector de fecha usando Flatpickr
    const fechaPicker = flatpickr("#fecha", {
        dateFormat: "Y-m-d",        // Formato de fecha: YYYY-MM-DD
        minDate: "today",           // No permite seleccionar fechas pasadas
        disable: [
            function(date) {
                // Deshabilita los domingos (0 = domingo, 6 = sábado)
                return date.getDay() === 0;
            }
        ],
        locale: {
            firstDayOfWeek: 1       // La semana comienza el lunes
        }
    });

    // ====== MANEJO DE PASOS DEL FORMULARIO ======
    
    // Variables para controlar el estado actual del formulario
    let currentStep = 1;                                           // Paso actual
    const form = document.getElementById('appointmentForm');       // Formulario completo
    const steps = document.querySelectorAll('.step');             // Indicadores de paso
    const contents = document.querySelectorAll('.step-content');  // Contenido de cada paso
    const prevBtn = document.querySelector('.prev-step');         // Botón "Anterior"
    const nextBtn = document.querySelector('.next-step');         // Botón "Siguiente"
    const submitBtn = document.querySelector('.submit-appointment'); // Botón "Confirmar"

    // ====== SELECCIÓN DE HORARIOS ======
    
    // Maneja la selección de horarios disponibles
    const timeSlots = document.querySelectorAll('.time-slot');
    let selectedTime = null;

    timeSlots.forEach(slot => {
        slot.addEventListener('click', function() {
            // Quita la selección de todos los horarios
            timeSlots.forEach(s => s.classList.remove('selected'));
            // Marca este horario como seleccionado
            this.classList.add('selected');
            // Guarda el horario seleccionado
            selectedTime = this.dataset.time;
        });
    });

    // ====== SELECCIÓN DE BANCO ======
    
    // Maneja la selección del banco para el pago
    const bankOptions = document.querySelectorAll('.bank-option');
    let selectedBank = null;

    bankOptions.forEach(bank => {
        bank.addEventListener('click', function() {
            // Quita la selección de todos los bancos
            bankOptions.forEach(b => b.classList.remove('selected'));
            // Marca este banco como seleccionado
            this.classList.add('selected');
            // Guarda el banco seleccionado
            selectedBank = this.dataset.bank;
        });
    });

    // ====== GENERACIÓN DE CÓDIGO DE CITA ======
    
    // Genera un código único para la cita
    function generarCodigoCita() {
        const prefix = "SP-";  // Prefijo para identificar la clínica
        const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";  // Caracteres permitidos
        let codigo = prefix;
        
        // Genera 6 caracteres aleatorios
        for (let i = 0; i < 6; i++) {
            codigo += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        
        return codigo;
    }

    // ====== VALIDACIÓN DE PASOS ======
    
    // Valida los campos requeridos en cada paso
    function validateStep(step) {
        switch(step) {
            case 1:  // Validación de fecha y hora
                const fecha = document.getElementById('fecha').value;
                return fecha && selectedTime;
                
            case 2:  // Validación de datos personales
                const nombreCompleto = document.getElementById('nombreCompleto').value;
                const cedula = document.getElementById('cedula').value;
                const telefonoContacto = document.getElementById('telefonoContacto').value;
                const emailContacto = document.getElementById('emailContacto').value;
                const motivoConsulta = document.getElementById('motivoConsulta').value;
                return nombreCompleto && cedula && telefonoContacto && emailContacto && motivoConsulta;
                
            case 3:  // Validación de datos de pago
                const telefonoPago = document.getElementById('telefonoPago').value;
                const referenciaPago = document.getElementById('referenciaPago').value;
                return selectedBank && telefonoPago && referenciaPago;
                
            default:
                return false;
        }
    }

    // ====== NAVEGACIÓN ENTRE PASOS ======
    
    // Actualiza la visibilidad de los botones de navegación
    function updateNavigationButtons() {
        prevBtn.style.display = currentStep === 1 ? 'none' : 'block';
        nextBtn.style.display = currentStep === 3 ? 'none' : 'block';
        submitBtn.style.display = currentStep === 3 ? 'block' : 'none';
    }

    // Navega a un paso específico
    function navigateToStep(step) {
        if (step < 1 || step > 3) return;  // Validación de límites

        // Actualiza las clases de los indicadores y contenido
        steps.forEach(s => s.classList.remove('active'));
        contents.forEach(c => c.classList.remove('active'));

        steps[step - 1].classList.add('active');
        contents[step - 1].classList.add('active');

        currentStep = step;
        updateNavigationButtons();
    }

    // ====== EVENTOS DE NAVEGACIÓN ======
    
    // Botón "Anterior"
    prevBtn.addEventListener('click', () => {
        navigateToStep(currentStep - 1);
    });

    // Botón "Siguiente"
    nextBtn.addEventListener('click', () => {
        if (validateStep(currentStep)) {
            navigateToStep(currentStep + 1);
        } else {
            alert('Por favor, completa todos los campos requeridos.');
        }
    });

    // ====== MANEJO DEL ENVÍO DEL FORMULARIO ======
    
    // Cuando se envía el formulario
    form.addEventListener('submit', function(e) {
        e.preventDefault();  // Previene el envío tradicional del formulario

        // Valida el paso actual antes de procesar
        if (!validateStep(currentStep)) {
            alert('Por favor, completa todos los campos requeridos.');
            return;
        }

        // Genera código único para la cita
        const codigoCita = generarCodigoCita();
        
        // Estructura los datos de la cita
        const citaData = {
            codigo: codigoCita,
            fecha: document.getElementById('fecha').value,
            hora: selectedTime,
            paciente: {
                nombre: document.getElementById('nombreCompleto').value,
                cedula: document.getElementById('cedula').value,
                telefono: document.getElementById('telefonoContacto').value,
                email: document.getElementById('emailContacto').value,
                motivo: document.getElementById('motivoConsulta').value
            },
            pago: {
                monto: 50,
                banco: selectedBank,
                telefono: document.getElementById('telefonoPago').value,
                referencia: document.getElementById('referenciaPago').value
            },
            estado: 'Pendiente',
            fechaCreacion: new Date().toISOString()
        };

        // Guarda la cita en el almacenamiento local
        const citas = JSON.parse(localStorage.getItem('citas_dentales') || '[]');
        citas.push(citaData);
        localStorage.setItem('citas_dentales', JSON.stringify(citas));

        // Muestra el mensaje de confirmación
        document.getElementById('codigoCita').textContent = codigoCita;
        form.style.display = 'none';
        document.querySelector('.confirmation-message').classList.add('active');
    });

    // ====== FUNCIONALIDAD DE COPIAR CÓDIGO ======
    
    // Función para copiar el código de cita al portapapeles
    window.copyCodigo = function() {
        const codigo = document.getElementById('codigoCita').textContent;
        
        navigator.clipboard.writeText(codigo).then(() => {
            // Obtiene el botón de copiar
            const copyBtn = document.querySelector('.copy-btn');
            const originalIcon = copyBtn.innerHTML;
            
            // Cambia el icono para mostrar éxito
            copyBtn.innerHTML = '<i class="fas fa-check"></i>';
            copyBtn.style.color = '#4CAF50';
            
            // Restaura el icono original después de 2 segundos
            setTimeout(() => {
                copyBtn.innerHTML = originalIcon;
                copyBtn.style.color = '';
            }, 2000);
        }).catch(err => {
            console.error('Error al copiar el código:', err);
            alert('No se pudo copiar el código. Por favor, inténtalo de nuevo.');
        });
    };

    // ====== MENÚ MÓVIL ======
    
    // Inicializa la funcionalidad del menú móvil
    const mobileMenuButton = document.createElement('button');
    mobileMenuButton.className = 'mobile-menu-btn';
    mobileMenuButton.innerHTML = '<i class="fas fa-bars"></i>';
    document.querySelector('.nav-container').prepend(mobileMenuButton);

    mobileMenuButton.addEventListener('click', function() {
        const navMenu = document.querySelector('.nav-menu');
        navMenu.classList.toggle('active');
    });
});
