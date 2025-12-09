const express = require('express');
const Subscriber = require('../models/Subscriber');
const adminAuth = require('../middleware/adminAuth');

const router = express.Router();

// Public: subscribe
router.post('/', async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: 'Email is required' });
    }

    // Upsert-like behavior to avoid duplicate error
    let existing = await Subscriber.findOne({ email });
    if (existing) {
      return res.status(200).json({ message: 'Already subscribed' });
    }

    const subscriber = await Subscriber.create({ email });
    res.status(201).json({ message: 'Subscribed', subscriber });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin: list all subscribers
router.get('/', adminAuth, async (req, res) => {
  try {
    const subs = await Subscriber.find().sort({ createdAt: -1 });
    res.json(subs);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
