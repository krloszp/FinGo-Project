# Documentación de la API de FinGo!

Esta API permite gestionar usuarios, transacciones financieras, metas de ahorro y obtener consejos personalizados.

## Base URL

`http://localhost:8000/api`

## Autenticación y Usuarios

### Registrar Usuario

- **Endpoint:** `/register`
- **Método:** `POST`
- **Body (JSON):**
  ```json
  {
    "username": "juan123",
    "password": "mi_password",
    "full_name": "Juan Pérez"
  }
  ```
- **Respuesta:** `{"success": true, "message": "Usuario registrado exitosamente"}`

### Iniciar Sesión

- **Endpoint:** `/login`
- **Método:** `POST`
- **Body (JSON):**
  ```json
  {
    "username": "juan123",
    "password": "mi_password"
  }
  ```
- **Respuesta:** `{"success": true, "user": {"id": 1, "username": "juan123", "full_name": "Juan Pérez"}}`

---

## Transacciones

### Listar Transacciones

- **Endpoint:** `/transactions`
- **Método:** `GET`
- **Parámetros (Query):** `user_id` (opcional)
- **Ejemplo:** `/api/transactions?user_id=1`
- **Respuesta:** Lista de objetos de transacción.

### Crear/Actualizar Transacción

- **Endpoint:** `/transactions`
- **Método:** `POST`
- **Body (JSON):**
  ```json
  {
    "user_id": 1,
    "description": "Cena",
    "amount": 50.0,
    "type": "Gasto",
    "date": "2026-03-05",
    "id": 1 // Solo para actualización
  }
  ```

---

## Metas de Ahorro

### Listar Metas

- **Endpoint:** `/goals`
- **Método:** `GET`
- **Parámetros (Query):** `user_id` (obligatorio)
- **Respuesta:** Lista de metas del usuario.

### Crear/Actualizar Meta

- **Endpoint:** `/goals`
- **Método:** `POST`
- **Body (JSON):**
  ```json
  {
    "user_id": 1,
    "name": "Viaje a Cancún",
    "target_amount": 2000.0,
    "current_amount": 500.0,
    "deadline": "2026-12-31"
  }
  ```

---

## Consejos Financieros

### Obtener Consejos

- **Endpoint:** `/tips`
- **Método:** `GET`
- **Respuesta:** Lista de consejos generales y personalizados.
