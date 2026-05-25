class UserCard extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        this.render();
        this.setupEventListeners();
    }

    render() {
        const template = document.createElement('template');
        template.innerHTML = `
            <style>
                :host {
                    display: block;
                    margin-bottom: 20px;
                }

                .card {
                    background: white;
                    border-radius: 12px;
                    padding: 20px;
                    display: flex;
                    align-items: center;
                    gap: 20px;
                    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
                    transition: transform 0.3s ease, box-shadow 0.3s ease;
                }

                .card:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3);
                }

                .avatar {
                    width: 80px;
                    height: 80px;
                    border-radius: 50%;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: white;
                    font-size: 40px;
                    font-weight: bold;
                    flex-shrink: 0;
                }

                .info {
                    flex: 1;
                }

                .name {
                    font-size: 20px;
                    font-weight: bold;
                    color: #333;
                    margin-bottom: 5px;
                }

                .role {
                    font-size: 14px;
                    color: #666;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                }

                .btn-greeting {
                    padding: 10px 20px;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                    border: none;
                    border-radius: 6px;
                    cursor: pointer;
                    font-weight: 600;
                    transition: all 0.3s ease;
                    white-space: nowrap;
                }

                .btn-greeting:hover {
                    transform: scale(1.05);
                    box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
                }

                .btn-greeting:active {
                    transform: scale(0.95);
                }
            </style>

            <div class="card" part="card">
                <div class="avatar" part="avatar">A</div>
                <div class="info" part="info">
                    <div class="name" part="name">Alonso</div>
                    <div class="role" part="role">Profesor</div>
                </div>
                <button class="btn-greeting" part="button">Saludar</button>
            </div>
        `;

        this.shadowRoot.appendChild(template.content.cloneNode(true));
    }

    setupEventListeners() {
        const button = this.shadowRoot.querySelector('.btn-greeting');
        button.addEventListener('click', () => {
            this.dispatchEvent(new CustomEvent('greeting-clicked', {
                bubbles: true,
                composed: true,
                detail: {
                    name: 'Alonso',
                    role: 'Profesor',
                    timestamp: new Date()
                }
            }));
        });
    }
}

customElements.define('user-card', UserCard);
