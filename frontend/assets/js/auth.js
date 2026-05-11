/**
 * FinGo! Autenticación y Registro v2026
 * Maneja el inicio de sesión y el registro de nuevos usuarios mediante la API.
 */

// Elementos de la interfaz
const loginForm = document.getElementById("login-form");
const registerForm = document.getElementById("register-form");
const loginFooter = document.querySelector(".login-footer");

// Alternar entre Login y Registro
document.getElementById("show-register").addEventListener("click", (e) => {
    e.preventDefault();
    loginForm.style.display = "none";
    loginFooter.style.display = "none";
    registerForm.style.display = "block";
});

document.getElementById("show-login").addEventListener("click", (e) => {
    e.preventDefault();
    registerForm.style.display = "none";
    loginForm.style.display = "block";
    loginFooter.style.display = "block";
});

// Manejo de Iniciar Sesión: Envía las credenciales a la API
loginForm.addEventListener("submit", async function (e) {
    e.preventDefault();
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    const button = e.target.querySelector("button");
    const originalText = button.textContent;
    button.textContent = "Conectando...";
    button.disabled = true;

    try {
        // Petición POST al endpoint de login
        const response = await fetch('/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });
        
        const data = await response.json();
        
        if (data.success) {
            // ÉXITO: Guardamos el usuario y marcamos que es una nueva sesión para mostrar bienvenida
            localStorage.setItem('fingo_user', JSON.stringify(data.user));
            sessionStorage.setItem('fingo_welcome', 'true');
            window.location.href = 'dashboard.html';
        } else {
            // ERROR: Mostramos el mensaje devuelto por la API o un genérico
            alert(data.message || 'Credenciales inválidas');
            button.textContent = originalText;
            button.disabled = false;
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Error de conexión con el servidor');
        button.textContent = originalText;
        button.disabled = false;
    }
});

// Manejo de Registro: Envía los datos del nuevo usuario a la API
registerForm.addEventListener("submit", async function (e) {
    e.preventDefault();
    const full_name = document.getElementById("reg-fullname").value;
    const username = document.getElementById("reg-username").value;
    const password = document.getElementById("reg-password").value;

    const button = e.target.querySelector("button");
    button.textContent = "Registrando...";
    button.disabled = true;

    try {
        // Petición POST al endpoint de registro
        const response = await fetch('/api/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ full_name, username, password })
        });

        const data = await response.json();

        if (data.success) {
            alert("¡Registro exitoso! Ya puedes iniciar sesión.");
            // Volvemos al login de forma fluida
            registerForm.style.display = "none";
            loginForm.style.display = "block";
            loginFooter.style.display = "block";
            // Limpiamos el formulario para evitar confusiones
            registerForm.reset();
        } else {
            // Error en registro (usuario duplicado, campos vacíos, etc.)
            alert(data.message || "Error al registrar");
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Error al conectar con el servidor');
    } finally {
        button.textContent = "Registrarse";
        button.disabled = false;
    }
});
