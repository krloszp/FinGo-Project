// Estado de la aplicación
let transactions = JSON.parse(localStorage.getItem('fingo_transactions')) || [];
const userName = localStorage.getItem('fingo_user') || 'Usuario';

// Elementos del DOM
const transactionForm = document.getElementById('transaction-form');
const editForm = document.getElementById('edit-form');
const editModal = document.getElementById('edit-modal');

// Inicialización
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('display-name').textContent = userName;
    updateUI();
});

// Manejo de formulario (Crear)
transactionForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const type = document.getElementById('t-type').value;
    const desc = document.getElementById('t-desc').value;
    const amount = parseFloat(document.getElementById('t-amount').value);
    
    const newTransaction = {
        id: Date.now(),
        date: new Date().toLocaleDateString(),
        type,
        desc,
        amount
    };

    transactions.push(newTransaction);
    saveAndRefresh();
    e.target.reset();
});

// Manejo de edición (Actualizar)
editForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = parseInt(document.getElementById('edit-id').value);
    const type = document.getElementById('edit-type').value;
    const desc = document.getElementById('edit-desc').value;
    const amount = parseFloat(document.getElementById('edit-amount').value);

    transactions = transactions.map(t => 
        t.id === id ? { ...t, type, desc, amount } : t
    );

    saveAndRefresh();
    closeModal();
});

function updateUI() {
    const tBody = document.getElementById('t-body');
    const balanceEl = document.getElementById('total-balance');
    const incomeEl = document.getElementById('total-income');
    const expenseEl = document.getElementById('total-expense');

    let income = 0;
    let expense = 0;

    tBody.innerHTML = '';
    
    transactions.slice().reverse().forEach(t => {
        const row = document.createElement('tr');
        const isIncome = t.type === 'income';
        
        if (isIncome) income += t.amount;
        else expense += t.amount;

        row.innerHTML = `
            <td>${t.date}</td>
            <td>${t.desc}</td>
            <td class="${isIncome ? 'text-success' : 'text-error'}">${isIncome ? 'Ingreso' : 'Gasto'}</td>
            <td>$${t.amount.toLocaleString()}</td>
            <td>
                <button onclick="openEditModal(${t.id})" class="btn-icon btn-edit" title="Editar">✏️</button>
                <button onclick="deleteTransaction(${t.id})" class="btn-icon btn-delete" title="Eliminar">🗑️</button>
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

function saveAndRefresh() {
    localStorage.setItem('fingo_transactions', JSON.stringify(transactions));
    updateUI();
}

function deleteTransaction(id) {
    if (confirm('¿Estás seguro de eliminar esta transacción?')) {
        transactions = transactions.filter(t => t.id !== id);
        saveAndRefresh();
    }
}

function openEditModal(id) {
    const t = transactions.find(t => t.id === id);
    if (!t) return;

    document.getElementById('edit-id').value = t.id;
    document.getElementById('edit-type').value = t.type;
    document.getElementById('edit-desc').value = t.desc;
    document.getElementById('edit-amount').value = t.amount;

    editModal.style.display = 'block';
}

function closeModal() {
    editModal.style.display = 'none';
}

// Innovación: Asesor IA 2026
function generateAdvice() {
    const advisorContainer = document.getElementById('tips-container');
    const initialText = document.querySelector('.advisor-content p') || { style: {} };
    
    if (transactions.length === 0) {
        if (initialText.style) initialText.style.display = 'block';
        advisorContainer.innerHTML = '';
        return;
    }
    
    if (initialText.style) initialText.style.display = 'none';
    const lastT = transactions[transactions.length - 1];
    let tip = "";

    if (lastT.type === 'expense' && lastT.amount > 100) {
        tip = "Detecto un gasto considerable. En el 2026, optimizar tus micro-pagos de suscripciones podría ahorrarte $50 mensuales para invertirlos en ETFs de energía limpia.";
    } else if (lastT.type === 'income') {
        tip = `¡Excelente ingreso! Si destinas el 20% de estos $${lastT.amount} a staking de stablecoins hoy, podrías generar un rendimiento del 8% anual garantizado por la red FinGo!`;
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

// Cerrar modal al hacer clic fuera de él
window.onclick = function(event) {
    if (event.target == editModal) {
        closeModal();
    }
}
