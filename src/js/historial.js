document.addEventListener('DOMContentLoaded', function() {
    // Elements
    const tableBody = document.getElementById('appointmentsTableBody');
    const searchInput = document.getElementById('searchInput');
    const dateFilter = document.getElementById('dateFilter');
    const statusFilter = document.getElementById('statusFilter');
    const overlay = document.getElementById('overlay');
    const appointmentDetails = document.getElementById('appointmentDetails');
    const detailsContent = document.getElementById('detailsContent');
    const closeDetails = document.getElementById('closeDetails');

    // Status icons mapping
    const statusIcons = {
        'Pendiente': 'fa-clock',
        'Confirmada': 'fa-check-circle',
        'Cancelada': 'fa-times-circle'
    };

    // Load and display appointments
    function loadAppointments() {
        const citas = JSON.parse(localStorage.getItem('citas_dentales') || '[]');
        displayAppointments(citas);
    }

    // Filter appointments
    function filterAppointments() {
        const citas = JSON.parse(localStorage.getItem('citas_dentales') || '[]');
        const searchTerm = searchInput.value.toLowerCase();
        const dateValue = dateFilter.value;
        const statusValue = statusFilter.value;

        const filteredCitas = citas.filter(cita => {
            const matchesSearch = (
                cita.codigo.toLowerCase().includes(searchTerm) ||
                cita.paciente.nombre.toLowerCase().includes(searchTerm)
            );

            const matchesDate = !dateValue || cita.fecha === dateValue;
            const matchesStatus = !statusValue || cita.estado === statusValue;

            return matchesSearch && matchesDate && matchesStatus;
        });

        displayAppointments(filteredCitas);
    }

    // Display appointments in table
    function displayAppointments(citas) {
        tableBody.innerHTML = '';

        if (citas.length === 0) {
            const emptyRow = document.createElement('tr');
            emptyRow.innerHTML = `
                <td colspan="6" style="text-align: center; padding: 2rem;">
                    <i class="fas fa-calendar-times" style="font-size: 3rem; color: #ccc; margin-bottom: 1rem;"></i>
                    <p style="margin: 0; color: #666;">No hay citas registradas</p>
                </td>
            `;
            tableBody.appendChild(emptyRow);
            return;
        }

        citas.forEach(cita => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${cita.codigo}</td>
                <td>${formatDate(cita.fecha)}</td>
                <td>${formatTime(cita.hora)}</td>
                <td>${cita.paciente.nombre}</td>
                <td>
                    <span class="appointment-status status-${cita.estado.toLowerCase()}">
                        <i class="fas ${statusIcons[cita.estado]}"></i>
                        ${cita.estado}
                    </span>
                </td>
                <td class="action-buttons">
                    <button class="btn-action btn-view" onclick="showDetails('${cita.codigo}')">
                        <i class="fas fa-eye"></i> Ver
                    </button>
                    ${cita.estado === 'Pendiente' ? `
                        <button class="btn-action btn-cancel" onclick="cancelAppointment('${cita.codigo}')">
                            <i class="fas fa-ban"></i> Cancelar
                        </button>
                    ` : ''}
                </td>
            `;
            tableBody.appendChild(row);
        });
    }

    // Format date
    function formatDate(dateString) {
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(dateString).toLocaleDateString('es-ES', options);
    }

    // Format time
    function formatTime(timeString) {
        const [hours, minutes] = timeString.split(':');
        const time = new Date();
        time.setHours(parseInt(hours));
        time.setMinutes(parseInt(minutes));
        return time.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
    }

    // Show appointment details
    window.showDetails = function(codigo) {
        const citas = JSON.parse(localStorage.getItem('citas_dentales') || '[]');
        const cita = citas.find(c => c.codigo === codigo);

        if (cita) {
            detailsContent.innerHTML = `
                <div class="details-section">
                    <h3><i class="fas fa-info-circle"></i> Información de la Cita</h3>
                    <p><strong><i class="fas fa-hashtag"></i> Código:</strong> ${cita.codigo}</p>
                    <p><strong><i class="fas fa-calendar-day"></i> Fecha:</strong> ${formatDate(cita.fecha)}</p>
                    <p><strong><i class="fas fa-clock"></i> Hora:</strong> ${formatTime(cita.hora)}</p>
                    <p><strong><i class="fas fa-tag"></i> Estado:</strong> 
                        <span class="appointment-status status-${cita.estado.toLowerCase()}">
                            <i class="fas ${statusIcons[cita.estado]}"></i>
                            ${cita.estado}
                        </span>
                    </p>
                </div>
                <div class="details-section">
                    <h3><i class="fas fa-user"></i> Información del Paciente</h3>
                    <p><strong><i class="fas fa-user-circle"></i> Nombre:</strong> ${cita.paciente.nombre}</p>
                    <p><strong><i class="fas fa-id-card"></i> Cédula:</strong> ${cita.paciente.cedula}</p>
                    <p><strong><i class="fas fa-phone"></i> Teléfono:</strong> ${cita.paciente.telefono}</p>
                    <p><strong><i class="fas fa-envelope"></i> Email:</strong> ${cita.paciente.email}</p>
                    <p><strong><i class="fas fa-comment"></i> Motivo de la consulta:</strong> ${cita.paciente.motivo}</p>
                </div>
                <div class="details-section">
                    <h3><i class="fas fa-credit-card"></i> Información de Pago</h3>
                    <p><strong><i class="fas fa-dollar-sign"></i> Monto:</strong> $${cita.pago.monto}</p>
                    <p><strong><i class="fas fa-university"></i> Banco:</strong> ${cita.pago.banco}</p>
                    <p><strong><i class="fas fa-mobile-alt"></i> Teléfono de pago:</strong> ${cita.pago.telefono}</p>
                    <p><strong><i class="fas fa-receipt"></i> Referencia:</strong> ${cita.pago.referencia}</p>
                </div>
            `;

            overlay.classList.add('active');
            appointmentDetails.classList.add('active');
        }
    };

    // Cancel appointment
    window.cancelAppointment = function(codigo) {
        if (confirm('¿Estás seguro de que deseas cancelar esta cita?')) {
            const citas = JSON.parse(localStorage.getItem('citas_dentales') || '[]');
            const citaIndex = citas.findIndex(c => c.codigo === codigo);

            if (citaIndex !== -1) {
                citas[citaIndex].estado = 'Cancelada';
                localStorage.setItem('citas_dentales', JSON.stringify(citas));
                filterAppointments();
            }
        }
    };

    // Close details modal
    function closeDetailsModal() {
        overlay.classList.remove('active');
        appointmentDetails.classList.remove('active');
    }

    // Event listeners
    searchInput.addEventListener('input', filterAppointments);
    dateFilter.addEventListener('change', filterAppointments);
    statusFilter.addEventListener('change', filterAppointments);
    closeDetails.addEventListener('click', closeDetailsModal);
    overlay.addEventListener('click', closeDetailsModal);

    // Initialize mobile menu functionality
    const mobileMenuButton = document.createElement('button');
    mobileMenuButton.className = 'mobile-menu-btn';
    mobileMenuButton.innerHTML = '<i class="fas fa-bars"></i>';
    document.querySelector('.nav-container').prepend(mobileMenuButton);

    mobileMenuButton.addEventListener('click', function() {
        const navMenu = document.querySelector('.nav-menu');
        navMenu.classList.toggle('active');
    });

    // Load appointments on page load
    loadAppointments();
}); 