INFORME TÉCNICO DE DESARROLLO: FINGO! 2026

INTRODUCCIÓN
En la era digital actual, la gestión eficiente de las finanzas personales es fundamental para la estabilidad económica individual. FinGo! surge como una solución tecnológica diseñada para simplificar el seguimiento de ingresos y gastos mediante una interfaz moderna y un motor de datos robusto. El presente informe detalla el proceso de ingeniería, desde el levantamiento de requerimientos hasta la implementación final, destacando el uso de tecnologías portátiles como Python y SQLite para garantizar un despliegue sin errores en entornos locales.

Este documento detalla el ciclo de vida de desarrollo de software (SDLC) aplicado para la construcción de la aplicación de finanzas personales FinGo!.

1. PLAN DE TRABAJO E INFORME TÉCNICO

El proyecto se dividió en tres fases principales:

- Fase 1: Diseño UI/UX: Creación de una interfaz futurista (Glassmorphism) con animaciones CSS.
- Fase 2: Implementación Backend: Desarrollo de un servidor ligero en Python 3 y base de datos SQLite.
- Fase 3: Integración CRUD: Conexión de la interfaz con la base de datos para operaciones de creación, lectura, actualización y eliminación.

Tecnología Seleccionada:

- Frontend: HTML5 Semántico, CSS3 Moderno, JavaScript (Vanilla ES6).
- Backend: Python 3 (Biblioteca http.server para mayor portabilidad).
- Base de Datos: SQLite (Base de datos relacional integrada en archivo).

2. ARTEFACTOS DEL CICLO DE SOFTWARE

A. Diagrama de Casos de Uso
Describe cómo interactúa el usuario con las funcionalidades principales.

(Actores y Acciones)
Usuario -> Iniciar Sesión
Usuario -> Registrar Movimiento
Usuario -> Ver Historial
Usuario -> Editar Transacción
Usuario -> Eliminar Transacción
Usuario -> Recibir Tips de IA

B. Diagrama de Clases (Arquitectura)
Representa la estructura de datos y el flujo de la aplicación.

Clase Usuario: ID, Nombre de usuario, Clave, Nombre completo.
Clase Transacción: ID, Usuario_ID, Descripción, Monto, Tipo, Fecha.
Clase Base de Datos: Métodos para conectar e inicializar.

C. Historias de Usuario
ID: HU-01 | Historia: Como usuario, quiero iniciar sesión para acceder a mis datos financieros de forma segura. | Prioridad: Alta
ID: HU-02 | Historia: Como usuario, quiero registrar ingresos y gastos para llevar un control de mi dinero. | Prioridad: Alta
ID: HU-03 | Historia: Como usuario, quiero editar movimientos existentes para corregir errores. | Prioridad: Media
ID: HU-04 | Historia: Como usuario, quiero eliminar registros para limpiar mi historial si es necesario. | Prioridad: Baja
ID: HU-05 | Historia: Como usuario, quiero recibir consejos automáticos basados en mis gastos. | Prioridad: Media

3. DISEÑOS Y PROTOTIPOS

Se implementó un diseño de alta fidelidad basado en:

- Estética: Neon-futuristic / Glassmorphism.
- Micro-interacciones: Animaciones de entrada (fade-in) y cambios de estado en botones (hover effects).
- Responsividad: Diseño adaptable para desktop y dispositivos móviles.

4. IMPLEMENTACIÓN DE FORMULARIOS HTML

Para la creación de formularios en este proyecto, se utiliza el estándar de HTML5. El código base para registrar una transacción es el siguiente:

<form id="transaction-form" class="transaction-form">
  <div class="input-group">
    <label>Tipo</label>
    <select id="t-type">
      <option value="income">Ingreso</option>
      <option value="expense">Gasto</option>
    </select>
  </div>

  <div class="input-group">
    <label>Concepto</label>
    <input type="text" id="t-desc" placeholder="Ej. Pago de nómina" required />
  </div>

  <div class="input-group">
    <label>Monto ($)</label>
    <input type="number" id="edit-amount" step="0.01" required />
  </div>

<button type="submit" class="neon-button">Registrar</button>

</form>

Explicación Técnica:

- form: Contenedor principal.
- label: Mejora la accesibilidad y UX.
- id: Permite a JavaScript capturar los datos para enviarlos a la API mediante fetch.
- required: Atributo de validación nativa antes del envío.

5. CONCLUSIÓN
   El desarrollo de FinGo! demuestra que la combinación de un diseño visual impactante con una arquitectura backend simplificada es clave para el éxito de herramientas de productividad personal. Al migrar de una infraestructura dependiente de servidores externos (como XAMPP/MySQL) a una solución nativa basada en Python y SQLite, se logró eliminar la fricción técnica, proporcionando al usuario una herramienta lista para usar (ready-to-run). Este proyecto sienta las bases para futuras expansiones, como la integración de análisis predictivo y visualización avanzada de datos.

6. BIBLIOGRAFÍA

- Doc. Python 3: "Custom HTTP Handlers and SocketServer". docs.python.org
- SQLite Project: "SQL as Understood by SQLite". sqlite.org
- MDN Web Docs: "Using the Fetch API". developer.mozilla.org
- W3Schools: "CSS Typography and Glassmorphism effects". w3schools.com
