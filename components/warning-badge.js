class WarningBadge extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        this.render();
        this.setupObserver();
    }

    static get observedAttributes() {
        return ['pulsing', 'message'];
    }

    attributeChangedCallback(name, oldValue, newValue) {
        if (name === 'pulsing') {
            this.updatePulsingState(newValue !== null);
        }
        if (name === 'message') {
            this.updateMessage(newValue);
        }
    }

    render() {
        const template = document.createElement('template');
        template.innerHTML = `
            <style>
                :host {
                    display: block;
                    --pulse-color: #ff6b6b;
                }

                .badge {
                    background: linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%);
                    color: white;
                    padding: 15px 25px;
                    border-radius: 8px;
                    font-weight: 600;
                    font-size: 14px;
                    text-align: center;
                    box-shadow: 0 5px 20px rgba(255, 107, 107, 0.3);
                    border: 2px solid rgba(255, 255, 255, 0.3);
                    letter-spacing: 0.5px;
                    text-transform: uppercase;
                    transition: all 0.3s ease;
                    position: relative;
                    overflow: hidden;
                }

                .badge::before {
                    content: '⚠️';
                    margin-right: 10px;
                    display: inline-block;
                    font-size: 16px;
                }

                /* Animación de pulsing */
                @keyframes pulse {
                    0%, 100% {
                        box-shadow: 
                            0 5px 20px rgba(255, 107, 107, 0.3),
                            0 0 0 0 rgba(255, 107, 107, 0.7);
                    }
                    50% {
                        box-shadow: 
                            0 5px 20px rgba(255, 107, 107, 0.5),
                            0 0 0 10px rgba(255, 107, 107, 0);
                    }
                }

                .badge.pulsing {
                    animation: pulse 2s infinite;
                }

                /* Efecto de brillo */
                @keyframes shimmer {
                    0% {
                        background-position: -1000px 0;
                    }
                    100% {
                        background-position: 1000px 0;
                    }
                }

                .badge.pulsing::after {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: linear-gradient(
                        90deg,
                        transparent,
                        rgba(255, 255, 255, 0.3),
                        transparent
                    );
                    background-size: 1000px 100%;
                    animation: shimmer 2s infinite;
                    border-radius: 8px;
                }

                .message {
                    position: relative;
                    z-index: 1;
                }
            </style>

            <div class="badge" part="badge">
                <span class="message" part="message">Sesión por expirar</span>
            </div>
        `;

        this.shadowRoot.appendChild(template.content.cloneNode(true));
    }

    setupObserver() {
        // El observador de atributos ya está configurado en observedAttributes
    }

    updatePulsingState(isPulsing) {
        const badge = this.shadowRoot.querySelector('.badge');
        if (isPulsing) {
            badge.classList.add('pulsing');
        } else {
            badge.classList.remove('pulsing');
        }
    }

    updateMessage(message) {
        if (message) {
            const messageEl = this.shadowRoot.querySelector('.message');
            messageEl.textContent = message;
        }
    }

    // Método para cambiar el estado de pulsing programáticamente
    setPulsing(value) {
        if (value) {
            this.setAttribute('pulsing', '');
        } else {
            this.removeAttribute('pulsing');
        }
    }

    // Método para cambiar el mensaje
    setMessage(message) {
        this.setAttribute('message', message);
    }
}

customElements.define('warning-badge', WarningBadge);
