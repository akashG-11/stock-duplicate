const express = require('express');
const bcrypt = require('bcrypt');
const db = require('../db/database');

const router = express.Router(); // ✅ EXPRESS ROUTER

router.post('/login', async (req, res) => {
  console.log('REQ BODY:', req.body);
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password required' });
    }

    const user = db.prepare(`
      SELECT users.id, users.name, users.email, users.password_hash, roles.role_name
      FROM users
      LEFT JOIN roles ON users.role_id = roles.id
      WHERE users.email = ? AND users.is_active = 1
    `).get(email);

    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    res.json({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role_name
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
  

});

module.exports = router;
