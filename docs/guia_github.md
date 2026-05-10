# 🔗 Guía: Enlazar FinGo! a GitHub

Esta guía te ayudará a conectar tu proyecto local de FinGo! con un repositorio en GitHub para respaldar tu código y colaborar.

---

## 1. Requisitos Previos

- Tener una cuenta en [GitHub](https://github.com).
- Tener Git instalado en tu máquina local.

---

## 2. Crear el Repositorio en GitHub

1. Entra a tu cuenta de GitHub.
2. Haz clic en el botón **"New"** (o el icono **+** arriba a la derecha > **New repository**).
3. Ponle nombre a tu repositorio (ej: `FinGo-Project`).
4. Déjalo como **Public** o **Private** según prefieras.
5. **IMPORTANTE**: No selecciones "Initialize this repository with a README, .gitignore, or license". Ya tenemos esos archivos localmente.
6. Haz clic en **Create repository**.

---

## 3. Configuración Local (Enlazar)

Copia la URL de tu nuevo repositorio (será algo como `https://github.com/tu-usuario/FinGo-Project.git`) y ejecuta estos comandos en tu terminal dentro de la carpeta del proyecto:

```bash
# 1. Agregar el repositorio remoto
git remote add origin https://github.com/tu-usuario/FinGo-Project.git

# 2. Renombrar la rama principal (opcional, recomendado)
git branch -M main

# 3. Subir tus cambios por primera vez
git push -u origin main
```

---

## 4. Uso Diario (Flujo de Trabajo)

Cada vez que hagas cambios y quieras subirlos a GitHub, sigue estos tres pasos:

```bash
# 1. Preparar los archivos
git add .

# 2. Crear un mensaje con lo que hiciste
git commit -m "Descripción de mis cambios"

# 3. Subir a la nube
git push
```

---

## 🔐 Nota sobre Seguridad

FinGo! ya viene configurado con un archivo `.gitignore`. Esto asegura que:

- **Tu base de datos personal (`data/fingo.db`) NO se suba a GitHub.**
- Tus datos financieros se mantengan privados en tu computadora, mientras que el código de la aplicación (el motor) queda respaldado en la nube.

---

> [!IMPORTANT]
> Si GitHub te pide autenticación, lo más recomendable es usar un **Personal Access Token (PAT)** o configurar una **SSH Key** para una conexión más fluida.
