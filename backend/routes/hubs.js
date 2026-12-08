const router = require('express').Router();
const Hub = require('../models/Hub');
const authGuard = require('../middleware/authGuard');
const authorize = require('../middleware/authorize');

router.get('/', async (req, res) => {
  res.json({ success: true, hubs: await Hub.find() });
});

router.patch('/:id', authGuard, authorize('agent'), async (req, res) => {
  const hub = await Hub.findById(req.params.id);
  if (!hub) return res.status(404).json({ success: false, message: 'Hub not found' });
  hub.isOperational = !hub.isOperational;
  await hub.save();
  res.json({ success: true, hub });
});

module.exports = router;
