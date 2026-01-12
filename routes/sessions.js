const express = require('express');
const jwt = require('jsonwebtoken');
const { Assignment, Session } = require('../models');
const router = express.Router();

// JWT middleware (copied from pairing.js)
const authenticate = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'No token' });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch { res.status(401).json({ error: 'Invalid token' }); }
};

router.post('/', authenticate, async (req, res) => {
  if (req.user.role !== 'Mentor') return res.status(403).json({ error: 'Mentors only' });
  
  // Verify active assignment
  const assignment = await Assignment.findOne({
    where: { mentor_id: req.user.id, id: req.body.assignment_id, status: 'Active' }
  });
  
  if (!assignment) return res.status(403).json({ error: 'No active assignment' });
  
  const session = await Session.create({
    assignment_id: req.body.assignment_id,
    date: req.body.date,
    duration: req.body.duration,
    summary: req.body.summary
  });
  
  res.json(session);
});

module.exports = router;
