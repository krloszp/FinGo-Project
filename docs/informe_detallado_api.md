# Informe Técnico Detailed: Construcción de API FinGo!

## 1. Introducción

Este informe detalla el proceso de diseño, diseño y codificación de las interfaces de programación de aplicaciones (API) para la plataforma **FinGo!**. Se describe la evolución de un sistema básico de autenticación hacia una arquitectura de servicios financieros completa, integrando gestión de ahorro y educación financiera.

## 2. Objetivos

### Objetivo General

Desarrollar una API robusta y escalable que permita la persistencia de datos y el flujo de información para las características principales de la aplicación FinGo!.

### Objetivos Específicos

- Diseñar servicios RESTful para la gestión de usuarios y seguridad.
- Implementar un sistema de almacenamiento persistente mediante SQLite.
- Codificar endpoints específicos para transacciones financieras y metas de ahorro.
- Integrar un servicio de consejos financieros automatizados.

## 3. Justificación

La centralización de la lógica de negocio en una API permite una clara separación entre el frontend y el backend, facilitando el mantenimiento y futuras expansiones del software. Además, la implementación de servicios específicos para el ahorro es fundamental para cumplir con la propuesta de valor de FinGo! de ayudar a los usuarios a generar utilidades a partir de sus ahorros.

## 4. Cuerpo del Proyecto

### 4.1. Diseño de la API

Se ha adoptado el estilo arquitectónico REST (Representational State Transfer), utilizando HTTP como protocolo de comunicación. Los endpoints se han estructurado de la siguiente manera:

- **Autenticación**: `/api/login`, `/api/register`
- **Finanzas**: `/api/transactions`, `/api/goals`
- **Contenido**: `/api/tips`

### 4.2. Base de Datos

Se ha expandido el esquema de la base de datos `fingo.db` para incluir:

- **Tabla `goals`**: Almacena objetivos de ahorro vinculados a usuarios específicos.
- **Tabla `tips`**: Repositorio de educación financiera.

### 4.3. Codificación (Servidor)

El servidor se implementó en Python utilizando la biblioteca estándar `http.server`. Se añadieron manejadores (handlers) para procesar las nuevas peticiones:

- `handle_list_goals`: Recupera metas por `user_id`.
- `handle_create_goal`: Permite la inserción y actualización de metas.
- `handle_list_tips`: Expone consejos precargados en la base de datos.
- Mejora de `handle_list_transactions`: Ahora soporta filtrado por usuario para garantizar la privacidad de los datos.

## 5. Conclusión

La construcción de la API de FinGo! ha sido exitosa, logrando una integración fluida entre la base de datos y los servicios web. La arquitectura implementada no solo satisface los requerimientos técnicos actuales, sino que proporciona una base sólida para el crecimiento del proyecto, permitiendo la adición de nuevas funcionalidades con un esfuerzo mínimo de reestructuración.
