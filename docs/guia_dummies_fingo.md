# 🏗️ Guía para Dummies: Crea FinGo! Desde Cero (v2026)

¿Quieres replicar el proyecto **FinGo!** y no sabes por dónde empezar? Esta guía te llevará de la mano, desde la primera carpeta hasta tener una aplicación funcional con IA y persistencia de datos.

---

## 1. El Concepto: ¿Qué estamos construyendo?

FinGo! es una aplicación de finanzas personales "Standalone". Esto significa que no necesita servidores en la nube ni instalaciones complejas. Todo funciona con herramientas que ya vienen en tu computadora (Python) y estándares web (HTML, CSS, JavaScript).

---

## 2. Paso 1: Prepara tu Espacio (Estructura de Carpetas)

Un buen proyecto comienza con orden. Crea una carpeta llamada `FinGo` y dentro organiza lo siguiente:

```text
FinGo!/
├── api/             # Lógica de base de datos
├── data/            # Aquí vivirá el archivo de la base de datos (.db)
├── docs/            # Documentación (como esta guía)
├── public/          # Todo lo que el usuario ve (HTML, CSS, JS)
│   └── assets/
│       ├── css/
│       └── js/
├── server.py        # El motor que hace que todo funcione
└── run_fingo.sh     # Un acceso directo para iniciar
```

---

## 3. Paso 2: El Cerebro (La Base de Datos)

Usamos **SQLite**. No necesitas instalar nada; Python ya sabe cómo hablar con SQLite.

- Crea `api/database.py`.
- **Tarea**: Define una función que cree dos tablas: `users` (para el login) y `transactions` (para los gastos).
- _Tip_: Usa tipos de datos simples como `TEXT`, `REAL` (para números) e `INTEGER`.

---

## 4. Paso 3: El Motor (Servidor Web en Python)

No necesitamos frameworks pesados como Django o Flask. Usamos `http.server` de la biblioteca estándar.

- Crea `server.py`.
- **Lo que debe hacer**:
  1. Escuchar peticiones en un puerto (ej. 8000).
  2. Servir los archivos de la carpeta `public`.
  3. Manejar rutas especiales llamadas "API Endpoints" (como `/api/login` o `/api/transactions`).

---

## 5. Paso 4: La Cara de la App (HTML y CSS "Futurista")

Queremos que FinGo! se vea increíble. Usamos una técnica llamada **Glassmorphism** (efecto de cristal).

- **Colores**: Usa fondos oscuros (`#05070a`) y acentos Neón (`#00f2ff` para cian, `#7000ff` para morado).
- **Fuentes**: Usa Google Fonts como _Inter_ y _Orbitron_ (para ese toque tecnológico).
- **HTML**: Crea `index.html` para el login y `dashboard.html` para el panel principal.

---

## 6. Paso 5: La Magia (JavaScript y Fetch API)

Aquí es donde la aplicación "cobra vida".

- **Captura datos**: Usa `document.getElementById` para obtener lo que el usuario escribe.
- **Habla con el servidor**: Usa `fetch()`. Es como enviarle un mensaje de texto al servidor Python diciendo "Oye, guarda este gasto".
- **Actualiza la pantalla**: No recargues la página. Usa JavaScript para añadir filas a una tabla dinámicamente.

---

## 7. Paso 6: El Toque Especial (IA y Bienvenida)

- **Asesor IA**: No es una IA real compleja; es una lógica de JavaScript que analiza si el usuario gasta mucho y le da un consejo predefinido. ¡Parece magia para el usuario!
- **Bienvenida**: Cuando el usuario entra, guarda una "bandera" en `sessionStorage` y muestra un mensaje neón que se cierre solo con `setTimeout()`.

---

## 8. ¡Listo para Despegar!

Para ejecutar tu creación:

1. Abre la terminal en tu carpeta.
2. Escribe: `python3 server.py`.
3. Ve a `http://localhost:8000`.

### 💡 Consejos Finales para "Dummies":

- **No te compliques**: Empieza con un login que diga "Hola" y luego añade la base de datos.
- **Comenta tu código**: Como hicimos en FinGo!, escribe notas para ti mismo en el código.
- **Diseño**: Si se ve bien, el usuario confiará más en la app.

---

_Este documento forma parte de la documentación oficial de replicabilidad del proyecto FinGo! 2026._
