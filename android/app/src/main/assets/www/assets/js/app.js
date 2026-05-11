// Estado de la aplicación
let transactions = [];
const userRaw = localStorage.getItem('fingo_user');
if (!userRaw) window.location.href = 'index.html';
const user = JSON.parse(userRaw);

// Elementos del DOM
const transactionForm = document.getElementById('transaction-form');
const editForm = document.getElementById('edit-form');
const editModal = document.getElementById('edit-modal');

// Inicialización
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('display-name').textContent = user.full_name;
    loadTransactions();
    checkWelcome();
});

function checkWelcome() {
    // Verificamos si la bandera de bienvenida está activa en sessionStorage
    if (sessionStorage.getItem('fingo_welcome') === 'true') {
        const toast = document.getElementById('welcome-toast');
        const userNameEl = document.getElementById('welcome-user-name');
        
        if (toast && userNameEl) {
            userNameEl.textContent = `Acceso autorizado para ${user.full_name}`;
            
            // Mostramos el mensaje con la clase CSS
            setTimeout(() => {
                toast.classList.add('show');
            }, 500);

            // Se cierra automáticamente después de 4 segundos
            setTimeout(() => {
                toast.classList.remove('show');
            }, 4500);
        }
        
        // Eliminamos la bandera para que no aparezca en cada recarga
        sessionStorage.removeItem('fingo_welcome');
    }
}

async function loadTransactions() {
    try {
        const response = await fetch(`/api/transactions?user_id=${user.id}`);
        transactions = await response.json();
        updateUI();
    } catch (error) {
        console.error('Error al cargar transacciones:', error);
    }
}

// Manejo de formulario (Crear)
transactionForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const payload = {
        user_id: user.id,
        description: document.getElementById('t-desc').value,
        amount: parseFloat(document.getElementById('t-amount').value),
        type: document.getElementById('t-type').value,
        date: new Date().toISOString().split('T')[0]
    };

    try {
        await fetch('/api/transactions', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        loadTransactions();
        e.target.reset();
    } catch (error) {
        console.error('Error al registrar:', error);
    }
});

// Manejo de edición (Actualizar)
editForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const payload = {
        id: parseInt(document.getElementById('edit-id').value),
        user_id: user.id,
        description: document.getElementById('edit-desc').value,
        amount: parseFloat(document.getElementById('edit-amount').value),
        type: document.getElementById('edit-type').value,
        date: new Date().toISOString().split('T')[0]
    };

    try {
        await fetch('/api/transactions', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        loadTransactions();
        closeModal();
    } catch (error) {
        console.error('Error al actualizar:', error);
    }
});

function updateUI() {
    const tBody = document.getElementById('t-body');
    const balanceEl = document.getElementById('total-balance');
    const incomeEl = document.getElementById('total-income');
    const expenseEl = document.getElementById('total-expense');

    let income = 0;
    let expense = 0;

    tBody.innerHTML = '';
    
    transactions.forEach(t => {
        const row = document.createElement('tr');
        const isIncome = t.type === 'income';
        const amount = parseFloat(t.amount);
        
        if (isIncome) income += amount;
        else expense += amount;

        row.innerHTML = `
            <td>${t.date}</td>
            <td>${t.description}</td>
            <td class="${isIncome ? 'text-success' : 'text-error'}">${isIncome ? 'Ingreso' : 'Gasto'}</td>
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
    if (confirm('¿Estás seguro de eliminar esta transacción?')) {
        try {
            await fetch('/api/transactions/delete', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id: id })
            });
            loadTransactions();
        } catch (error) {
            console.error('Error al eliminar:', error);
        }
    }
}

function openEditModal(id) {
    const t = transactions.find(t => t.id == id);
    if (!t) return;

    document.getElementById('edit-id').value = t.id;
    document.getElementById('edit-type').value = t.type;
    document.getElementById('edit-desc').value = t.description;
    document.getElementById('edit-amount').value = t.amount;

    editModal.style.display = 'block';
}

function closeModal() {
    editModal.style.display = 'none';
}

// Innovación: Asesor IA 2026
function generateAdvice() {
    const advisorContainer = document.getElementById('tips-container');
    const advisorContent = document.getElementById('advisor-content');
    
    if (transactions.length === 0) {
        advisorContent.style.display = 'block';
        advisorContainer.innerHTML = '';
        return;
    }
    
    advisorContent.style.display = 'none';
    const lastT = transactions[0]; 
    let tip = "";

    const amount = parseFloat(lastT.amount);

    if (lastT.type === 'expense' && amount > 100) {
        tip = "Detecto un gasto considerable. En el 2026, optimizar tus micro-pagos de suscripciones podría ahorrarte $50 mensuales para invertirlos en ETFs de energía limpia.";
    } else if (lastT.type === 'income') {
        tip = `¡Excelente ingreso! Si destinas el 20% de estos $${amount} a staking de stablecoins hoy, podrías generar un rendimiento del 8% anual garantizado por la red FinGo!`;
    } else {
        tip = "Tu actividad es estable. Recuerda que mantener un fondo de emergencia de 3 meses es vital para resistir la volatilidad del mercado cuántico actual.";
    }

    advisorContainer.innerHTML = `
        <div class="tip-item">
            <strong>🤖 Tip de FinGo!:</strong><br>
            ${tip}
        </div>
    `;
}

function logout() {
    localStorage.removeItem('fingo_user');
    window.location.href = 'index.html';
}

window.onclick = function(event) {
    if (event.target == editModal) {
        closeModal();
    }
}
