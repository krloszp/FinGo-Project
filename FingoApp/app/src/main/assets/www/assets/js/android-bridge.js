/**
 * FinGo! Android Bridge & API Simulator
 * Intercepta las llamadas a /api/ y las procesa localmente usando localStorage.
 * Esto permite que la app de Android funcione sin el servidor Python.
 */

(function() {
    console.log("FinGo! Android Bridge iniciado.");

    // Simulación de base de datos en localStorage
    const getDB = (key) => JSON.parse(localStorage.getItem(key) || '[]');
    const saveDB = (key, data) => localStorage.setItem(key, JSON.stringify(data));

    // Interceptar la función fetch global
    const originalFetch = window.fetch;

    window.fetch = async (url, options = {}) => {
        const path = typeof url === 'string' ? url : url.url;
        
        if (!path.includes('/api/')) {
            return originalFetch(url, options);
        }

        console.log(`Interceptando API: ${path}`, options);
        
        let responseData = { success: false, message: "Endpoint no implementado en bridge" };
        let status = 200;

        try {
            const body = options.body ? JSON.parse(options.body) : null;

            if (path.includes('/api/login')) {
                const users = getDB('fingo_users_db');
                const user = users.find(u => u.username === body.username && u.password === body.password);
                if (user) {
                    responseData = { success: true, user: { id: user.id, username: user.username, full_name: user.full_name } };
                } else {
                    status = 401;
                    responseData = { success: false, message: "Usuario o clave incorrectos" };
                }
            } 
            else if (path.includes('/api/register')) {
                const users = getDB('fingo_users_db');
                if (users.find(u => u.username === body.username)) {
                    status = 400;
                    responseData = { success: false, message: "El usuario ya existe" };
                } else {
                    const newUser = { ...body, id: Date.now() };
                    users.push(newUser);
                    saveDB('fingo_users_db', users);
                    responseData = { success: true, message: "Registrado con éxito" };
                }
            }
            else if (path.includes('/api/transactions')) {
                let transactions = getDB('fingo_transactions_db');
                
                if (options.method === 'POST') {
                    if (body.id) {
                        // Update
                        transactions = transactions.map(t => t.id === body.id ? { ...t, ...body } : t);
                    } else {
                        // Create
                        const newT = { ...body, id: Date.now() };
                        transactions.push(newT);
                    }
                    saveDB('fingo_transactions_db', transactions);
                    responseData = { success: true };
                } else {
                    // GET (list)
                    const urlParams = new URLSearchParams(path.split('?')[1]);
                    const userId = urlParams.get('user_id');
                    responseData = transactions.filter(t => t.user_id == userId);
                }
            }
            else if (path.includes('/api/transactions/delete')) {
                let transactions = getDB('fingo_transactions_db');
                transactions = transactions.filter(t => t.id !== body.id);
                saveDB('fingo_transactions_db', transactions);
                responseData = { success: true };
            }

            // Crear una respuesta simulada
            return new Response(JSON.stringify(responseData), {
                status: status,
                headers: { 'Content-Type': 'application/json' }
            });

        } catch (e) {
            console.error("Error en Android Bridge:", e);
            return new Response(JSON.stringify({ success: false, message: "Error interno del bridge" }), {
                status: 500
            });
        }
    };
})();
