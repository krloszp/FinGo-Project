# Plan de Pruebas de Software - FinGo!

**Evidencia:** GA9-220501096-AA1-EV02 - Realiza plan pruebas de software
**Proyecto:** FinGo!
**Fecha:** 22 de Marzo de 2026

---

## 1. Introducción

El presente documento define el Plan de Pruebas de Software para la aplicación de finanzas personales "FinGo!". Las pruebas de software son un componente vital en el ciclo de vida del desarrollo, destinadas a evaluar la calidad, funcionalidad y fiabilidad del sistema antes de su liberación final. FinGo! es una aplicación compuesta por un backend en Python con SQLite, una interfaz web (HTML, CSS, JS) y una versión móvil para Android. Este plan detalla las estrategias, los recursos, el cronograma y los artefactos necesarios para certificar que todas las funcionalidades operan según lo esperado.

## 2. Objetivos

### 2.1 Objetivo General

Diseñar y establecer un plan integral de pruebas de software para la aplicación FinGo! que asegure la correcta ejecución de sus funcionalidades, identificando y mitigando posibles defectos para garantizar una experiencia de usuario óptima y segura.

### 2.2 Objetivos Específicos

- Definir los requerimientos de pruebas alineados con las funcionalidades del sistema (Autenticación, Gestión de Transacciones, Metas de Ahorro y Consejos).
- Establecer la estrategia, los entornos y las herramientas necesarias para la ejecución de pruebas manuales y automatizadas.
- Diseñar los instrumentos y formatos para el registro estructurado de casos de prueba y reporte de incidencias (bugs).
- Identificar los riesgos asociados al proceso de validación y proponer planes de contingencia.

## 3. Justificación

La implementación de un plan de pruebas para FinGo! es indispensable debido a la naturaleza de la aplicación: el manejo de datos financieros personales. Un error en el cálculo de transacciones, una falla de seguridad en la autenticación o una inconsistencia en la base de datos pueden resultar en la pérdida de confianza por parte del usuario. Una planificación estructurada de pruebas garantiza que se abarquen todos los flujos críticos del negocio, optimizando los tiempos de detección de errores, reduciendo los costos de mantenimiento y mejorando la mantenibilidad del código a futuro.

## 4. Análisis de los Requerimientos de Software

Los requerimientos del sistema evaluados para estas pruebas incluyen:

- **Requerimientos Funcionales:**
  - El sistema debe permitir el registro y autenticación segura de usuarios.
  - El sistema debe registrar, listar, actualizar y eliminar gastos e ingresos (Transacciones).
  - El sistema debe gestionar las metas de ahorro de cada usuario.
  - El sistema debe proporcionar consejos financieros automatizados.
- **Requerimientos No Funcionales:**
  - El backend debe responder rápidamente a través de una API REST (Python Server).
  - La interfaz (tanto web como Android) debe ser responsiva y estética (Glassmorphism).
  - La persistencia de datos debe estar garantizada de forma local (SQLite).

## 5. Alcance de las Pruebas (Funcionalidades)

### 5.1 Funcionalidades Existentes a Probar

- **Módulo de Autenticación:**
  - Registro de usuarios nuevos validando unicidad de `username`.
  - Inicio de sesión (Login) con contraseñas correctas e incorrectas.
- **Módulo de Finanzas (Transacciones):**
  - Creación de transacciones (Ingreso/Gasto).
  - Listado de transacciones por usuario.

### 5.2 Funcionalidades Nuevas a Probar

- **Módulo de Transacciones (Operaciones Avanzadas):**
  - Edición (Actualización) del monto o descripción de transacciones existentes.
  - Eliminación de transacciones.
- **Módulo de Metas de Ahorro:**
  - Registro de una nueva meta de ahorro (meta, monto objetivo, fecha límite).
  - Visualización del progreso de la meta.
- **Módulo de Consejos:**
  - Obtención y visualización de consejos financieros correctos (`/api/tips`).
- **Plataforma Móvil (Android):**
  - Consistencia de la UI/UX en la aplicación compilada (FingoApp).

## 6. Estrategia y Criterios para Realizar las Pruebas

### 6.1 Estrategia de Pruebas

La estrategia adoptada será un enfoque mixto:

1.  **Pruebas Unitarias y de API (Automatizadas):** Utilizando el script `tests/test_api.py` para validar los endpoints del backend (`/api/register`, `/api/login`, `/api/transactions`) sin dependencia de la UI.
2.  **Pruebas de Componentes (Automatizadas/Manuales):** Evaluando las peticiones a la API utilizando herramientas como Postman.
3.  **Pruebas End-to-End (Manuales):** Navegando a través de la interfaz Web y la app de Android para comprobar flujos completos (ej. Login -> Registrar Gasto -> Ver Historial).

### 6.2 Criterios de Aceptación y Rechazo

- **Criterio de Aceptación:** Una funcionalidad se considera "Aprobada" si ejecuta el 100% de sus flujos felices previstos sin errores y maneja las excepciones (ej. datos faltantes) sin que el sistema colapse. Los tests unitarios deben pasar al 100%.
- **Criterio de Rechazo / Suspensión:** El proceso de pruebas se detendrá si un "Blocker" es detectado (ej. Servidor Python no inicia, fallo crítico de conexión a la base de datos).

## 7. Entornos de Trabajo Requeridos (Software y Hardware)

### 7.1 Requisitos de Hardware

- Computadora de desarrollo (Min. 8GB RAM, procesador multi-núcleo).
- Dispositivo móvil Android (físico) y/o Emulador Android.

### 7.2 Requisitos de Software

- **Servidor Backend:** Python 3.x, SQLite3.
- **Frontend Web:** Navegador Moderno (Chrome, Firefox, Safari).
- **Desarrollo Móvil:** Android Studio, Gradle.
- **Herramientas de Testing:** Postman (pruebas de API REST), `unittest` (librería estándar de Python).

## 8. Metodología, Procedimientos, Cronograma y Planificación

### 8.1 Metodología

Se utilizará una metodología ágil orientada a la verificación continua, realizando "Testing Sprints" focales por componente.

### 8.2 Procedimientos

1.  **Preparación:** Iniciar el servidor local de prueba (`python3 server.py`). Inicializar una base de datos de prueba limpia.
2.  **Ejecución API:** Correr script `test_api.py` y verificar resultados en consola.
3.  **Ejecución Postman:** Ejecutar la colección de Postman contra `/api/*`.
4.  **Ejecución UI:** Abrir `index.html` en el navegador y FingoApp en Android Studio. Ejecutar casos manuales.
5.  **Reporte:** Documentar los resultados y registrar los "Bugs" en la plantilla de artefactos.

### 8.3 Cronograma

| Etapa | Actividad                                     | Tiempo Estimado |
| :---- | :-------------------------------------------- | :-------------- |
| 1     | Revisión y setup del entorno de testing       | 1 Día           |
| 2     | Ejecución de Pruebas Unitarias Backend y API  | 1 Día           |
| 3     | Pruebas de Integración (Postman)              | 1 Día           |
| 4     | Pruebas Manuales Funcionales Web y Android    | 2 Días          |
| 5     | Documentación de resultados y reporte de Bugs | 1 Día           |

## 9. Diseño de Artefactos / Instrumentos de Registro

Se utilizará el siguiente formato tabular clásico para el registro de los Casos de Prueba (Test Cases) y Defectos (Bugs):

**Formato Caso de Prueba (Test Case):**
| ID Caso | Módulo | Descripción | Precondiciones | Pasos a Ejecutar | Resultado Esperado | Resultado Obtenido | Estado (Pass/Fail) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| TC-01 | Auth | Login inválido | Usuario no existe | 1. Ir a login <br> 2. Llenar usuario erróneo <br> 3. Click Login | Mensaje de "Error de credenciales", HTTP 401 | ********\_\_******** | [ ] Pass [ ] Fail |

**Formato Reporte de Bug:**
| ID Defecto | ID Caso Asociado | Gravedad (Alta/Media/Baja) | Descripción del Error | Pasos para Reproducir | Evidencia (Capturas) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| BUG-01 | TC-01 | Alta | Servidor crashea al fallar login | ... | [Link a imagen] |

## 10. Utilidades o Herramientas para Implementar las Pruebas

- **Librería `unittest`:** Para estructurar y ejecutar los tests de Python construidos en `tests/test_api.py`.
- **Postman:** Para verificar detalladamente el cuerpo (JSON) de las peticiones HTTP (GET, POST) a los endpoints y examinar cabeceras.
- **Git / GitHub CI:** (Opcional) Para integrar los tests en un pipeline.
- **Android Studio Profiler:** Para medir el rendimiento en memoria de la apk `FingoApp`.

## 11. Identificación de Riesgos y Contingencias

| Riesgo Identificado                                                           | Probabilidad | Impacto | Plan de Contingencia / Mitigación                                                                        |
| :---------------------------------------------------------------------------- | :----------- | :------ | :------------------------------------------------------------------------------------------------------- |
| La base de datos local SQLite se bloquea (Lock) durante pruebas concurrentes. | Media        | Alto    | Implementar conexiones aisladas en el script de tests. Reiniciar el servicio de ser necesario.           |
| Incompatibilidad de rutas relativas al probar la versión nativa de Android.   | Alta         | Alta    | Validar uso de _assets_ y _JavaScript Interfaces_ locales en el `WebView` de Android y configurar mocks. |
| Retraso en el cronograma por aparición de Bugs Críticos.                      | Media        | Medio   | Reasignar prioridades para solucionar solo los fallos de flujo principal ("Happy Paths").                |

## 12. Conclusiones

La planificación sistemática de las pruebas de FinGo! expuesta en este documento garantiza que las evaluaciones no se realicen de manera improvisada, sino que cubran metódicamente los requisitos establecidos (backend, web y app). Establecer de antemano el alcance, los formatos de captura, y contemplar las posibles fallas proporciona a los desarrolladores un camino claro hacia la estabilización de la plataforma. La correcta ejecución de este plan será una garantía sólida del buen comportamiento del proyecto ante el usuario final.

## 13. Bibliografía

- SENA. (2026). Material de formación: "Las pruebas de software".
- Sommerville, I. (2011). _Ingeniería de software_ (9a ed.). Pearson Educación.
- Documentación Oficial de Python 3: `unittest` framework. (https://docs.python.org/3/library/unittest.html)
- Documentación Oficial de Postman (https://learning.postman.com/docs/getting-started/introduction/)
