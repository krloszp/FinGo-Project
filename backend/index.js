const express = require('express');
const cors = require('cors');
const { initDB, User, Transaction } = require('./database');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Auth Endpoints
app.post('/api/login', async (req, res) => {
  const { username, password } = req.body;
  try {
    const user = await User.findOne({ where: { username, password } });
    if (user) {
      res.json({
        success: true,
        user: {
          id: user.id,
          username: user.username,
          full_name: user.full_name
        }
      });
    } else {
      res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Transaction Endpoints
app.get('/api/transactions', async (req, res) => {
  try {
    const transactions = await Transaction.findAll({ order: [['date', 'DESC']] });
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.post('/api/transactions', async (req, res) => {
  const { id, description, amount, type, date } = req.body;
  try {
    if (id) {
      // Update
      await Transaction.update({ description, amount, type, date }, { where: { id } });
      res.json({ success: true });
    } else {
      // Create
      await Transaction.create({ description, amount, type, date });
      res.json({ success: true });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.post('/api/transactions/delete', async (req, res) => {
  const { id } = req.body;
  try {
    await Transaction.destroy({ where: { id } });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Start Server
initDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Express Server FinGo! running at http://localhost:${PORT}`);
  });
});
