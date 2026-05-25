# Dashboard de Usuario - Componentes Web Customizados

## 📋 Estructura del Proyecto

```
laboratorio11/
├── index.html                 # Archivo principal HTML
├── styles.css                 # Estilos con CSS Parts
├── components/
│   ├── user-card.js          # Componente de tarjeta de usuario
│   ├── weather-time.js       # Componente de clima y hora
│   ├── warning-badge.js      # Componente de advertencia
│   └── user-dashboard.js     # Contenedor principal
└── README.md                  # Este archivo
```

---

## 🎯 Conceptos Implementados

### 1. **Shadow DOM**
Cada componente encapsula su estructura HTML y estilos en un Shadow DOM aislado, evitando conflictos con estilos globales.

```javascript
this.attachShadow({ mode: 'open' });
```

### 2. **Atributos Reactivos (observedAttributes)**
Los cambios en atributos activan actualizaciones automáticas del DOM.

```javascript
static get observedAttributes() {
    return ['pulsing', 'message'];
}

attributeChangedCallback(name, oldValue, newValue) {
    // Reaccionar a cambios de atributos
}
```

### 3. **CSS Parts**
Permiten estilizar elementos internos del Shadow DOM desde CSS externo.

```css
user-card::part(button) {
    background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
}
```

### 4. **Eventos Custom**
Comunicación entre componentes usando eventos personalizados con `bubbles: true` y `composed: true`.

```javascript
this.dispatchEvent(new CustomEvent('greeting-clicked', {
    bubbles: true,
    composed: true,
    detail: { /* datos */ }
}));
```

### 5. **Slots**
Permite distribuir el contenido de forma flexible dentro del Shadow DOM.

```html
<slot name="user-card"></slot>
<slot name="weather"></slot>
<slot name="warning"></slot>
```

---

## 🔧 Componentes Detallados

### **user-card**
Muestra la información del usuario con un botón interactivo.

**Features:**
- Avatar con iniciales
- Nombre y rol
- Botón "Saludar" que dispara un evento
- Dispone de múltiples CSS parts para personalización

**Evento emitido:**
```javascript
CustomEvent('greeting-clicked', {
    detail: {
        name: 'Alonso',
        role: 'Profesor',
        timestamp: Date
    }
})
```

**CSS Parts disponibles:**
- `card` - Contenedor principal
- `avatar` - Avatar del usuario
- `info` - Contenedor de información
- `name` - Nombre
- `role` - Rol
- `button` - Botón de saludo

---

### **weather-time**
Muestra información del clima y hora actual.

**Features:**
- Ubicación (Liberia)
- Temperatura (31°C)
- Estado del clima (Sunny)
- Reloj en tiempo real que se actualiza cada segundo

**CSS Parts disponibles:**
- `weather-card` - Contenedor principal
- `location` - Contenedor de ubicación
- `location-name` - Nombre de la ubicación
- `time` - Hora actual
- `weather-info` - Información del clima
- `weather-status` - Estado del clima
- `temperature` - Temperatura
- `weather-label` - Etiqueta de clima

---

### **warning-badge**
Componente de advertencia con animación de pulsing reactiva.

**Features:**
- Atributo `pulsing` reactivo que activa/desactiva la animación
- Atributo `message` para cambiar el mensaje
- Animaciones de pulsing y shimmer
- Métodos públicos: `setPulsing()` y `setMessage()`

**Atributos:**
```html
<warning-badge pulsing></warning-badge>
<warning-badge message="Mensaje custom"></warning-badge>
```

**Métodos:**
```javascript
const badge = document.querySelector('warning-badge');
badge.setPulsing(true);              // Activar pulsing
badge.setMessage('¡Advertencia!');   // Cambiar mensaje
```

**CSS Parts disponibles:**
- `badge` - Contenedor principal
- `message` - Texto del mensaje

---

### **user-dashboard**
Contenedor principal que maneja la comunicación entre componentes.

**Flujo de eventos:**
1. Usuario hace clic en botón "Saludar" en `user-card`
2. `user-card` dispara evento `greeting-clicked`
3. `user-dashboard` captura el evento
4. `user-dashboard` activa el pulsing en `warning-badge`
5. `warning-badge` cambia su mensaje a "¡Hola Alonso! - HH:MM:SS"
6. Después de 5 segundos, vuelve al estado inicial

**CSS Parts disponibles:**
- `dashboard` - Contenedor principal

---

## 💻 Uso

### Estructura HTML básica:
```html
<user-dashboard>
    <user-card></user-card>
    <weather-time></weather-time>
    <warning-badge pulsing></warning-badge>
</user-dashboard>
```

### Personalización con CSS Parts:
```css
user-card::part(button) {
    background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
}

warning-badge::part(badge) {
    border-radius: 12px;
    padding: 20px;
}
```

### Manipulación desde JavaScript:
```javascript
const badge = document.querySelector('warning-badge');
badge.setPulsing(true);
badge.setMessage('¡Sesión por expirar!');

// Desactivar después de 5 segundos
setTimeout(() => {
    badge.setPulsing(false);
}, 5000);
```

---

## 🎨 Animaciones

### Pulsing
Crea un efecto de onda expandiéndose desde el centro del badge, indicando urgencia.

### Shimmer
Efecto de brillo que recorre el badge de izquierda a derecha cuando está pulsando.

---

## 🔄 Flujo de Comunicación

```
┌─────────────┐
│  user-card  │
└──────┬──────┘
       │ dispara: greeting-clicked
       ↓
┌──────────────────┐
│ user-dashboard   │ (escucha el evento)
└──────┬───────────┘
       │ captura y procesa
       ↓
┌────────────────┐
│ warning-badge  │
└────────────────┘
(activa pulsing + cambia mensaje)
```

---

## 🚀 Características Avanzadas

### Encapsulación
Cada componente tiene sus estilos completamente aislados en Shadow DOM, sin afectar a otros componentes ni al CSS global.

### Reactividad
Los atributos observados (`observedAttributes`) permiten que los componentes reaccionen automáticamente a cambios externos.

### Composabilidad
Los componentes son independientes pero pueden comunicarse mediante eventos custom, siguiendo patrones de arquitectura de componentes moderna.

### Reutilización
Los componentes son completamente reutilizables. Puedes crear múltiples instancias de `warning-badge` con diferentes configuraciones.

---

## 📝 Ejemplo de Extensión

Para agregar un nuevo componente, sigue este patrón:

```javascript
class MiComponente extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        this.render();
        this.setupEventListeners();
    }

    static get observedAttributes() {
        return ['atributo1', 'atributo2'];
    }

    attributeChangedCallback(name, oldValue, newValue) {
        // Manejar cambios de atributos
    }

    render() {
        const template = document.createElement('template');
        template.innerHTML = `
            <style>
                /* Estilos encapsulados */
            </style>
            <!-- HTML aquí -->
        `;
        this.shadowRoot.appendChild(template.content.cloneNode(true));
    }

    setupEventListeners() {
        // Configurar listeners de eventos
    }
}

customElements.define('mi-componente', MiComponente);
```

---

## 📚 Recursos Recomendados

- [MDN - Web Components](https://developer.mozilla.org/es/docs/Web/Web_Components)
- [MDN - Shadow DOM](https://developer.mozilla.org/es/docs/Web/Web_Components/Using_shadow_DOM)
- [MDN - Custom Elements](https://developer.mozilla.org/es/docs/Web/Web_Components/Using_custom_elements)
- [CSS Parts - MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/::part)

---

**Creado para el Laboratorio 11**
Siguiendo buenas prácticas de Web Components y arquitectura de componentes moderna.
