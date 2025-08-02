# Documentación - Clínica Dental Sonrisa Perfecta

## Índice
1. [Descripción General](#descripción-general)
2. [Wireframes](#wireframes)
3. [Diseño Visual](#diseño-visual)
4. [Estructura del Proyecto](#estructura-del-proyecto)
5. [Componentes](#componentes)
6. [Funcionalidades](#funcionalidades)

## Descripción General
Sitio web estático para una clínica dental que permite a los usuarios ver información sobre los servicios, agendar citas y gestionar su historial de citas.

## Wireframes

### Página Principal (Home)
```
+------------------+
|     Navbar      |
+------------------+
|                 |
|  Hero Section   |
|  (Parallax)     |
|                 |
+------------------+
|   Info Cards    |
| [1]  [2]  [3]   |
+------------------+
|   Servicios     |
| [1][2][3][4]    |
+------------------+
|    Contacto     |
| Form | Map      |
+------------------+
|     Footer      |
+------------------+
```

### Página de Agendar Cita
```
+------------------+
|     Navbar      |
+------------------+
|   Form Steps    |
| [1] [2] [3]     |
+------------------+
|                 |
|   Form Content  |
|                 |
+------------------+
|  Navigation     |
| Prev | Next     |
+------------------+
|     Footer      |
+------------------+
```

### Página de Historial
```
+------------------+
|     Navbar      |
+------------------+
|    Filters      |
|Search|Date|Status|
+------------------+
|                 |
|  Table View     |
|                 |
+------------------+
|     Footer      |
+------------------+
```

## Diseño Visual

### Paleta de Colores
```css
:root {
    --primary-color: #007bff;    /* Azul principal */
    --primary-dark: #004a99;     /* Azul oscuro */
    --white: #ffffff;            /* Blanco */
    --light-gray: #f8f9fa;      /* Gris claro */
    --text-color: #333333;      /* Color de texto */
}
```

### Tipografía
- **Títulos**: Montserrat (400, 600, 700)
- **Contenido**: Open Sans (400, 600)

```css
h1, h2, h3, h4, h5, h6 {
    font-family: 'Montserrat', sans-serif;
}

body {
    font-family: 'Open Sans', sans-serif;
}
```

## Estructura del Proyecto

```
odontologia/
├── src/
│   ├── index.html              # Página principal
│   ├── agendar-cita.html       # Página de agenda
│   ├── historial-citas.html    # Página de historial
│   ├── css/
│   │   ├── styles.css         # Estilos principales
│   │   └── parallax.css       # Estilos para efectos parallax
│   ├── js/
│   │   ├── main.js           # JavaScript principal
│   │   ├── citas.js          # Lógica de citas
│   │   └── historial.js      # Lógica de historial
│   └── images/               # Imágenes del sitio
```

## Componentes

### Contenedores Front-end

#### 1. Navbar
```html
<nav class="navbar">
    <div class="nav-container">
        <div class="logo">
            <i class="fas fa-tooth"></i>
            <h1>Sonrisa Perfecta</h1>
        </div>
        <ul class="nav-menu">
            <!-- Enlaces de navegación -->
        </ul>
    </div>
</nav>
```

#### 2. Hero Section
```html
<header class="header-parallax">
    <div class="header-content">
        <h1>Tu sonrisa es nuestra prioridad</h1>
        <p>Cuidado dental avanzado con tecnología de punta</p>
        <a href="agendar-cita.html" class="cta-button">Agendar cita ahora</a>
    </div>
</header>
```

#### 3. Info Cards
```html
<section class="info-section">
    <div class="container">
        <div class="info-cards">
            <!-- Tarjetas de información -->
        </div>
    </div>
</section>
```

### Componentes Funcionales

#### 1. Formulario de Citas
- Sistema de pasos múltiples
- Validación de campos
- Almacenamiento en localStorage
- Generación de código único

```javascript
function generarCodigoCita() {
    const prefix = "SP-";
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let codigo = prefix;
    
    for (let i = 0; i < 6; i++) {
        codigo += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    
    return codigo;
}
```

#### 2. Sistema de Historial
- Filtrado de citas
- Ordenamiento
- Visualización detallada
- Gestión de estados

```javascript
const citaData = {
    codigo: codigoCita,
    fecha: fecha,
    hora: hora,
    paciente: {
        nombre: nombre,
        cedula: cedula,
        telefono: telefono,
        email: email,
        motivo: motivo
    },
    pago: {
        monto: monto,
        banco: banco,
        telefono: telefonoPago,
        referencia: referencia
    },
    estado: 'Pendiente'
};
```

## Funcionalidades

### 1. Gestión de Citas
- Agendamiento de citas
- Selección de fecha y hora
- Información del paciente
- Proceso de pago
- Generación de código único
- Almacenamiento local

### 2. Historial de Citas
- Visualización de citas
- Filtrado por fecha, estado
- Búsqueda por código o nombre
- Detalles de cita
- Cancelación de citas

### 3. Interfaz Responsiva
- Diseño mobile-first
- Breakpoints:
  - Mobile: < 768px
  - Tablet: 768px - 1024px
  - Desktop: > 1024px

### 4. Efectos y Animaciones
- Parallax en header
- Transiciones suaves
- Hover effects
- Animaciones de carga
- Modal animations

## Almacenamiento de Datos

### Estructura en localStorage
```javascript
// Ejemplo de estructura de datos
{
    citas_dentales: [
        {
            codigo: "SP-1A2B3C",
            fecha: "2024-03-15",
            hora: "10:00",
            paciente: {
                nombre: "Juan Pérez",
                cedula: "V-12345678",
                // ...
            },
            pago: {
                monto: 50,
                banco: "Banesco",
                // ...
            },
            estado: "Pendiente"
        }
    ]
}
```

## Mejores Prácticas Implementadas

1. **Accesibilidad**
   - Uso de etiquetas semánticas
   - Contraste de colores adecuado
   - Textos alternativos en imágenes

2. **Performance**
   - Minificación de recursos
   - Optimización de imágenes
   - Lazy loading

3. **UX/UI**
   - Feedback visual en interacciones
   - Mensajes de confirmación
   - Validación de formularios
   - Diseño intuitivo

4. **Código**
   - Estructura modular
   - Comentarios descriptivos
   - Nombres semánticos
   - Reutilización de componentes 