const express = require('express');
const router = express.Router();

// Dummy user data for demonstration
const users = [
  {
    username: 'john',
    name: 'John Doe',
    email: 'john@example.com',
    phone: '1234567890',
    license: 'DL-1234567890'
  },
  {
    username: 'jane',
    name: 'Jane Smith',
    email: 'jane@example.com',
    phone: '9876543210',
    license: 'DL-0987654321'
  }
];

// GET /api/user/:username
router.get('/:username', (req, res) => {
  const user = users.find(u => u.username === req.params.username);
  if (user) {
    res.json(user);
  } else {
    res.status(404).json({ error: 'User not found' });
  }
});

module.exports = router;
