<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>FinGo! - Panel de Control 2026</title>
    <link rel="stylesheet" href="style.css">
</head>
<body class="dashboard-page">
    <nav class="glass dashboard-nav animate-fade-in">
        <div class="nav-content">
            <h2 class="orbitron neon-text">FinGo!</h2>
            <div class="user-info">
                <span id="display-name">Usuario</span>
                <button onclick="logout()" class="logout-btn">Salir</button>
            </div>
        </div>
    </nav>

    <main class="dashboard-container">
        <!-- Stats Row -->
        <section class="stats-grid animate-fade-in" style="animation-delay: 0.2s;">
            <div class="glass stat-card">
                <h3>Balance Total</h3>
                <p id="total-balance" class="stat-value neon-text">$0.00</p>
            </div>
            <div class="glass stat-card">
                <h3>Ingresos</h3>
                <p id="total-income" class="stat-value text-success">$0.00</p>
            </div>
            <div class="glass stat-card">
                <h3>Gastos</h3>
                <p id="total-expense" class="stat-value text-error">$0.00</p>
            </div>
        </section>

        <section class="main-grid">
            <!-- Transaction Form -->
            <div class="glass card-container animate-fade-in" style="animation-delay: 0.4s;">
                <h3 class="orbitron">Nueva Transacción</h3>
                <form id="transaction-form" class="transaction-form">
                    <div class="input-group">
                        <label>Tipo</label>
                        <select id="t-type">
                            <option value="income">Ingreso</option>
                            <option value="expense">Gasto</option>
                        </select>
                    </div>
                    <div class="input-group">
                        <label>Concepto</label>
                        <input type="text" id="t-desc" placeholder="Ej. Crypto Dividendos" required>
                    </div>
                    <div class="input-group">
                        <label>Monto ($)</label>
                        <input type="number" id="t-amount" placeholder="0.00" step="0.01" required>
                    </div>
                    <button type="submit" class="neon-button">Registrar</button>
                </form>
            </div>

            <!-- Financial Advisor Innovation -->
            <div class="glass card-container advisor-card animate-fade-in" style="animation-delay: 0.6s;">
                <h3 class="orbitron neon-text">Asesor IA 2026</h3>
                <div id="advisor-content" class="advisor-content">
                    <p class="text-dim">Registra algunas transacciones para recibir consejos de inversión personalizados.</p>
                </div>
                <div id="tips-container" class="tips-container"></div>
            </div>
        </section>

        <!-- History -->
        <section class="glass history-card animate-fade-in" style="animation-delay: 0.8s;">
            <h3 class="orbitron">Historial de Movimientos</h3>
            <div class="table-wrapper">
                <table id="transaction-table">
                    <thead>
                        <tr>
                            <th>Fecha</th>
                            <th>Concepto</th>
                            <th>Tipo</th>
                            <th>Monto</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody id="t-body">
                        <!-- Rows added by JS -->
                    </tbody>
                </table>
            </div>
        </section>
    </main>

    <!-- Edit Modal -->
    <div id="edit-modal" class="modal">
        <div class="glass modal-content card-container">
            <span class="close-modal" onclick="closeModal()">&times;</span>
            <h3 class="orbitron neon-text">Editar Transacción</h3>
            <form id="edit-form" class="transaction-form">
                <input type="hidden" id="edit-id">
                <div class="input-group">
                    <label>Tipo</label>
                    <select id="edit-type">
                        <option value="income">Ingreso</option>
                        <option value="expense">Gasto</option>
                    </select>
                </div>
                <div class="input-group">
                    <label>Concepto</label>
                    <input type="text" id="edit-desc" required>
                </div>
                <div class="input-group">
                    <label>Monto ($)</label>
                    <input type="number" id="edit-amount" step="0.01" required>
                </div>
                <button type="submit" class="neon-button">Guardar Cambios</button>
            </form>
        </div>
    </div>

    <style>
        .dashboard-page {
            padding: 2rem;
            background-image: 
                radial-gradient(circle at 50% 0%, rgba(112, 0, 255, 0.1) 0%, transparent 50%);
        }
        .dashboard-nav {
            margin-bottom: 2rem;
            padding: 1rem 2rem;
        }
        .nav-content {
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        .user-info {
            display: flex;
            align-items: center;
            gap: 1.5rem;
        }
        .logout-btn {
            background: transparent;
            border: 1px solid var(--text-dim);
            color: var(--text-dim);
            padding: 0.4rem 1rem;
            border-radius: 4px;
            cursor: pointer;
            transition: all 0.3s;
        }
        .logout-btn:hover {
            border-color: var(--error-red);
            color: var(--error-red);
        }
        .dashboard-container {
            max-width: 1200px;
            margin: 0 auto;
        }
        .stats-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 1.5rem;
            margin-bottom: 2rem;
        }
        .stat-card {
            padding: 1.5rem;
            text-align: center;
        }
        .stat-card h3 {
            font-size: 0.9rem;
            color: var(--text-dim);
            margin-bottom: 0.5rem;
        }
        .stat-value {
            font-size: 2rem;
            font-weight: 700;
        }
        .text-success { color: var(--success-green); }
        .text-error { color: var(--error-red); }

        .main-grid {
            display: grid;
            grid-template-columns: 1fr 1.5fr;
            gap: 1.5rem;
            margin-bottom: 2rem;
        }
        .card-container {
            padding: 2rem;
        }
        .card-container h3 {
            margin-bottom: 1.5rem;
            font-size: 1.1rem;
        }
        .transaction-form select, .transaction-form input {
            width: 100%;
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid var(--glass-border);
            padding: 0.8rem;
            border-radius: 8px;
            color: white;
            outline: none;
            margin-bottom: 1rem;
        }
        .transaction-form .neon-button {
            width: 100%;
        }

        .advisor-card {
            position: relative;
            overflow: hidden;
            border: 1px solid rgba(0, 242, 255, 0.3);
        }
        .advisor-content {
            margin-top: 1rem;
            font-size: 0.95rem;
            line-height: 1.5;
        }
        .tip-item {
            background: rgba(112, 0, 255, 0.1);
            border-left: 3px solid var(--primary-neon);
            padding: 1rem;
            margin-top: 1rem;
            border-radius: 4px;
            animation: fadeInUp 0.5s ease forwards;
        }

        .history-card {
            padding: 2rem;
        }
        .table-wrapper {
            overflow-x: auto;
        }
        table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 1rem;
        }
        th, td {
            text-align: left;
            padding: 1rem;
            border-bottom: 1px solid var(--glass-border);
        }
        th {
            color: var(--text-dim);
            font-size: 0.85rem;
            text-transform: uppercase;
        }

        @media (max-width: 768px) {
            .main-grid {
                grid-template-columns: 1fr;
            }
        }
    </style>

    <script src="app.js"></script>
</body>
</html>
