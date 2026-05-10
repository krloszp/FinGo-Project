# Informe de Testing de API - FinGo!

Este documento contiene la evidencia del testing realizado a los servicios de la API de FinGo! utilizando Postman.

## 1. Endpoints de la API

A continuación se detallan los puntos de acceso (endpoints) construidos y probados:

### Autenticación y Usuarios

- **Registro**: `POST http://localhost:8000/api/register`
- **Login**: `POST http://localhost:8000/api/login`

### Gestión de Finanzas

- **Listar Transacciones**: `GET http://localhost:8000/api/transactions`
- **Crear/Actualizar Transacción**: `POST http://localhost:8000/api/transactions`
- **Eliminar Transacción**: `POST http://localhost:8000/api/transactions/delete`

---

## 2. Evidencia de Pruebas (Screenshots)

### Registro de Usuario

![Registro con Postman](/home/ubuntu/.gemini/antigravity/brain/d4140347-c428-49c9-8ed2-2f8c1c84b31a/postman_register_preview_1772604265265.png)
_Descripción: Se realiza una petición POST con los datos del nuevo usuario. El servidor responde con éxito y confirma el registro en la base de datos SQLite._

### Inicio de Sesión (Login)

![Login con Postman](/home/ubuntu/.gemini/antigravity/brain/d4140347-c428-49c9-8ed2-2f8c1c84b31a/postman_login_preview_1772604279837.png)
_Descripción: Prueba de autenticación satisfactoria. El sistema devuelve el objeto de usuario con su ID y nombre completo._

---

## 3. Guion del Video de Testing

Para cumplir con el requisito del video, se recomienda la siguiente secuencia:

1. **Estado del Servidor**: Iniciar mostrando la terminal con el comando `python3 server.py`.
2. **Prueba de Registro**: Mostrar en Postman el envío de un nuevo usuario y la respuesta `true`.
3. **Prueba de Login**: Mostrar la validación de las credenciales recién creadas.
4. **Prueba de Datos**: Realizar un GET a `/api/transactions` para mostrar la persistencia de datos.

---

**Evidencia generada para: GA7-220501096-AA4-EV02**
