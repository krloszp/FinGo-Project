# 🚀 Guía Completa de FinGo!

Bienvenido a la guía oficial de **FinGo!**, tu asistente personal de finanzas diseñado para el año 2026. Este documento explica qué es la aplicación, cómo ponerla en marcha localmente y los detalles técnicos de cómo gestiona tu información.

---

## 📋 ¿Qué es FinGo!?

**FinGo!** es una aplicación de finanzas personales _standalone_ (autónoma) que permite a los usuarios rastrear sus ingresos y gastos de manera privada y eficiente. A diferencia de otras aplicaciones, FinGo! no requiere una conexión a la nube constante, ya que procesa y guarda todo directamente en tu equipo local, garantizando la máxima privacidad y control sobre tus datos financieros.

**Características principales:**

- Gestión integral de Ingresos y Gastos.
- Panel de control dinámico con balance en tiempo real.
- **Asesor IA 2026**: Un sistema inteligente que analiza tu actividad y te ofrece consejos personalizados basados en tendencias tecnológicas y financieras.

---

## 🛠️ Cómo usar FinGo! a Nivel Local

FinGo! está diseñado para ser ligero y fácil de ejecutar. Solo necesitas tener **Python 3** instalado en tu sistema.

### Pasos para iniciar:

1.  **Abrir una terminal** en la carpeta raíz del proyecto.
2.  **Ejecutar el script de inicio**:
    - En Linux/macOS:
      ```bash
      ./run_fingo.sh
      ```
    - Alternativamente, usando Python directamente:
      ```bash
      python3 server.py
      ```
3.  **Acceder en tu navegador**:
    - Abre tu navegador favorito y dirígete a: `http://localhost:8000`

---

## 💾 Persistencia de Información: ¿Cómo y por qué?

Una de las preguntas más comunes es: _¿Cómo es posible que mis datos se guarden si la aplicación es local?_

### La Tecnología: SQLite

FinGo! utiliza **SQLite** para la persistencia de datos. SQLite es un motor de base de datos SQL que no requiere un proceso de servidor separado. La base de datos completa es un simple archivo en disco.

- **¿Dónde se guarda?**: Toda tu información reside en el archivo `data/fingo.db`.
- **¿Por qué SQLite?**:
  - **Portabilidad**: Si mueves la carpeta del proyecto, te llevas tus datos contigo.
  - **Cero Configuración**: No necesitas instalar motores pesados como MySQL o PostgreSQL.
  - **Velocidad**: Las operaciones de lectura y escritura son extremadamente rápidas para un uso personal.

---

## 🔄 Ciclo de Vida de los Datos (Procesos CRUD)

A continuación, se detalla qué sucede técnicamente desde que entras a la aplicación:

### 1. Inicio de Sesión (Login)

Cuando ingresas tus credenciales, el frontend (JavaScript) envía una petición al servidor Python. El servidor consulta la tabla `users` en `fingo.db` para validar el nombre de usuario y la contraseña. Si son correctos, se guarda un pequeño identificador en el `localStorage` de tu navegador para mantenerte conectado durante la sesión.

### 2. Registro de Datos (Create)

Al añadir un ingreso o gasto:

- El formulario captura los datos (descripción, monto, tipo).
- JavaScript envía una solicitud `POST` a `/api/transactions`.
- El servidor ejecuta una instrucción SQL `INSERT INTO transactions...`.
- El archivo `.db` se actualiza instantáneamente.

### 3. Actualización de Datos (Update)

Si decides editar una transacción:

- FinGo! abre un modal con los datos actuales.
- Al guardar, se envía el `id` único de esa transacción junto con los nuevos valores.
- El servidor utiliza `UPDATE transactions SET ... WHERE id = ?` para modificar exactamente ese registro.

### 4. Eliminación de Datos (Delete)

Al borrar una transacción:

- Se envía el `id` al endpoint `/api/transactions/delete`.
- El servidor ejecuta `DELETE FROM transactions WHERE id = ?`.
- El dato desaparece físicamente de la base de datos, liberando el espacio correspondiente.

---

> [!TIP]
> **Seguridad Local**: Recuerda que al ser una aplicación local, la seguridad depende de quién tiene acceso a tu computadora. No compartas tu carpeta `data/` si quieres mantener tu información privada.
