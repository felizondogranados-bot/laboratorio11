class WeatherTime extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        this.render();
    }

    render() {
        const template = document.createElement('template');
        template.innerHTML = `
            <style>
                :host {
                    display: block;
                    margin-bottom: 20px;
                }

                .weather-card {
                    background: linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05));
                    backdrop-filter: blur(10px);
                    border: 1px solid rgba(255, 255, 255, 0.2);
                    border-radius: 12px;
                    padding: 25px;
                    display: flex;
                    align-items: center;
                    gap: 30px;
                    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
                    color: white;
                }

                .location {
                    flex: 1;
                }

                .location-name {
                    font-size: 18px;
                    font-weight: 600;
                    margin-bottom: 8px;
                    letter-spacing: 0.5px;
                }

                .time {
                    font-size: 13px;
                    opacity: 0.8;
                }

                .weather-info {
                    display: flex;
                    align-items: center;
                    gap: 15px;
                }

                .temperature {
                    font-size: 48px;
                    font-weight: bold;
                    line-height: 1;
                }

                .weather-status {
                    text-align: right;
                }

                .weather-label {
                    font-size: 16px;
                    font-weight: 600;
                }

                .weather-icon {
                    font-size: 40px;
                    margin-bottom: 5px;
                }
            </style>

            <div class="weather-card" part="weather-card">
                <div class="location" part="location">
                    <div class="location-name" part="location-name">Liberia</div>
                    <div class="time" part="time" id="time-display"></div>
                </div>
                <div class="weather-info" part="weather-info">
                    <div>
                        <div class="weather-icon">☀️</div>
                    </div>
                    <div class="weather-status" part="weather-status">
                        <div class="temperature" part="temperature">31°C</div>
                        <div class="weather-label" part="weather-label">Sunny</div>
                    </div>
                </div>
            </div>
        `;

        this.shadowRoot.appendChild(template.content.cloneNode(true));
        this.updateTime();
    }

    updateTime() {
        const timeDisplay = this.shadowRoot.getElementById('time-display');
        const updateClock = () => {
            const now = new Date();
            const timeString = now.toLocaleTimeString('es-ES', {
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit'
            });
            timeDisplay.textContent = timeString;
        };

        updateClock();
        setInterval(updateClock, 1000);
    }
}

customElements.define('weather-time', WeatherTime);
