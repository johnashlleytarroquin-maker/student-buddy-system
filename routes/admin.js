const express = require('express');
const jwt = require('jsonwebtoken');
const { User, Assignment, Session, Resource } = require('../models');

const router = express.Router(); // ← THIS WAS MISSING!

// JWT Authentication middleware
const authenticate = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'No token provided' });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
};

// Apply authentication to all admin routes
router.use(authenticate);

// GET /api/admin/metrics - Admin dashboard metrics
router.get('/metrics', async (req, res) => {
  if (req.user.role !== 'Admin') {
    return res.status(403).json({ error: 'Admin access only' });
  }
  
  try {
    const totalUsers = await User.count();
    const activePairs = await Assignment.count({ where: { status: 'Active' } });
    const pendingPairs = await Assignment.count({ where: { status: 'Pending' } });
    const totalSessions = await Session.count();
    
    res.json({
      totalUsers,
      activePairs,
      pendingPairs,
      totalSessions
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch metrics' });
  }
});

// GET /api/admin/resources - Campus resources
router.get('/resources', async (req, res) => {
  try {
    const resources = await Resource.findAll();
    res.json(resources);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch resources' });
  }
});

// GET /api/admin/assignments - All assignments
router.get('/assignments', async (req, res) => {
  if (req.user.role !== 'Admin') {
    return res.status(403).json({ error: 'Admin access only' });
  }
  
  try {
    const assignments = await Assignment.findAll({
      include: [
        { model: User, as: 'mentee', attributes: ['id', 'name', 'major'] },
        { model: User, as: 'mentor', attributes: ['id', 'name', 'major'] }
      ]
    });
    res.json(assignments);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch assignments' });
  }
});

// PATCH /api/admin/assignments/:id - Approve/Reject
router.patch('/assignments/:id', async (req, res) => {
  if (req.user.role !== 'Admin') {
    return res.status(403).json({ error: 'Admin access only' });
  }
  
  try {
    const { status } = req.body;
    const [updated] = await Assignment.update(
      { status },
      { where: { id: req.params.id } }
    );
    
    if (updated) {
      const assignment = await Assignment.findByPk(req.params.id, {
        include: [
          { model: User, as: 'mentee', attributes: ['id', 'name'] },
          { model: User, as: 'mentor', attributes: ['id', 'name'] }
        ]
      });
      res.json(assignment);
    } else {
      res.status(404).json({ error: 'Assignment not found' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Failed to update assignment' });
  }
});

module.exports = router;
