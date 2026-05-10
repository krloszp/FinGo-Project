// Estado de la aplicación
let transactions = [];
const userRaw = localStorage.getItem("fingo_user");
if (!userRaw) window.location.href = "index.html";
const user = JSON.parse(userRaw);

// Elementos del DOM
const transactionForm = document.getElementById("transaction-form");
const editForm = document.getElementById("edit-form");
const editModal = document.getElementById("edit-modal");

// Inicialización
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("display-name").textContent = user.full_name;
  loadTransactions();
  checkWelcome();
});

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
    amount: parseFloat(document.getElementById("t-amount").value),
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
    amount: parseFloat(document.getElementById("edit-amount").value),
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
            <td>$${amount.toLocaleString()}</td>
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
  balanceEl.textContent = `$${total.toLocaleString()}`;
  incomeEl.textContent = `$${income.toLocaleString()}`;
  expenseEl.textContent = `$${expense.toLocaleString()}`;

  generateAdvice();
}

async function deleteTransaction(id) {
  if (confirm("¿Estás seguro de eliminar esta transacción?")) {
    try {
      await fetch("/api/transactions/delete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: id }),
      });
      loadTransactions();
    } catch (error) {
      console.error("Error al eliminar:", error);
    }
  }
}

function openEditModal(id) {
  const t = transactions.find((t) => t.id == id);
  if (!t) return;

  document.getElementById("edit-id").value = t.id;
  document.getElementById("edit-type").value = t.type;
  document.getElementById("edit-desc").value = t.description;
  document.getElementById("edit-amount").value = t.amount;

  editModal.style.display = "block";
}

function closeModal() {
  editModal.style.display = "none";
}

// Innovación: Asesor IA 2026
function generateAdvice() {
  const advisorContainer = document.getElementById("tips-container");
  const advisorContent = document.getElementById("advisor-content");

  if (transactions.length === 0) {
    advisorContent.style.display = "block";
    advisorContainer.innerHTML = "";
    return;
  }

  advisorContent.style.display = "none";
  const lastT = transactions[0];
  let tip = "";

  const amount = parseFloat(lastT.amount);

  if (lastT.type === "expense" && amount > 100) {
    tip =
      "Detecto un gasto considerable. En el 2026, optimizar tus micro-pagos de suscripciones podría ahorrarte $50 mensuales para invertirlos en ETFs de energía limpia.";
  } else if (lastT.type === "income") {
    tip = `¡Excelente ingreso! Si destinas el 20% de estos $${amount} a staking de stablecoins hoy, podrías generar un rendimiento del 8% anual garantizado por la red FinGo!`;
  } else {
    tip =
      "Tu actividad es estable. Recuerda que mantener un fondo de emergencia de 3 meses es vital para resistir la volatilidad del mercado cuántico actual.";
  }

  advisorContainer.innerHTML = `
        <div class="tip-item">
            <strong>🤖 Tip de FinGo!:</strong><br>
            ${tip}
        </div>
    `;
}

function logout() {
  localStorage.removeItem("fingo_user");
  window.location.href = "index.html";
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
