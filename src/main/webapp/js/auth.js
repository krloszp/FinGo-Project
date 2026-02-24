document.getElementById("login-form").addEventListener("submit", function (e) {
  e.preventDefault();

  const username = document.getElementById("username").value;

  // Almacenar el nombre de usuario localmente para personalizar el dashboard
  localStorage.setItem("fingo_user", username);

  // Simular procesamiento de ingreso
  const button = e.target.querySelector("button");
  const originalText = button.textContent;
  button.textContent = "Conectando...";
  button.disabled = true;

  setTimeout(() => {
    // Redirección inmediata como se solicitó
    window.location.href = "dashboard.html";
  }, 1200);
});
