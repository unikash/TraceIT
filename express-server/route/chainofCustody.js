const express = require('express');
const router = express.Router();
const { Evidence, CustodyLog } = require('../models');

// Add custody log
router.post('/log', async (req, res) => {
  try {
    const { evidenceId, fromUser, toUser, purpose, digitalSignature } = req.body;
    const log = await CustodyLog.create({ evidenceId, fromUser, toUser, purpose, digitalSignature });
    res.status(201).json({ message: 'Custody log added', log });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get custody logs for evidence
router.get('/:evidenceId', async (req, res) => {
  try {
    const logs = await CustodyLog.findAll({ where: { evidenceId: req.params.evidenceId }, order: [['timestamp', 'ASC']] });
    res.json(logs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
