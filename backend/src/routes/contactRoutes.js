const express = require('express');
const Contact = require('../models/Contact');
const adminAuth = require('../middleware/adminAuth');

const router = express.Router();

// Public: submit contact form
router.post('/', async (req, res) => {
  try {
    const { fullName, email, mobile, city } = req.body;

    if (!fullName || !email || !mobile || !city) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const contact = await Contact.create({ fullName, email, mobile, city });
    res.status(201).json({ message: 'Contact saved', contact });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin: get all contact submissions
router.get('/', adminAuth, async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json(contacts);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
