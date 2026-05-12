const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const db = require('./db'); // 👈 MySQL connection

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// 🔑 SECRET KEY (real projects me .env me hoti hai)
const JWT_SECRET = 'my_super_secret_key';

// 🔐 LOGIN API (DATABASE SE)
app.post('/login', (req, res) => {
  const { email, password } = req.body;

  // 🔎 User check from DB
  const sql = 'SELECT * FROM users WHERE email = ? AND password = ?';

  db.query(sql, [email, password], (err, results) => {
    if (err) {
      return res.status(500).json({ error: err });
    }

    if (results.length === 0) {
      return res.status(401).json({
        message: 'Invalid email or password'
      });
    }

    // ✅ JWT TOKEN CREATE
    const token = jwt.sign(
      { id: results[0].id, email: results[0].email },
      JWT_SECRET,
      { expiresIn: '1h' }
    );

    res.json({ token });
  });
});

// 🔒 PROTECTED ROUTE
app.get('/profile', verifyToken, (req, res) => {
  res.json({
    message: 'Protected data accessed',
    user: req.user
  });
});

// 🛡 TOKEN VERIFY MIDDLEWARE
function verifyToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(403).json({ message: 'Token missing' });
  }

  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(401).json({ message: 'Invalid token' });
    }

    req.user = decoded;
    next();
  });
}

// 🚀 SERVER START
app.listen(3000, () => {
  console.log('✅ Backend running on http://localhost:3000');
});
