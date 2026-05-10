# Guía de Testing: FinGo! API con Postman

Esta guía describe el proceso para instalar Postman, configurar las pruebas y ejecutar el testing de los endpoints de la API de FinGo!.

## 1. Instalación de Postman

### En Linux (Ubuntu/Debian)

Desde la terminal, ejecuta el siguiente comando:

```bash
sudo snap install postman
```

### En Windows/macOS

1. Ve a [postman.com/downloads](https://www.postman.com/downloads/).
2. Descarga el instalador correspondiente a tu sistema operativo.
3. Sigue las instrucciones del asistente de instalación.

---

## 2. Configuración del Entorno de Pruebas

### Paso 1: Levantar el Servidor FinGo!

Asegúrate de que el servidor de FinGo! esté corriendo en tu máquina:

```bash
python3 server.py
```

El servidor estará disponible en `http://localhost:8000`.

### Paso 2: Crear una Colección en Postman

1. Abre Postman.
2. Haz clic en **"Collections"** > **"+" (New Collection)**.
3. Nómbrala como `FinGo! API Tests`.

---

## 3. Endpoints de la API

| Nombre                   | Método | URL                                      | Cuerpo (JSON) |
| :----------------------- | :----- | :--------------------------------------- | :------------ |
| **Registro de Usuario**  | `POST` | `http://localhost:8000/api/register`     | Ver abajo     |
| **Inicio de Sesión**     | `POST` | `http://localhost:8000/api/login`        | Ver abajo     |
| **Listar Transacciones** | `GET`  | `http://localhost:8000/api/transactions` | N/A           |
| **Crear Transacción**    | `POST` | `http://localhost:8000/api/transactions` | Ver abajo     |

### Formatos JSON de ejemplo:

**Registro (`/api/register`):**

```json
{
  "username": "usuario_prueba",
  "password": "clave123",
  "full_name": "Nombre de Prueba"
}
```

**Transacción (`/api/transactions`):**

```json
{
  "description": "Compra de café",
  "amount": 2500,
  "type": "Gasto",
  "date": "2026-03-04"
}
```

---

## 4. Guion para el Video de Testing

Para tu evidencia en video, sigue estos pasos:

1.  **Introducción**: Muestra tu terminal con el servidor corriendo (`python3 server.py`).
2.  **Prueba de Registro**:
    - Selecciona el endpoint `/api/register`.
    - En la pestaña **Body**, selecciona **raw** y formato **JSON**.
    - Pega el JSON de ejemplo.
    - Haz clic en **Send** y muestra la respuesta `{"success": true}`.
3.  **Prueba de Login**:
    - Cambia al endpoint `/api/login`.
    - Usa las mismas credenciales creadas anteriormente.
    - Muestra que recibes los datos del usuario.
4.  **Prueba de Transacciones**:
    - Ejecuta el `GET` para ver que al inicio está vacío o con datos base.
    - Ejecuta el `POST` para crear una nueva transacción.
    - Ejecuta el `GET` nuevamente para mostrar que la nueva transacción aparece.
5.  **Cierre**: Muestra los resultados en la terminal o consola de Postman.
