# Casos de Prueba - Proyecto FinGo!

En este documento se detallan los casos de prueba diseñados para la solución de software **FinGo!**. Se ha definido el entorno donde se ejecutarán y los formatos con la estructura solicitada para probar la funcionalidad principal de la plataforma.

## Entorno de Pruebas General

- **Ambiente o entorno de prueba:** Versión web (Front-end HTML5/CSS3/JS, Back-end Python SQLite). Sistemas Operativos recomendados: Windows 10/11, macOS, o Linux. Navegadores: Google Chrome, Mozilla Firefox o Microsoft Edge. Servidor Local: Python Localhost.
- **Herramienta utilizada:** Pruebas Manuales (apoyadas por herramientas de revelado de DOM del navegador) y/o automatización con **Selenium WebDriver**.

---

## Caso de Prueba 001 - Registro de usuario exitoso

- **Nombre del proyecto:** FinGo!
- **Nombre del caso de prueba:** Registro de usuario exitoso
- **Fecha de revisión:** 25/03/2026
- **Descripción del caso de prueba:** Prueba funcional ejecutada de manera manual para verificar que un usuario nuevo puede registrarse en la plataforma llenando de manera exitosa todos los campos requeridos en el registro.
- **Ambiente o entorno de prueba:** Navegador Web, Localhost (Python server).
- **Herramienta utilizada:** Pruebas Manuales
- **Autor del caso de prueba:** Analista QA
- **Número de caso:** 001
- **Salida esperada:** El sistema inserta un nuevo registro en la base de datos y redirige a la pantalla de inicio de sesión con una alerta de éxito.
- **Salida obtenida:** _[Por definir tras la ejecución]_
- **Resultado:** _En seguimiento / Por ejecutar_
- **Seguimiento:** N/A
- **Severidad:** N/A
- **Evidencia:** Captura de pantalla del script de registro exitoso y visibilidad en BD.
- **Firma de aprobación:** ************\_\_\_************

---

## Caso de Prueba 002 - Registro con datos incompletos

- **Nombre del proyecto:** FinGo!
- **Nombre del caso de prueba:** Registro con datos incompletos
- **Fecha de revisión:** 25/03/2026
- **Descripción del caso de prueba:** Prueba de validación de frontend para asegurar que el sistema (formulario) no permite enviar datos si faltan campos obligatorios.
- **Ambiente o entorno de prueba:** Navegador Web.
- **Herramienta utilizada:** Pruebas Manuales
- **Autor del caso de prueba:** Analista QA
- **Número de caso:** 002
- **Salida esperada:** El navegador despliega alertas de validación (HTML5) en los campos obligatorios vacíos y no realiza petición al servidor.
- **Salida obtenida:** _[Por definir]_
- **Resultado:** _En seguimiento / Por ejecutar_
- **Seguimiento:** N/A
- **Severidad:** N/A
- **Evidencia:** Fotografía/captura de la alerta en el formulario web.
- **Firma de aprobación:** ************\_\_\_************

---

## Caso de Prueba 003 - Inicio de sesión exitoso

- **Nombre del proyecto:** FinGo!
- **Nombre del caso de prueba:** Inicio de sesión exitoso
- **Fecha de revisión:** 25/03/2026
- **Descripción del caso de prueba:** Prueba funcional orientada a verificar que un usuario que ya cuenta con credenciales registradas puede acceder sin problemas a su panel de control (Dashboard).
- **Ambiente o entorno de prueba:** Navegador Web, Localhost.
- **Herramienta utilizada:** Pruebas Manuales
- **Autor del caso de prueba:** Analista QA
- **Número de caso:** 003
- **Salida esperada:** El sistema valida correctamente las credenciales contra la BD y carga exitosamente el Dashboard personal, mostrando el balance cero inicialmente.
- **Salida obtenida:** _[Por definir]_
- **Resultado:** _En seguimiento / Por ejecutar_
- **Seguimiento:** N/A
- **Severidad:** N/A
- **Evidencia:** Pantallazo del Dashboard cargado y funcional.
- **Firma de aprobación:** ************\_\_\_************

---

## Caso de Prueba 004 - Inicio de sesión fallido

- **Nombre del proyecto:** FinGo!
- **Nombre del caso de prueba:** Inicio de sesión fallido por credenciales inválidas
- **Fecha de revisión:** 25/03/2026
- **Descripción del caso de prueba:** Prueba funcional y de validación que constata la imposibilidad de acceder al software si el usuario se equivoca en la contraseña o el correo ingresados.
- **Ambiente o entorno de prueba:** Navegador Web, Localhost.
- **Herramienta utilizada:** Pruebas Manuales
- **Autor del caso de prueba:** Analista QA
- **Número de caso:** 004
- **Salida esperada:** El sistema deniega el acceso y lanza una notificación visual emergente que notifique al usuario 'Credenciales incorrectas'.
- **Salida obtenida:** _[Por definir]_
- **Resultado:** _En seguimiento / Por ejecutar_
- **Seguimiento:** N/A
- **Severidad:** N/A
- **Evidencia:** Captura de la alerta generada por la interfaz donde se rechaza el inicio.
- **Firma de aprobación:** ************\_\_\_************

---

## Caso de Prueba 005 - Agregar un ingreso económico

- **Nombre del proyecto:** FinGo!
- **Nombre del caso de prueba:** Agregar nuevo ingreso asociado al usuario
- **Fecha de revisión:** 25/03/2026
- **Descripción del caso de prueba:** Prueba de funcionamiento operativo de la solución que constata si al registrar un ingreso (ej. Sueldo) este se sincroniza en vivo en el panel.
- **Ambiente o entorno de prueba:** Navegador Web, Dashboard local.
- **Herramienta utilizada:** WebLoad o Pruebas Manuales
- **Autor del caso de prueba:** Analista QA
- **Número de caso:** 005
- **Salida esperada:** El registro se añade a la tabla de historiales inferior y el componente de la tarjeta visual (Total Balance) ve incrementado su valor neto.
- **Salida obtenida:** _[Por definir]_
- **Resultado:** _En seguimiento / Por ejecutar_
- **Seguimiento:** N/A
- **Severidad:** N/A
- **Evidencia:** Comparativa en pantallazos del balance previo vs balance nuevo con el registro.
- **Firma de aprobación:** ************\_\_\_************

---

## Caso de Prueba 006 - Agregar un egreso / gasto

- **Nombre del proyecto:** FinGo!
- **Nombre del caso de prueba:** Agregar nuevo gasto y disminución de balance
- **Fecha de revisión:** 25/03/2026
- **Descripción del caso de prueba:** Prueba de estrés y uso real sobre el ingreso de retiros de dinero; evalúa la correcta actualización matemática en pantalla y BD.
- **Ambiente o entorno de prueba:** Navegador Web, Localhost.
- **Herramienta utilizada:** Pruebas Manuales.
- **Autor del caso de prueba:** Analista QA
- **Número de caso:** 006
- **Salida esperada:** Disminución en el saldo acumulado total visible tras restar el valor del gasto recién insertado en sistema web.
- **Salida obtenida:** _[Por definir]_
- **Resultado:** _En seguimiento / Por ejecutar_
- **Seguimiento:** N/A
- **Severidad:** N/A
- **Evidencia:** Vista del historial de gastos visualizando el valor deducido del consolidado.
- **Firma de aprobación:** ************\_\_\_************

---

## Caso de Prueba 007 - Validación de seguridad de formulario

- **Nombre del proyecto:** FinGo!
- **Nombre del caso de prueba:** Prevención de Inyección SQL en Login
- **Fecha de revisión:** 25/03/2026
- **Descripción del caso de prueba:** Prueba orientada a ciberseguridad para vulnerar y observar cómo reacciona la validación ante el ingreso de secuencias maliciosas (`' OR '1'='1`).
- **Ambiente o entorno de prueba:** Navegador Web, Back-end interactuando con SQLite.
- **Herramienta utilizada:** Pruebas Manuales (OWASP).
- **Autor del caso de prueba:** Analista QA
- **Número de caso:** 007
- **Salida esperada:** La consulta a la base de datos procesa el valor en bruto por seguridad y no reconoce el usuario, arrojando 'Credenciales incorrectas'.
- **Salida obtenida:** _[Por definir]_
- **Resultado:** _En seguimiento / Por ejecutar_
- **Seguimiento:** N/A
- **Severidad:** N/A
- **Evidencia:** Error controlado en el formulario al usar strings de inyección habituales.
- **Firma de aprobación:** ************\_\_\_************
