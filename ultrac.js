// control.js - JavaScript del Panel de Control

class ControlPanel {
    constructor() {
        this.currentSection = 'dashboard';
        this.init();
    }

    init() {
        this.setupNavigation();
        this.setupCharts();
        this.setupUserMenu();
        this.setupNotifications();
        this.setupForms();
        this.setupRealTimeUpdates();
        this.loadDashboardData();
    }

    // ===== CONFIGURACIÓN DE NAVEGACIÓN =====
    setupNavigation() {
        const navItems = document.querySelectorAll('.nav-item');
        
        navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const targetSection = item.getAttribute('onclick').match(/'([^']+)'/)[1];
                this.showSection(targetSection);
                this.setActiveNavItem(item);
            });
        });

        // Navegación con teclado
        document.addEventListener('keydown', (e) => {
            if (e.altKey) {
                switch(e.key) {
                    case '1':
                        this.showSection('dashboard');
                        break;
                    case '2':
                        this.showSection('estadisticas');
                        break;
                    case '3':
                        this.showSection('proyectos');
                        break;
                    case '4':
                        this.showSection('perfil');
                        break;
                }
            }
        });
    }

    // ===== MOSTRAR SECCIÓN =====
    showSection(sectionName) {
        // Ocultar todas las secciones
        document.querySelectorAll('.content-section').forEach(section => {
            section.classList.remove('active');
        });

        // Mostrar sección seleccionada
        const targetSection = document.getElementById(`seccion-${sectionName}`);
        if (targetSection) {
            targetSection.classList.add('active');
            this.currentSection = sectionName;
            
            // Cargar datos específicos de la sección
            this.loadSectionData(sectionName);
            
            // Animación de entrada
            this.animateSectionEnter(targetSection);
        }
    }

    // ===== ESTABLecer ELEMENTO DE NAVEGACIÓN ACTIVO =====
    setActiveNavItem(activeItem) {
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });
        activeItem.classList.add('active');
    }

    // ===== CONFIGURACIÓN DE GRÁFICOS =====
    setupCharts() {
        // Inicializar gráficos cuando se muestre la sección de estadísticas
        this.initializeCharts();
    }

    initializeCharts() {
        // Gráfico de uso de servicios
        const servicesCtx = document.getElementById('servicesChart');
        if (servicesCtx) {
            new Chart(servicesCtx, {
                type: 'doughnut',
                data: {
                    labels: ['Cisco', 'Sistemas Operativos', 'Desarrollo Web', 'Pentesting'],
                    datasets: [{
                        data: [30, 25, 20, 25],
                        backgroundColor: [
                            '#3b82f6',
                            '#10b981',
                            '#f59e0b',
                            '#ef4444'
                        ],
                        borderWidth: 2,
                        borderColor: '#ffffff'
                    }]
                },
                options: {
                    responsive: true,
                    plugins: {
                        legend: {
                            position: 'bottom'
                        }
                    }
                }
            });
        }

        // Gráfico de actividad mensual
        const activityCtx = document.getElementById('activityChart');
        if (activityCtx) {
            new Chart(activityCtx, {
                type: 'line',
                data: {
                    labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'],
                    datasets: [{
                        label: 'Proyectos Completados',
                        data: [12, 19, 15, 25, 22, 30],
                        borderColor: '#3b82f6',
                        backgroundColor: 'rgba(59, 130, 246, 0.1)',
                        tension: 0.4,
                        fill: true
                    }]
                },
                options: {
                    responsive: true,
                    scales: {
                        y: {
                            beginAtZero: true
                        }
                    }
                }
            });
        }
    }

    // ===== MENÚ DE USUARIO =====
    setupUserMenu() {
        const userDropdown = document.querySelector('.user-dropdown');
        const dropdownContent = document.querySelector('.dropdown-content');

        if (userDropdown && dropdownContent) {
            userDropdown.addEventListener('click', (e) => {
                e.stopPropagation();
                dropdownContent.classList.toggle('show');
            });

            // Cerrar dropdown al hacer click fuera
            document.addEventListener('click', () => {
                dropdownContent.classList.remove('show');
            });
        }

        // Notificaciones
        const notificationBtn = document.getElementById('panelNotification');
        if (notificationBtn) {
            notificationBtn.addEventListener('click', () => {
                this.showNotificationsPanel();
            });
        }
    }

    // ===== SISTEMA DE NOTIFICACIONES =====
    setupNotifications() {
        // Simular notificaciones en tiempo real
        setInterval(() => {
            this.simulateNewNotification();
        }, 30000); // Cada 30 segundos
    }

    simulateNewNotification() {
        const notifications = [
            'Nuevo proyecto asignado',
            'Actualización de seguridad disponible',
            'Backup completado exitosamente',
            'Alerta de sistema: Uso de CPU alto'
        ];

        const randomNotification = notifications[Math.floor(Math.random() * notifications.length)];
        this.showNotification(randomNotification);
    }

    showNotification(message) {
        // Actualizar badge
        const badge = document.querySelector('.notification-badge');
        if (badge) {
            const currentCount = parseInt(badge.textContent);
            badge.textContent = currentCount + 1;
        }

        // Mostrar notificación toast
        this.showToast(message, 'info');
    }

    showNotificationsPanel() {
        // Implementar panel de notificaciones
        this.showToast('Panel de notificaciones en desarrollo', 'info');
    }

    // ===== CONFIGURACIÓN DE FORMULARIOS =====
    setupForms() {
        const forms = document.querySelectorAll('form');
        
        forms.forEach(form => {
            form.addEventListener('submit', (e) => {
                this.handleFormSubmit(e, form);
            });

            // Validación en tiempo real
            const inputs = form.querySelectorAll('input, textarea, select');
            inputs.forEach(input => {
                input.addEventListener('blur', () => {
                    this.validateField(input);
                });

                input.addEventListener('input', () => {
                    this.clearFieldError(input);
                });
            });
        });
    }

    // ===== ACTUALIZACIONES EN TIEMPO REAL =====
    setupRealTimeUpdates() {
        // Actualizar datos cada 30 segundos
        setInterval(() => {
            this.updateRealTimeData();
        }, 30000);

        // Simular actividad en tiempo real
        this.simulateRealTimeActivity();
    }

    simulateRealTimeActivity() {
        const activities = [
            'Usuario conectado desde nueva ubicación',
            'Proyecto "Firewall Configuration" al 75%',
            'Backup automático iniciado',
            'Escaneo de seguridad completado'
        ];

        setInterval(() => {
            const randomActivity = activities[Math.floor(Math.random() * activities.length)];
            this.addActivityLog(randomActivity);
        }, 45000);
    }

    // ===== CARGA DE DATOS =====
    loadDashboardData() {
        // Simular carga de datos del dashboard
        setTimeout(() => {
            this.updateDashboardStats();
            this.loadRecentActivity();
        }, 1000);
    }

    loadSectionData(sectionName) {
        switch(sectionName) {
            case 'estadisticas':
                this.loadStatisticsData();
                break;
            case 'proyectos':
                this.loadProjectsData();
                break;
            case 'perfil':
                this.loadProfileData();
                break;
            case 'usuarios':
                this.loadUsersData();
                break;
        }
    }

    loadStatisticsData() {
        // Inicializar gráficos si no están inicializados
        this.initializeCharts();
    }

    loadProjectsData() {
        // Simular carga de proyectos
        const projects = [
            { name: 'Configuración Firewall', progress: 75, status: 'En progreso' },
            { name: 'Migración a Kali Linux', progress: 100, status: 'Completado' },
            { name: 'Auditoría de Seguridad', progress: 30, status: 'En progreso' },
            { name: 'Desarrollo Portal Web', progress: 50, status: 'En progreso' }
        ];

        this.renderProjects(projects);
    }

    loadProfileData() {
        // Cargar datos del perfil actual
        const userData = {
            nombre: window.userNombre || 'Usuario',
            email: window.userEmail || 'usuario@ejemplo.com',
            rol: window.userRol || 'usuario',
            ultimoAcceso: new Date().toLocaleDateString()
        };

        this.renderProfile(userData);
    }

    // ===== RENDERIZADO DE DATOS =====
    renderProjects(projects) {
        const container = document.getElementById('projects-container');
        if (!container) return;

        container.innerHTML = projects.map(project => `
            <div class="project-card">
                <div class="project-header">
                    <h4>${project.name}</h4>
                    <span class="project-status ${project.status.toLowerCase()}">${project.status}</span>
                </div>
                <div class="project-progress">
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${project.progress}%"></div>
                    </div>
                    <span class="progress-text">${project.progress}%</span>
                </div>
            </div>
        `).join('');
    }

    renderProfile(userData) {
        // Actualizar información del perfil en el formulario
        const nombreInput = document.querySelector('input[name="nombre_completo"]');
        const emailInput = document.querySelector('input[name="email"]');
        
        if (nombreInput) nombreInput.value = userData.nombre;
        if (emailInput) emailInput.value = userData.email;
    }

    // ===== MANEJO DE FORMULARIOS =====
    async handleFormSubmit(event, form) {
        event.preventDefault();
        
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;

        try {
            // Mostrar loading
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Guardando...';
            submitBtn.disabled = true;

            // Simular envío
            await this.simulateFormSubmission(form);

            this.showToast('Cambios guardados correctamente', 'success');
            
        } catch (error) {
            this.showToast('Error al guardar los cambios', 'error');
        } finally {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    }

    validateField(field) {
        const value = field.value.trim();
        let isValid = true;
        let errorMessage = '';

        switch(field.type) {
            case 'email':
                if (value && !this.isValidEmail(value)) {
                    isValid = false;
                    errorMessage = 'Formato de email inválido';
                }
                break;
            case 'text':
                if (field.required && !value) {
                    isValid = false;
                    errorMessage = 'Este campo es requerido';
                }
                break;
            case 'password':
                if (value && value.length < 6) {
                    isValid = false;
                    errorMessage = 'La contraseña debe tener al menos 6 caracteres';
                }
                break;
        }

        if (!isValid) {
            this.showFieldError(field, errorMessage);
        } else {
            this.clearFieldError(field);
        }

        return isValid;
    }

    showFieldError(field, message) {
        this.clearFieldError(field);
        
        field.style.borderColor = '#ef4444';
        const errorDiv = document.createElement('div');
        errorDiv.className = 'field-error';
        errorDiv.textContent = message;
        errorDiv.style.cssText = `
            color: #ef4444;
            font-size: 0.875rem;
            margin-top: 0.25rem;
        `;
        
        field.parentNode.appendChild(errorDiv);
    }

    clearFieldError(field) {
        field.style.borderColor = '';
        const existingError = field.parentNode.querySelector('.field-error');
        if (existingError) {
            existingError.remove();
        }
    }

    // ===== UTILIDADES =====
    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    async simulateFormSubmission(form) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // Simular éxito aleatorio
                Math.random() > 0.1 ? resolve() : reject();
            }, 1500);
        });
    }

    showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.innerHTML = `
            <div class="toast-content">
                <i class="fas fa-${this.getToastIcon(type)}"></i>
                <span>${message}</span>
            </div>
        `;

        toast.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: white;
            padding: 1rem;
            border-radius: 0.5rem;
            box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
            border-left: 4px solid ${this.getToastColor(type)};
            z-index: 1000;
            transform: translateX(400px);
            transition: transform 0.3s ease-out;
        `;

        document.body.appendChild(toast);

        // Animación de entrada
        setTimeout(() => {
            toast.style.transform = 'translateX(0)';
        }, 100);

        // Auto-remover después de 5 segundos
        setTimeout(() => {
            toast.style.transform = 'translateX(400px)';
            setTimeout(() => {
                if (toast.parentNode) {
                    toast.parentNode.removeChild(toast);
                }
            }, 300);
        }, 5000);
    }

    getToastIcon(type) {
        const icons = {
            success: 'check-circle',
            error: 'exclamation-triangle',
            warning: 'exclamation-circle',
            info: 'info-circle'
        };
        return icons[type] || 'info-circle';
    }

    getToastColor(type) {
        const colors = {
            success: '#10b981',
            error: '#ef4444',
            warning: '#f59e0b',
            info: '#3b82f6'
        };
        return colors[type] || '#3b82f6';
    }

    animateSectionEnter(section) {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            section.style.transition = 'all 0.4s ease-out';
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }, 100);
    }

    updateDashboardStats() {
        // Simular actualización de estadísticas
        const stats = document.querySelectorAll('.stat-info h3');
        stats.forEach(stat => {
            const current = parseInt(stat.textContent);
            const newValue = current + Math.floor(Math.random() * 5);
            stat.textContent = newValue;
        });
    }

    loadRecentActivity() {
        const activities = [
            'Usuario inició sesión',
            'Nuevo proyecto creado',
            'Backup completado',
            'Actualización de seguridad aplicada'
        ];

        this.addActivityLog(activities[Math.floor(Math.random() * activities.length)]);
    }

    addActivityLog(activity) {
        const activityLog = document.getElementById('activity-log');
        if (!activityLog) return;

        const activityItem = document.createElement('div');
        activityItem.className = 'activity-item';
        activityItem.innerHTML = `
            <div class="activity-icon">
                <i class="fas fa-circle"></i>
            </div>
            <div class="activity-content">
                <p>${activity}</p>
                <span>${new Date().toLocaleTimeString()}</span>
            </div>
        `;

        activityLog.insertBefore(activityItem, activityLog.firstChild);

        // Limitar a 10 actividades
        if (activityLog.children.length > 10) {
            activityLog.removeChild(activityLog.lastChild);
        }
    }

    updateRealTimeData() {
        // Actualizar datos en tiempo real
        if (this.currentSection === 'dashboard') {
            this.updateDashboardStats();
        }
    }
}

// ===== INICIALIZACIÓN =====
document.addEventListener('DOMContentLoaded', () => {
    new ControlPanel();
});

// ===== EXPORTAR PARA USO GLOBAL =====
window.mostrarSeccion = function(seccion) {
    const controlPanel = new ControlPanel();
    controlPanel.showSection(seccion);
};