document.getElementById("login-form").addEventListener("submit", async function (e) {
    e.preventDefault();
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    const button = e.target.querySelector("button");
    button.textContent = "Conectando...";
    button.disabled = true;

    try {
        const response = await fetch('/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });
        
        const data = await response.json();
        
        if (data.success) {
            localStorage.setItem('fingo_user', JSON.stringify(data.user));
            window.location.href = 'dashboard.html';
        } else {
            alert(data.message || 'Credenciales inválidas');
            button.textContent = "Iniciar Sesión";
            button.disabled = false;
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Error de conexión con el servidor');
        button.textContent = "Iniciar Sesión";
        button.disabled = false;
    }
});
