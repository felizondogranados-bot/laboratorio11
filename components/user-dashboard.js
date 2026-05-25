class UserDashboard extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        this.render();
        this.setupSlots();
        this.setupEventListeners();
    }

    render() {
        const template = document.createElement('template');
        template.innerHTML = `
            <style>
                :host {
                    display: block;
                }

                .dashboard {
                    display: grid;
                    grid-template-columns: 1fr;
                    gap: 0;
                    grid-auto-rows: max-content;
                }

                /* Slots */
                ::slotted([slot="user-card"]) {
                    grid-column: 1;
                }

                ::slotted([slot="weather"]) {
                    grid-column: 1;
                }

                ::slotted([slot="warning"]) {
                    grid-column: 1;
                }
            </style>

            <div class="dashboard" part="dashboard">
                <slot name="user-card"></slot>
                <slot name="weather"></slot>
                <slot name="warning"></slot>
            </div>
        `;

        this.shadowRoot.appendChild(template.content.cloneNode(true));
    }

    setupSlots() {
        // Asignar slots a los elementos hijos
        const children = Array.from(this.children);
        
        children.forEach(child => {
            if (child.tagName === 'USER-CARD') {
                child.slot = 'user-card';
            } else if (child.tagName === 'WEATHER-TIME') {
                child.slot = 'weather';
            } else if (child.tagName === 'WARNING-BADGE') {
                child.slot = 'warning';
            }
        });
    }

    setupEventListeners() {
        // Escuchar el evento 'greeting-clicked' del user-card
        this.addEventListener('greeting-clicked', (event) => {
            console.log('🎉 Evento capturado en user-dashboard:', event.detail);

            // Obtener la referencia al warning-badge
            const warningBadge = this.querySelector('warning-badge');

            if (warningBadge) {
                // Activar el pulsing
                warningBadge.setPulsing(true);

                // Cambiar el mensaje del badge
                const currentTime = event.detail.timestamp.toLocaleTimeString('es-ES');
                warningBadge.setMessage(`¡Hola ${event.detail.name}! - ${currentTime}`);

                // Desactivar el pulsing después de 5 segundos
                setTimeout(() => {
                    warningBadge.setPulsing(false);
                    warningBadge.setMessage('Sesión por expirar');
                }, 5000);
            }
        });
    }
}

customElements.define('user-dashboard', UserDashboard);
