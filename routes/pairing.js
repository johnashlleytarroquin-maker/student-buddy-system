const express = require('express');
const jwt = require('jsonwebtoken');
const { User, Assignment } = require('../models');
const router = express.Router();

// Middleware to verify JWT
const authenticate = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'No token' });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch { res.status(401).json({ error: 'Invalid token' }); }
};

// Suggest mentors for mentee (exact major match first)
router.get('/suggest', authenticate, async (req, res) => {
  if (req.user.role !== 'Mentee') return res.status(403).json({ error: 'Mentees only' });
  const mentee = await User.findByPk(req.user.id);
  const mentors = await User.findAll({
    where: { role: 'Mentor', major: mentee.major }, // Simple exact match [web:2]
    order: [['id', 'ASC']]
  });
  res.json(mentors.slice(0, 3)); // Top 3
});

// Create pairing (Admin/Mentee)
router.post('/', authenticate, async (req, res) => {
  if (!['Admin', 'Mentee'].includes(req.user.role)) return res.status(403).json({ error: 'Unauthorized' });
  const assignment = await Assignment.create(req.body);
  res.json(assignment);
});

module.exports = router;
