<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>FinGo! - Ingreso 2026</title>
    <link rel="stylesheet" href="style.css" />
  </head>
  <body class="login-page">
    <div class="login-container">
      <main class="glass animate-fade-in login-card">
        <header>
          <h1 class="orbitron neon-text">FinGo!</h1>
          <p class="text-dim">Tu futuro financiero, hoy.</p>
        </header>

        <form id="login-form" class="login-form">
          <div class="input-group">
            <label for="username">Usuario Estelar</label>
            <input
              type="text"
              id="username"
              placeholder="Ingresa tu alias"
              required
            />
          </div>
          <div class="input-group">
            <label for="password">Clave de Acceso</label>
            <input
              type="password"
              id="password"
              placeholder="••••••••"
              required
            />
          </div>
          <button type="submit" class="neon-button">Iniciar Sesión</button>
        </form>

        <footer class="login-footer">
          <p class="text-dim">
            ¿Nuevo en el 2026? <a href="#" class="neon-text">Crea tu cuenta</a>
          </p>
        </footer>
      </main>
    </div>

    <style>
      .login-page {
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .login-container {
        width: 100%;
        max-width: 400px;
        padding: 20px;
      }
      .login-card {
        padding: 2.5rem;
        text-align: center;
      }
      .login-card h1 {
        font-size: 2.5rem;
        margin-bottom: 0.5rem;
      }
      .login-form {
        margin-top: 2rem;
        text-align: left;
      }
      .input-group {
        margin-bottom: 1.5rem;
      }
      .input-group label {
        display: block;
        margin-bottom: 0.5rem;
        font-size: 0.85rem;
        color: var(--text-dim);
      }
      .input-group input {
        width: 100%;
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid var(--glass-border);
        padding: 0.8rem;
        border-radius: 8px;
        color: white;
        outline: none;
        transition: border-color 0.3s;
      }
      .input-group input:focus {
        border-color: var(--primary-neon);
      }
      .login-form .neon-button {
        width: 100%;
        margin-top: 1rem;
      }
      .login-footer {
        margin-top: 2rem;
        font-size: 0.9rem;
      }
      .login-footer a {
        text-decoration: none;
      }
    </style>

    <script src="auth.js"></script>
  </body>
</html>
