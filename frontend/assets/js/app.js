// Estado de la aplicación
let transactions = [];
const userRaw = localStorage.getItem("fingo_user");
if (!userRaw) window.location.href = "index.html";
const user = JSON.parse(userRaw);
let expenseChart = null; // Variable para el gráfico

// Elementos del DOM
const transactionForm = document.getElementById("transaction-form");
const editForm = document.getElementById("edit-form");
const editModal = document.getElementById("edit-modal");

// Inicialización
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("display-name").textContent = user.full_name;
  loadTransactions();
  checkWelcome();
  setupAmountFormatting();
});

// --- LÓGICA DE FORMATEO DE MONTOS ---
function setupAmountFormatting() {
  const amountInputs = document.querySelectorAll(".formatted-amount");
  amountInputs.forEach(input => {
    input.addEventListener("input", (e) => {
      // Guardar posición del cursor
      let cursorPosition = e.target.selectionStart;
      let originalLength = e.target.value.length;

      let value = e.target.value.replace(/\D/g, "");
      
      if (value) {
        let formatted = formatNumber(value);
        e.target.value = formatted;
        
        // Ajustar posición del cursor tras el formateo
        let newLength = formatted.length;
        cursorPosition = cursorPosition + (newLength - originalLength);
        e.target.setSelectionRange(cursorPosition, cursorPosition);
      } else {
        e.target.value = "";
      }
    });
  });
}

function formatNumber(num) {
  if (!num) return "";
  // Convertir a string y quitar cualquier cosa que no sea número
  let str = num.toString().replace(/\D/g, "");
  // Agregar puntos como separadores de miles
  return str.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

function unformatNumber(str) {
  if (!str) return 0;
  // Quitar los puntos y convertir a número
  return parseFloat(str.replace(/\./g, "")) || 0;
}

function checkWelcome() {
  // Verificamos si la bandera de bienvenida está activa en sessionStorage
  if (sessionStorage.getItem("fingo_welcome") === "true") {
    const toast = document.getElementById("welcome-toast");
    const userNameEl = document.getElementById("welcome-user-name");

    if (toast && userNameEl) {
      userNameEl.textContent = `Acceso autorizado para ${user.full_name}`;

      // Mostramos el mensaje con la clase CSS
      setTimeout(() => {
        toast.classList.add("show");
      }, 500);

      // Se cierra automáticamente después de 4 segundos
      setTimeout(() => {
        toast.classList.remove("show");
      }, 4500);
    }

    // Eliminamos la bandera para que no aparezca en cada recarga
    sessionStorage.removeItem("fingo_welcome");
  }
}

async function loadTransactions() {
  try {
    const response = await fetch(`/api/transactions?user_id=${user.id}`);
    transactions = await response.json();
    updateUI();
  } catch (error) {
    console.error("Error al cargar transacciones:", error);
  }
}

// Manejo de formulario (Crear)
transactionForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const payload = {
    user_id: user.id,
    description: document.getElementById("t-desc").value,
    amount: unformatNumber(document.getElementById("t-amount").value),
    type: document.getElementById("t-type").value,
    date: new Date().toISOString().split("T")[0],
  };

  try {
    await fetch("/api/transactions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    loadTransactions();
    e.target.reset();
    // Reset segmented control visual state
    const firstBtn = transactionForm.querySelector('.segment-btn[data-value="income"]');
    if (firstBtn) setTransactionType('income', firstBtn);
  } catch (error) {
    console.error("Error al registrar:", error);
  }
});

// Manejo de edición (Actualizar)
editForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const payload = {
    id: parseInt(document.getElementById("edit-id").value),
    user_id: user.id,
    description: document.getElementById("edit-desc").value,
    amount: unformatNumber(document.getElementById("edit-amount").value),
    type: document.getElementById("edit-type").value,
    date: new Date().toISOString().split("T")[0],
  };

  try {
    await fetch("/api/transactions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    loadTransactions();
    closeModal();
  } catch (error) {
    console.error("Error al actualizar:", error);
  }
});

function updateUI() {
  const tBody = document.getElementById("t-body");
  const balanceEl = document.getElementById("total-balance");
  const incomeEl = document.getElementById("total-income");
  const expenseEl = document.getElementById("total-expense");

  let income = 0;
  let expense = 0;

  tBody.innerHTML = "";

  transactions.forEach((t) => {
    const row = document.createElement("tr");
    const isIncome = t.type === "income";
    const amount = parseFloat(t.amount);

    if (isIncome) income += amount;
    else expense += amount;

    row.innerHTML = `
            <td>${t.date}</td>
            <td>${t.description}</td>
            <td class="${isIncome ? "text-success" : "text-error"}">${isIncome ? "Ingreso" : "Gasto"}</td>
            <td>$${amount.toLocaleString('de-DE')}</td>
            <td>
                <div style="display: flex; gap: 8px;">
                    <button onclick="openEditModal(${t.id})" class="btn-action btn-edit-bg" title="Editar">
                        <span>✏️ Editar</span>
                    </button>
                    <button onclick="deleteTransaction(${t.id})" class="btn-action btn-delete-bg" title="Eliminar">
                        <span>🗑️ Borrar</span>
                    </button>
                </div>
            </td>
        `;
    tBody.appendChild(row);
  });

  const total = income - expense;
  balanceEl.textContent = `$${total.toLocaleString('de-DE')}`;
  incomeEl.textContent = `$${income.toLocaleString('de-DE')}`;
  expenseEl.textContent = `$${expense.toLocaleString('de-DE')}`;

  updateChart(income, expense);
  // generateAdvice(); // Desactivado por requerimiento: ya no es automático
}

function updateChart(income, expense) {
    const ctx = document.getElementById('expenseChart');
    if (!ctx) return;
    
    if (expenseChart) {
        expenseChart.destroy();
    }
    
    if (income === 0 && expense === 0) {
        return;
    }

    expenseChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Ingresos', 'Gastos'],
            datasets: [{
                data: [income, expense],
                backgroundColor: ['#00ff88', '#ff3333'],
                borderColor: 'rgba(255, 255, 255, 0.1)',
                borderWidth: 2,
                hoverOffset: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { color: '#f8fafc', font: { family: 'Inter' } }
                }
            }
        }
    });
}

async function deleteTransaction(id) {
  if (confirm("¿Estás seguro de eliminar esta transacción?")) {
    try {
      const userId = user.id || user.user_id;
      console.log("DEBUG: Borrando ID:", id, "User:", userId);
      
      if (!userId || isNaN(parseInt(userId))) {
          alert("Error: No se pudo identificar al usuario. Por favor cierra sesión e inicia de nuevo.");
          return;
      }

      const response = await fetch("/api/transactions/delete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          id: parseInt(id), 
          user_id: parseInt(userId) 
        }),
      });

      if (response.ok) {
        loadTransactions();
      } else {
        const errorData = await response.json();
        console.error("Error al eliminar (Servidor):", errorData);
        alert("Error: No se pudo eliminar la transacción.");
      }
    } catch (error) {
      console.error("Error de red al eliminar:", error);
      alert("Error de conexión con el servidor.");
    }
  }
}

function openEditModal(id) {
  const t = transactions.find((t) => t.id == id);
  if (!t) return;

  document.getElementById("edit-id").value = t.id;
  document.getElementById("edit-type").value = t.type;
  document.getElementById("edit-desc").value = t.description;
  document.getElementById("edit-amount").value = formatNumber(t.amount);

  // Actualizar estado visual del segmented control en el modal
  const btnId = t.type === 'income' ? 'edit-btn-income' : 'edit-btn-expense';
  const activeBtn = document.getElementById(btnId);
  if (activeBtn) {
      setEditType(t.type, activeBtn);
  }

  editModal.style.display = "block";
}

function closeModal() {
  editModal.style.display = "none";
}

// --- SISTEMA DE CHAT IA ---
function handleChatKey(e) {
    if (e.key === 'Enter') {
        askAI();
    }
}

async function askAI() {
    const inputEl = document.getElementById("chat-input");
    const chatMessages = document.getElementById("chat-messages");
    const question = inputEl.value.trim();

    if (!question) return;

    // Limpiar input
    inputEl.value = "";

    // Añadir mensaje del usuario a la interfaz
    appendMessage('user', question);

    // Añadir indicador de carga
    const typingId = 'typing-' + Date.now();
    const typingDiv = document.createElement('div');
    typingDiv.id = typingId;
    typingDiv.className = 'typing-indicator';
    typingDiv.textContent = 'FinGo! AI está pensando...';
    chatMessages.appendChild(typingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    try {
        const response = await fetch("/api/advisor", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ 
                user_id: parseInt(user.id),
                question: question
            })
        });
        const data = await response.json();
        
        // Quitar indicador de carga
        const indicator = document.getElementById(typingId);
        if (indicator) indicator.remove();

        // Añadir respuesta de la IA
        appendMessage('assistant', data.advice);

    } catch (error) {
        console.error("Error al consultar IA:", error);
        const indicator = document.getElementById(typingId);
        if (indicator) indicator.remove();
        appendMessage('assistant', 'Lo siento, hubo un error de conexión. Intenta de nuevo.');
    }
}

function appendMessage(role, text) {
    const chatMessages = document.getElementById("chat-messages");
    const msgDiv = document.createElement("div");
    msgDiv.className = `message ${role}`;
    msgDiv.textContent = text;
    chatMessages.appendChild(msgDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function logout() {
  localStorage.removeItem("fingo_user");
  window.location.href = "index.html";
}

// Funciones para el Segmented Control
function setTransactionType(type, btn) {
    document.getElementById('t-type').value = type;
    const buttons = btn.parentElement.querySelectorAll('.segment-btn');
    buttons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
}

function setEditType(type, btn) {
    document.getElementById('edit-type').value = type;
    const buttons = btn.parentElement.querySelectorAll('.segment-btn');
    buttons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
}

window.onclick = function(event) {
    const editModal = document.getElementById('edit-modal');
    const exportModal = document.getElementById('export-modal');
    
    if (event.target == editModal) {
        closeModal();
    }
    if (event.target == exportModal) {
        closeExportModal();
    }
    
    // Cerrar dropdown si se clickea afuera
    if (!event.target.matches('.dropdown .neon-button') && !event.target.closest('.dropdown')) {
        const content = document.getElementById('dropdown-content');
        if (content && content.style.display === 'block') {
            content.style.display = 'none';
        }
    }
}

// --- FUNCIONES DE EXPORTACIÓN Y MODAL ---

function toggleDropdown() {
    const content = document.getElementById('dropdown-content');
    content.style.display = content.style.display === 'none' ? 'block' : 'none';
}

function openExportModal() {
    document.getElementById('dropdown-content').style.display = 'none';
    document.getElementById('export-modal').style.display = 'block';
}

function closeExportModal() {
    document.getElementById('export-modal').style.display = 'none';
    document.getElementById('email-status').style.display = 'none';
    document.getElementById('export-email').value = '';
}

async function sendExportEmail() {
    const email = document.getElementById('export-email').value;
    const statusEl = document.getElementById('email-status');
    
    if (!email || !email.includes('@')) {
        statusEl.textContent = "❌ Por favor ingresa un correo válido.";
        statusEl.style.color = "var(--error-red)";
        statusEl.style.display = "block";
        return;
    }

    if (transactions.length === 0) {
        statusEl.textContent = "❌ No hay datos para enviar.";
        statusEl.style.color = "var(--error-red)";
        statusEl.style.display = "block";
        return;
    }

    // Simulación de envío de correo
    statusEl.innerHTML = "Subiendo extractos y preparando envío... ⏳";
    statusEl.style.color = "var(--primary-neon)";
    statusEl.style.display = "block";

    setTimeout(() => {
        statusEl.innerHTML = `✅ Extracto en PDF y Excel enviado correctamente a <strong>${email}</strong>`;
        statusEl.style.color = "var(--success-green)";
    }, 2500);
};

// --- FUNCIONES DE EXPORTACIÓN ---

async function getLogoBase64() {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "Anonymous";
    img.src = "assets/images/icon-512.png";
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0);
      resolve(canvas.toDataURL("image/png"));
    };
    img.onerror = () => {
      console.warn("No se pudo cargar el logo de FinGo! para el PDF.");
      resolve(null); // Continuar sin logo si falla
    };
  });
}

async function exportPDF() {
  if (transactions.length === 0) {
    alert("No hay transacciones para exportar.");
    return;
  }

  // Verificar si jsPDF cargó correctamente
  if (!window.jspdf || !window.jspdf.jsPDF) {
    alert(
      "Las librerías de exportación aún se están cargando. Por favor, intente en unos segundos.",
    );
    return;
  }

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  // Configuración de colores basados en el tema de FinGo!
  const primaryColor = [112, 0, 255]; // Púrpura
  const secondaryColor = [0, 242, 255]; // Cyan (Neón)
  const textColor = [40, 40, 40];

  // Añadir logo
  const logoDataUrl = await getLogoBase64();
  if (logoDataUrl) {
    doc.addImage(logoDataUrl, "PNG", 14, 10, 20, 20);
  }

  // Título Principal
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.setTextColor(...primaryColor);
  doc.text("FinGo!", 38, 20);
  doc.setFontSize(16);
  doc.setTextColor(100);
  doc.text("Extracto de Movimientos", 38, 28);

  // Información del Usuario y Fechas
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.setTextColor(...textColor);

  const today = new Date().toLocaleDateString("es-ES", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  doc.text(`Propietario de la Cuenta: ${user.full_name}`, 14, 45);
  doc.text(`Fecha de Emisión: ${today}`, 14, 52);

  // Resumen Financiero Total
  let income = 0;
  let expense = 0;
  transactions.forEach((t) => {
    const amount = parseFloat(t.amount);
    if (t.type === "income") income += amount;
    else expense += amount;
  });
  const total = income - expense;

  doc.setFillColor(245, 247, 250);
  doc.roundedRect(14, 60, 182, 35, 3, 3, "F");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text("Resumen Financiero", 20, 70);

  doc.setFontSize(11);
  doc.setFont("helvetica", "normal");
  doc.text(`Total Ingresos: $${income.toLocaleString()}`, 20, 80);
  doc.text(`Total Gastos: $${expense.toLocaleString()}`, 80, 80);

  doc.setFont("helvetica", "bold");
  doc.setTextColor(total >= 0 ? 0 : 200, total >= 0 ? 150 : 0, 0);
  let totalText =
    total < 0
      ? `-$${Math.abs(total).toLocaleString()}`
      : `$${total.toLocaleString()}`;
  doc.text(`Balance Total: ${totalText}`, 140, 80);
  doc.setTextColor(...textColor); // reset color

  // Generar Tabla
  const tableColumn = ["Fecha", "Concepto", "Tipo", "Monto"];
  const tableRows = [];

  transactions.forEach((t) => {
    const tData = [
      t.date,
      t.description,
      t.type === "income" ? "Ingreso" : "Gasto",
      `$${parseFloat(t.amount).toLocaleString()}`,
    ];
    tableRows.push(tData);
  });

  doc.autoTable({
    startY: 105,
    head: [tableColumn],
    body: tableRows,
    theme: "grid",
    headStyles: {
      fillColor: primaryColor,
      textColor: [255, 255, 255],
      fontStyle: "bold",
    },
    alternateRowStyles: {
      fillColor: [250, 250, 255],
    },
    styles: {
      font: "helvetica",
      fontSize: 10,
      cellPadding: 5,
    },
    didParseCell: function (data) {
      if (data.section === "body" && data.column.index === 2) {
        // Tipo
        if (data.cell.raw === "Ingreso") {
          data.cell.styles.textColor = [0, 150, 0];
          data.cell.styles.fontStyle = "bold";
        } else {
          data.cell.styles.textColor = [200, 0, 0];
          data.cell.styles.fontStyle = "bold";
        }
      }
    },
  });

  // Pie de página
  const pageCount = doc.internal.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(9);
    doc.setTextColor(150);
    doc.text(
      `FinGo! Asesor IA 2026 - Generado Autonómicamente`,
      14,
      doc.internal.pageSize.height - 10,
    );
    doc.text(
      `Página ${i} de ${pageCount}`,
      doc.internal.pageSize.width - 30,
      doc.internal.pageSize.height - 10,
    );
  }

  doc.save(`Extracto_FinGo_${new Date().toISOString().split("T")[0]}.pdf`);
}

function exportExcel() {
  if (transactions.length === 0) {
    alert("No hay transacciones para exportar.");
    return;
  }

  if (!window.XLSX) {
    alert(
      "La librería de exportación aún se está cargando. Por favor, intente en unos segundos.",
    );
    return;
  }

  // Calcular totales
  let income = 0;
  let expense = 0;
  transactions.forEach((t) => {
    const amount = parseFloat(t.amount);
    if (t.type === "income") income += amount;
    else expense += amount;
  });
  const total = income - expense;
  const today = new Date().toLocaleDateString("es-ES");

  // Preparar datos para Excel
  const data = [];

  // Encabezados y Metadatos
  data.push(["FinGo! - Extracto de Movimientos", "", "", ""]);
  data.push(["Propietario:", user.full_name, "", ""]);
  data.push(["Fecha de Emisión:", today, "", ""]);
  data.push(["", "", "", ""]);

  // Resumen Financiero
  data.push(["Resumen Financiero", "", "", ""]);
  data.push(["Total Ingresos", "Total Gastos", "Balance Total", ""]);
  data.push([income, expense, total, ""]); // Se guardan como números para que Excel los entienda
  data.push(["", "", "", ""]);

  // Tabla de Movimientos
  data.push(["Detalle de Movimientos", "", "", ""]);
  data.push(["Fecha", "Concepto", "Tipo", "Monto"]);

  transactions.forEach((t) => {
    data.push([
      t.date,
      t.description,
      t.type === "income" ? "Ingreso" : "Gasto",
      parseFloat(t.amount), // Números nativos para Excel
    ]);
  });

  const ws = XLSX.utils.aoa_to_sheet(data);

  // Mejorar estilo básico del Excel ajustando el ancho de columnas
  ws["!cols"] = [
    { wch: 15 }, // Fecha
    { wch: 35 }, // Concepto
    { wch: 12 }, // Tipo
    { wch: 15 }, // Monto
  ];

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Extracto FinGo");

  XLSX.writeFile(
    wb,
    `Extracto_FinGo_${new Date().toISOString().split("T")[0]}.xlsx`,
  );
}
