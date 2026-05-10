# Mapa de Navegación - FinGo! 2026

La aplicación FinGo! sigue un flujo de navegación lineal y jerárquico diseñado para la simplicidad y eficiencia.

## Diagrama de Flujo

```mermaid
graph TD
    A[index.html - Login/Registro] -->|Autenticación Exitosa| B[dashboard.html - Panel Principal]
    B -->|Cerrar Sesión| A

    subgraph Dashboard
        B1[Resumen de Saldo]
        B2[Formulario de Registro]
        B3[Historial de Transacciones]
        B4[Asesor IA / Tips]
    end

    B --> B2
    B2 -->|Submit| B3
    B3 -->|Editar| B5[Modal de Edición]
    B5 -->|Guardar| B3
    B3 -->|Borrar| B3
```

## Descripción de Pantallas

1.  **Pantalla de Acceso (index.html):**
    - Permite al usuario ingresar sus credenciales o crear una cuenta nueva.
    - Maneja la lógica de cambio entre formularios de Login y Registro de forma fluida.
2.  **Panel Principal (dashboard.html):**
    - **Resumen Financiero:** Visualización dinámica de Ingresos, Gastos y Saldo Total.
    - **Gestión de Movimientos:** Formulario para añadir nuevas transacciones en tiempo real.
    - **Tabla de Datos:** Listado interactivo con opciones de edición y eliminación para cada registro.
    - **Voz de FinGo!:** Sección de asesoría basada en inteligencia artificial que genera tips personalizados.
3.  **Modal de Edición:**
    - Componente superpuesto que permite la corrección de errores en transacciones previas sin recargar la página.
