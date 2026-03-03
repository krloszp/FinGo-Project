# Informe de Construcción de API y Sistema de Autenticación - FinGo!

## 1. Introducción

El presente informe documenta el diseño y la implementación del servicio web de autenticación y registro para la plataforma de finanzas personales **FinGo!**. Se ha priorizado una arquitectura ligera pero robusta, utilizando tecnologías estándar (Python, SQLite, HTML5, Vanilla CSS/JS) para garantizar la portabilidad y el rendimiento.

## 2. Diseño de la API

La API se ha diseñado siguiendo principios RESTful básicos, utilizando el método `POST` para el intercambio seguro de credenciales y datos de usuario.

### Endpoints Implementados

| Endpoint        | Método | Descripción               | Requerimientos                      | Respuesta Exitosa                  |
| --------------- | ------ | ------------------------- | ----------------------------------- | ---------------------------------- |
| `/api/register` | `POST` | Registra un nuevo usuario | `username`, `password`, `full_name` | `{"success": true}`                |
| `/api/login`    | `POST` | Autentica a un usuario    | `username`, `password`              | `{"success": true, "user": {...}}` |

## 3. Funcionamiento de la Página de Inicio de Sesión

La interfaz de inicio de sesión (`index.html`) utiliza una estética de "futurismo retro" (Neon/Glassmorphism).

- **Transiciones Fluídas**: Mediante JavaScript, el usuario puede alternar entre los formularios de _Login_ y de _Nueva Cuenta_ sin recargar la página, manteniendo la coherencia visual.
- **Validación**: El sistema verifica que los campos no estén vacíos antes de enviar la petición al servidor.

## 4. Proceso de Registro

El apartado de registro permite a nuevos usuarios unirse a la plataforma FinGo! conservando el estilo visual del proyecto.

- Los datos se almacenan de forma persistente en una base de datos **SQLite**.
- Se implementan restricciones de unicidad para evitar duplicidad de nombres de usuario.
- Tras un registro exitoso, el sistema redirige suavemente al usuario de vuelta al formulario de inicio de sesión.

## 5. Experiencia de Usuario: Bienvenida Automática

Se ha implementado una característica de "Mensaje de Bienvenida" para confirmar una autenticación satisfactoria:

- **Lógica**: Al hacer login, el sistema genera una bandera temporal en `sessionStorage`.
- **Visualización**: Al entrar al panel de control (Dashboard), aparece un "Toast" neón en la esquina superior derecha.
- **Cierre Automático**: El mensaje se desvanece automáticamente tras 4 segundos, permitiendo al usuario comenzar a gestionar sus ingresos y gastos de inmediato.

## 6. Documentación del Código

Todo el código fuente (servidor y scripts de frontend) ha sido actualizado con comentarios detallados que explican paso a paso el flujo de datos, facilitando el mantenimiento y futuras escalabilidades del proyecto.

---

**Desarrollado para la Evidencia GA7-220501096-AA4-EV02**
