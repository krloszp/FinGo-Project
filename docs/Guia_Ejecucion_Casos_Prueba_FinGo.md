# Guía de Ejecución de Casos de Prueba - FinGo! 🎬 + 🤖 Automatización

Esta guía está diseñada para que puedas ejecutar manualmente las pruebas de software de la aplicación FinGo! y grabar tu pantalla para las **Evidencias**, e incluye una guía completa de cómo usar **Selenium IDE** para que el navegador ejecute las pruebas por sí solo de forma automatizada.

---

## 🤖 PARTE 1: Guía de la Herramienta de Automatización (Selenium IDE)

Para darle un alto nivel a tus pruebas y video, usaremos **Selenium IDE**, una extensión de navegador gratuita que "graba" tus clics y luego "reproduce" el caso de prueba solo, simulando ser un usuario humano. ¡Es perfecto para grabar la evidencia!

### Paso 1: Instalación de Selenium IDE

1. Abre tu navegador Google Chrome o Microsoft Edge.
2. Ve a la tienda de extensiones web y busca **"Selenium IDE"** (o entra a [selenium.dev/selenium-ide/](https://www.selenium.dev/selenium-ide/)).
3. Haz clic en **Añadir a Chrome** (o Añadir a Edge).
4. Verás el ícono de las letras "Se" en la barra de extensiones de tu navegador.

### Paso 2: Creación del Proyecto de Pruebas

1. Abre la extensión Selenium IDE haciendo clic en su ícono.
2. Selecciona la opción: **"Record a new test in a new project"** (Grabar una nueva prueba en un nuevo proyecto).
3. Nombra tu proyecto: `Pruebas_FinGo` y haz clic en OK.
4. Te pedirá la **Base URL** (URL base). Pega la dirección donde corre tu aplicación (Ejemplo: `http://localhost:5000` si es el servidor Python, o la ruta de tu archivo `C:/.../index.html`).
5. Haz clic en **Start Recording** (Iniciar grabación).

### Paso 3: Grabación de los Casos (Ejemplo CP-003: Login)

1. Al darle a grabar, se abrirá una ventana de Chrome controlada por Selenium. En la esquina inferior derecha verás el mensaje "Selenium IDE is recording...".
2. **Realiza las acciones manualmente por una única vez:**
   - Escribe el correo en el campo correspondiente.
   - Escribe la contraseña.
   - Haz clic en el botón "Iniciar Sesión".
3. Cuando estés en el Dashboard, vuelve a la ventana de Selenium IDE y presiona el botón rojo **Stop recording** (Detener grabación).
4. Nombra el test como `CP-003_Login_Exitoso`.
5. Verás una lista de comandos (click, type, etc.) que Selenium detectó y guardó.

### Paso 4: ¡Validación Automatizada para tu Video!

1. Prepara tu programa de grabación de pantalla (Ej. OBS Studio, Windows+G).
2. Pon a grabar la pantalla completa.
3. En la ventana de Selenium IDE, selecciona tu prueba guardada y haz clic en el botón **"Run current test"** (Reproducir el test actual ▶️).
4. **¡SUELTA EL MOUSE!** Verás cómo repentinamente se abre una ventana del navegador, se escriben solas las credenciales, y se inicia sesión a la velocidad de la luz.
5. Si todo es correcto, en Selenium IDE los comandos se pondrán de color **VERDE** indicando que la prueba fue "Aprobada". (Graba este color verde como evidencia).

---

## 📸 PARTE 2: Ejecución de Casos de Prueba (Manual o Selenium)

Ya sea que lo hagas tú manualmente con el mouse, o pongas a reproducirlo con Selenium IDE, estos son los momentos clave donde debes pausar el video o tomar la captura para tus artefactos de prueba diseñados previamente:

### 📌 CP-001: Registro de usuario exitoso

**Objetivo del video:** Mostrar que un usuario puede crear una cuenta nueva.

- **Acciones:** Entrar a registrarse, llenar los datos completos (Nombre, Correo, Contraseña), hacer clic en enviar.
- **📸 Momento de Evidencia:** Toma la captura (o marca en el video) el instante en el que aparezca el mensaje de éxito o cuando el sistema redirija automáticamente al Login. Si usas Selenium IDE, graba la pantalla completa mostrando el test en verde.

### 📌 CP-002: Registro con datos incompletos

**Objetivo del video:** Demostrar que el sistema bloquea el registro si falta un dato.

- **Acciones:** Dejar el correo o contraseña vacíos e intentar registrarse.
- **📸 Momento de Evidencia:** Toma captura cuando el navegador muestre la alerta emergente _"Por favor, rellenar este campo"_ o el marco rojo del HTML5.

### 📌 CP-003: Inicio de sesión exitoso

**Objetivo del video:** Evidenciar el acceso correcto al Dashboard.

- **Acciones:** Ingresar correo y clave válidos, presionar Iniciar.
- **📸 Momento de Evidencia:** Apenas cargue el Dashboard principal, haz una captura que muestre el balance en cero.

### 📌 CP-004: Inicio de sesión fallido

**Objetivo del video:** Mostrar el rechazo de intrusos.

- **Acciones:** Ingresar una contraseña deliberadamente equivocada e intentar entrar.
- **📸 Momento de Evidencia:** Captura el cuadro de diálogo rojo o alerta de Windows que diga _"Credenciales incorrectas"_ o _"Usuario no encontrado"_.

### 📌 CP-005: Agregar nuevo ingreso (Transacción)

**Objetivo del video:** Comprobar la suma de dinero.

- **Acciones:** Estando en el Dashboard, agregar un ingreso (ej. Salario de $5000), dar clic a agregar.
- **📸 Momento de Evidencia:** Graba el segundo exacto donde el cuadro de "Balance Total" pasa de $0 a $5000 instantáneamente.

### 📌 CP-006: Agregar nuevo gasto

**Objetivo del video:** Comprobar la resta de dinero.

- **Acciones:** Agregar un egreso/gasto (ej. Comida de $1500), dar clic a agregar.
- **📸 Momento de Evidencia:** Muestra cómo el balance se reduce (ej. de $5000 a $3500) y cómo el gasto aparece pintado de color distinto/rojo en el historial inferior.

### 📌 CP-007: Prevención de Inyección SQL

**Objetivo del video:** Demostrar seguridad del formulario.

- **Acciones:** En el inicio de sesión, teclear exactamente `' OR '1'='1` en el campo del correo y tratar de entrar.
- **📸 Momento de Evidencia:** Capturar cómo no entra al sistema y rechaza las credenciales. Esto constata seguridad del backend frente a atacantes básicos.

---

**💡 Tip Profesional:** Para tu video de entrega, haz una pequeña introducción con tu voz. Luego, abre Selenium IDE, presiona "Play" y deja que la herramienta haga todo el trabajo. Esto impactará muy positivamente a tus evaluadores.
