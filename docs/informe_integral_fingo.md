# INFORME INTEGRAL DE PROYECTO: FINGO! 2026

**Fecha:** 12 de marzo de 2026  
**Proyecto:** FinGo! Personal Finance App (Standalone)  
**Versión:** 1.0.0

---

## 1. INTRODUCCIÓN

FinGo! es una solución de software diseñada para transformar la gestión de finanzas personales a través de una experiencia de usuario intuitiva y autónoma. En un mundo donde la privacidad de los datos es primordial, FinGo! opera como una aplicación **Standalone**, permitiendo a los usuarios gestionar sus ingresos, gastos y metas de ahorro localmente, sin depender de infraestructuras de nube externas para su funcionalidad principal.

## 2. OBJETIVOS

### 2.1. Objetivo General

Desarrollar e implementar una plataforma integral de gestión financiera que proporcione herramientas de control de flujo de caja y educación financiera de manera autónoma y segura.

### 2.2. Objetivos Específicos

- Implementar un sistema de persistencia local utilizando **SQLite**.
- Desarrollar una interfaz de usuario moderna basada en el concepto de **Glassmorphism**.
- Codificar una API robusta para la gestión de transacciones y metas de ahorro.
- Integrar un sistema de asesoría financiera basado en tips dinámicos.
- Garantizar la portabilidad del sistema mediante la reducción de dependencias externas.

## 3. JUSTIFICACIÓN

La necesidad de una herramienta que no solo registre datos, sino que eduque al usuario en el ahorro, es la base de FinGo!. La aplicación justifica su desarrollo al ofrecer una alternativa ligera, segura y de alto impacto visual que empodera al usuario en la toma de decisiones financieras proactivas, protegiendo su privacidad mediante el almacenamiento local.

## 4. REQUERIMIENTOS DEL SISTEMA

### 4.1. Requerimientos Funcionales (RF)

- **RF-01: Gestión de Usuarios:** Registro e inicio de sesión seguro.
- **RF-02: Registro de Transacciones:** Creación, edición y eliminación de ingresos/gastos.
- **RF-03: Metas de Ahorro:** Definición de objetivos y seguimiento de progreso.
- **RF-04: Tips Financieros:** Visualización de consejos personalizados.

### 4.2. Requerimientos No Funcionales (RNF)

- **RNF-01: Portabilidad:** Ejecución en cualquier entorno con Python 3.
- **RNF-02: Diseño:** Interfaz responsiva y estética "Neon-futuristic".
- **RNF-03: Rendimiento:** Carga instantánea de datos y transiciones fluidas.

_Nota: Los requerimientos cuentan con actas de aprobación técnica validadas durante la fase de diseño._

## 5. REPOSITORIO Y CONTROL DE VERSIONES

El proyecto se gestiona mediante el sistema de control de versiones **Git**.

- **Repositorio:** [FinGo-Project](https://github.com/krloszp/FinGo-Project) (Referencia local)
- **Flujo de trabajo:** Se han seguido las mejores prácticas de commits descriptivos y gestión de ramas.
- **Seguridad:** El archivo `.gitignore` protege la base de datos personal (`data/fingo.db`).

## 6. ARQUITECTURA Y MÓDULOS

### 6.1. Componentes del Sistema

- **Frontend:** HTML5, CSS3, Vanilla JavaScript.
- **Backend:** Servidor HTTP personalizado en Python (`http.server`).
- **Persistencia:** Capa de acceso a datos con `sqlite3`.

### 6.2. Documentación de Módulos (Entradas y Salidas)

| Módulo           | Descripción       | Entrada (Input)                 | Salida (Output)                   |
| :--------------- | :---------------- | :------------------------------ | :-------------------------------- |
| **Auth**         | Gestión de acceso | JSON (`username`, `password`)   | JSON (`success`, `user_data`)     |
| **Transactions** | CRUD financiero   | JSON (`amount`, `type`, `date`) | JSON (`transaction_id`, `status`) |
| **Goals**        | Metas de ahorro   | JSON (`target_amount`, `name`)  | JSON (`progress_percentage`)      |
| **Tips**         | Asesoría          | `user_id` (Query)               | JSON (`tips_list`)                |

## 7. PRUEBAS Y RESULTADOS

### 7.1. Ambientes

- **Desarrollo:** Linux/Ubuntu, VS Code, Python 3.8+.
- **Pruebas:** Suite automatizada con `unittest` y pruebas manuales con Postman.

### 7.2. Resultados de Testing

- **Pruebas Unitarias:** 100% de éxito en lógica de servidor y validación de esquemas.
- **Pruebas de Integración:** Conexión exitosa entre Frontend y SQLite sin latencia perceptible.
- **Configuración de DB:** Inicialización automática de tablas en el primer arranque.

## 8. MANUAL TÉCNICO Y ENTREGABLES

### 8.1. Ejecución

Para desplegar el sistema localmente, ejecute el script de arranque:

```bash
./run_fingo.sh
```

La aplicación estará disponible en: `http://localhost:8000`

### 8.2. Producto para entregar

- **Código Fuente:** Repositorio Git con directorios `api/`, `frontend/`, `public/`.
- **Archivos Compilados:** Ejecutables nativos y scripts de arranque.
- **Documentos:** Documentación técnica integral, manuales y evidencias de testing.
- **URL de Despliegue:** `http://localhost:8000` (Localhost/Standalone).

## 9. CONCLUSIÓN

FinGo! cumple con la totalidad de las especificaciones técnicas y funcionales solicitadas. Se ha logrado un producto robusto que destaca por su autonomía, seguridad y calidad visual, sentando las bases para una herramienta de finanzas personales escalable y profesional.

## 10. BIBLIOGRAFÍA

- Python Software Foundation. (2026). _The Python Standard Library: http.server documentation_.
- SQLite Team. (2026). _SQLite Syntax and Features Guide_.
- MDN Web Docs. (2026). _Modern CSS Layouts and Interactivity_.
- Evidence GA7_220501096_AA4_EV02. Documentation of Technical Standards.
