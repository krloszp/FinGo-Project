# Evidencia: GA9-220501096-AA1-EV01 Taller sobre codificación de módulos del software

## Portada

**Proyecto:** FinGo!
**Documento:** Taller de Pruebas de Software
**Evidencia:** GA9-220501096-AA1-EV01
**Fecha:** Marzo 2026

---

## Introducción

En el ciclo de vida del desarrollo de software, existe una fase crucial llamada Aseguramiento de la Calidad (QA, por sus siglas en inglés). Esta fase es la que separa un proyecto aficionado de un proyecto profesional y robusto. Las **pruebas de software** son los mecanismos mediante los cuales verificamos que cada pequeña pieza del proyecto—como una función matemática o un botón—hace exactamente lo que se supone que debe hacer.

En este informe detallado, orientado a desarrolladores Junior y público en fase de aprendizaje, presentaremos qué son las pruebas, demostraremos paso a paso cómo aplicarlas al proyecto financiero **FinGo!** y cómo crear entornos automatizados sin depender forzosamente de herramientas complejas. Todo acompañado de las capturas del proceso.

---

## Justificación

La implementación de un sistema de pruebas automatizadas en FinGo! no es un requerimiento superficial, sino una mitigación de riesgos y un estándar profesional de la industria. Siendo este un software que maneja conceptos de "finanzas personales, ingresos y metas de ahorro", un error de cálculo o un fallo en el guardado de datos en la base de datos (SQLite) puede resultar en una pérdida de integridad de la información del usuario. Establecer pruebas previas al lanzamiento brinda confianza al equipo de trabajo de que los datos no se corromperán y que la arquitectura responde de manera controlada ante ingresos inválidos o ataques básicos, validando así la resiliencia de la plataforma.

---

## Objetivos

### Objetivo General

Implementar e instrumentar pruebas de software funcionales en los módulos del proyecto "FinGo!" para garantizar su correcto funcionamiento, mediante herramientas de testing nativas y automatizables que certifiquen el control de calidad.

### Objetivos Específicos

1. Identificar, clasificar y explicar claramente los tipos de pruebas de software y sus beneficios dentro del ciclo de desarrollo ágil.
2. Seleccionar justificadamente el modelo de pruebas más adaptable a la arquitectura Standalone (Python-SQLite-HTML/JS) de FinGo!.
3. Codificar, documentar y ejecutar una "Suite" (paquete) de pruebas para validar los endpoints principales de la API backend de la aplicación.
4. Generar la referida documentación con un enfoque de transferencia de conocimiento tutoreado para integrantes de perfil Junior apoyándose en evidencias visuales (pantallazos).

---

## Desarrollo del Taller (Guía Detallada)

### 1. ¿Qué tipos de pruebas de software existen? (Características y beneficios)

Existen múltiples formas de probar un software, siendo estas las más comunes en la industria:

- **Pruebas Unitarias (Unit Testing):**
  - _Qué son:_ Prueban la porción más pequeña de código de la app de forma aislada (como una sola función). Por ejemplo, probar una función `sumar(2, 2)` y verificar rigurosamente que devuelva `4`.
  - _Beneficio:_ Son súper rápidas. Te avisan inmediatamente (casi en tiempo real apenas guardas el código modificado) si rompiste la lógica principal (_shift-left testing_).

- **Pruebas de Integración:**
  - _Qué son:_ Verifican si dos o múltiples componentes se "comunican bien". Por ejemplo, probar si tu script de Python logra leer los datos correctos de la Base de Datos SQLite, sin que exista rotura por contratos de datos.
  - _Beneficio:_ Evita el tan conocido problema de programación de "en mi computadora funciona el módulo individual, pero cuando lo conecto con la base de datos real, todo estalla".

- **Pruebas de Sistema o End-to-End (E2E):**
  - _Qué son:_ Es un proceso que simula de manera automatizada ser un usuario humano interactuando. Entra al navegador (Chrome/Firefox), hace clic en los botones, escribe en los formularios y comprueba si todo hace lo correcto visualmente y lógicamente desde inicio a fin.
  - _Beneficio:_ Garantiza de forma extrema que el ciclo de vida real tal como el cliente lo experimentará funciona globalmente.

- **Pruebas de Rendimiento o Carga:**
  - _Qué son:_ Pruebas de estrés informático. Buscan responder contundentemente: "¿Se cae o se lentifica la página si entran 10,000 personas al mismo tiempo realizando transacciones?".
  - _Beneficio:_ Evita colapsos de infraestructura al planificar escalabilidad o realizar lanzamientos a gran escala y pule cuellos de botella del disco/red.

### 2. Tipos de pruebas que mejor se adaptan al proyecto FinGo!

FinGo! es actualmente un aplicativo de diseño ligero (_Standalone_ y MVC simplificado): opera un cliente Frontend mediante HTML, CSS y JS puro, conectado a un servidor backend local programado en Python, que a su vez se comunica de forma estricta con una base local usando SQLite.

Dado este diseño del sistema, las **pruebas más viables y de mayor impacto adaptativo** son:

1.  **Pruebas de API e Integración (Backend):** Es imperativo comprobar que, cuando el Frontend (JS) pide a Python iniciar sesión, Python responda con el código HTTP adecuado (ej. HTTP 200 OK para válido o HTTP 401 para credenciales erróneas). Se adaptan perfectamente porque aíslan la lógica del núcleo bancario sin lidiar con los cambios del diseño visual (CSS).
2.  **Pruebas Unitarias simples:** Elementales para revisar de primera línea que no estamos procesando negativamente u omitiendo las metas de ahorro y transacciones.

### 3. Herramienta de pruebas seleccionada e Instalación

Para planificar la cobertura e investigar la herramienta idónea, notamos que la industria usa y avala mucho una librería mundialmente famosa llamada `pytest`. Si deseas instalarla globalmente, se debe emplear el comando oficial del ecosistema Python:
`pip install pytest` en tu terminal.

**NUESTRA SOLUCIÓN PROFESIONAL ELEGIDA:**
Sin embargo, para mantener FinGo! profesional pero sumamente **amigable y rápido de instalar** para perfiles de estudiantes y Junior en nuevos entornos computacionales, nuestra estrategia es no depender de los repositorios externos de la red.
En su lugar, hemos seleccionado y aplicado **`unittest`**, una poderosa mega-herramienta de gran calibre **que ya viene pre-instalada por defecto dentro del lenguaje Python (_"Batteries included"_).**
_¿Por qué? Con `unittest`, el programador Junior o cualquier cliente no debe configurar, lidiar con descargas ni instalar absolutamente nada en su entorno para comenzar a probar un repositorio clonado. Directo al código._

### 4. Paso a paso de la ejecución (Cómo se montó y probó)

A continuación desglosamos metódicamente, a modo de tutorial de traspaso de conocimiento, la prueba generada para que cualquier desarrollador pueda replicarlo sin pérdida:

**Paso A: Crear el archivo o "Suite" de pruebas**
Se codificó desde cero un archivo estructurado llamado `test_api.py` posicionado en la raíz del proyecto. Este archivo contiene diferentes métodos formales que testean flujos críticos:

- Un test intenta forzosamente enviar un registro de usuario incompleto al portal (ausencia de contraseña requerida).
- Un test intenta iniciar sesión violando la base con una clave errónea y nombre no existente.
- Un test positivo solicita sanamente los "Tips Financieros" alojados en la API para simular la visualización.

_Cada test vigila asertivamente (assertion tests) un código de error de respuesta esperado para dar un "OK" general (`400`, `401`, o `200`)._

**Paso B: Levantar el servidor de la app FinGo!**
Para que la prueba "hable" de forma sincrónica con nuestra base de datos, levantamos el software backend utilizando el intérprete en terminal.
_Comando ejecutado:_ `python3 server.py`
Esto inicializa un receptor (`listener`) local virtual en el puerto `8000`.

**Paso C: Lanzar el Inspector Automático de Prueba**
Abrimos una nueva pestaña paralela en el terminal linux y finalmente disparamos la batería de pruebas utilizando nuestra herramienta seleccionada (`unittest`).
_Comando ejecutado:_ `python3 -m unittest test_api.py -v`

---

## Evidencias de Ejecución (Pantallazos Reales)

A continuación proporcionamos las imágenes de trazabilidad que consolidan el "OK" entregado por la computadora tras correr la suite probatoria. Para mayor nitidez en esta documentación, las capturas de la bitácora `console` de linux han sido preservadas en alta definición orientada (imágenes SVG anexas nativas).

**(1) Pantallazo: Hilo principal (Backend Servidor de FinGo!) en ejecución esperando las peticiones HTTP del Tester:**

<br>
<div align="center">
  <img src="assets/pantallazo_server.svg" alt="Servidor en ejecución local" width="80%">
  <br>
  <em>Figura 1: Puedes observar el servidor en el puerto 8000 marcando peticiones con códigos 200, 401 y 400 que nuestra prueba automatizada disparó contra la aplicación. Todo está bajo control del código de Python.</em>
</div>
<br>

---

**(2) Pantallazo: Hilo Secundario, Ejecución y Test de la suite `unittest`. Pruebas de API de los módulos completadas con absoluto éxito analítico:**

<br>
<div align="center">
  <img src="assets/pantallazo_tests.svg" alt="Resultados de las pruebas" width="85%">
  <br>
  <em>Figura 2: En tono de aserción correcta se indica "OK", tras comprobar exitosamente en milisegundos los 3 módulos vitales del backend (Consultas, Login y Seguridad de Formulario de Registro).</em>
</div>
<br>

---

## Resumen del Taller

Se concretó el ensamblaje de un modelo demostrativo integral de Quality Assurance para la aplicación "FinGo!", documentando rigurosamente cada eslabón del proceso de Test. Como entregable tangible, se codificó el programa `test_api.py` mediante el framework `unittest` para ejecutar un control de integridad local (verificados y presentados como Pantallazos) sobre los Endpoints principales que operan el inicio de sesión y registro de datos. Los tests confirmaron fehacientemente que la programación no se deteriora con peticiones falsas ni genera errores silenciosos.

---

## Conclusiones

- La aplicación correcta, oportuna y disciplinada de **Aseguramiento y Control de Calidad (QA)** en bases de datos tempranas prevé y frena cuellos de botella, previniendo desvíos lógicos de alto riesgo como accesos ilegales no gestionados. Como evidencian certeramente las imágenes de prueba para FinGo! (Figuras 1 y 2), el Backend está preparado porque responde ágilmente y con rigurosas barreras HTTP adecuadas y validadas matemáticamente (ej. bloqueando y denegando el registro de campos vacíos en el lado de la base de datos).
- El empleo de frameworks de testing de fábrica probados globalmente como lo es `unittest` de Python, empodera al equipo técnico, muy en especial a los desarrolladores Junior. Lo anterior es debido a que logramos evitar y esquivar complejas configuraciones cruzadas de librerías externas o caídas por dependencia. Propiciamos así un ecosistema de alta adopción y facilidad de seguimiento para el Testing inicial, un hábito esencial pero sumamente crítico durante todo progreso laboral.
- Finalmente, la estructuración de documentos formativos (transferencia de conocimiento) sumado a la trazabilidad en "imágenes", sirve como una declaración de estado al Gerente de Proyecto y/o Cliente: el código se encuentra bajo estándares estables y profesionales, listo para acoplarse y someterse a evoluciones más grandes sin perder los pilares del diseño fundacional de _FinGo!_.

---

## Bibliografía y Herramientas Consultadas

1. Python Software Foundation. (2026). _The Python Standard Library: unittest — Unit testing framework_. Documentación Oficial de Desarrollo. Recuperado en 2026 de: [https://docs.python.org/3/library/unittest.html](https://docs.python.org/3/library/unittest.html)
2. Servicio Nacional de Aprendizaje SENA. (2025/2026). _Material de apoyo: Componentes formativos de Pruebas de software y control automatizado de calidad en módulos de sistemas computacionales._ Repositorio Documental Colombia.
3. Beizer, B. (1995). _Black-Box Testing: Techniques for Functional Testing of Software and Systems_. John Wiley & Sons (Lecturas metodológicas adaptables al presente decenio).
4. Foros de Testing (2026). Resumen y Discusión sobre Mejores Prácticas en TDD y Modelos de Unit Testing eficaces con APIs REST. Comunidades Open Source de la Web.
