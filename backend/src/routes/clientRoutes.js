const express = require('express');
const Client = require('../models/Client');
const adminAuth = require('../middleware/adminAuth');

const router = express.Router();

// Public: get all clients
router.get('/', async (req, res) => {
  try {
    const clients = await Client.find().sort({ createdAt: -1 });
    res.json(clients);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin: create client
router.post('/', adminAuth, async (req, res) => {
  try {
    const { name, designation, description, imageUrl } = req.body;

    if (!name || !designation || !description || !imageUrl) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const client = await Client.create({
      name,
      designation,
      description,
      imageUrl
    });

    res.status(201).json(client);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Optional: update
router.put('/:id', adminAuth, async (req, res) => {
  try {
    const { name, designation, description, imageUrl } = req.body;

    const updated = await Client.findByIdAndUpdate(
      req.params.id,
      { name, designation, description, imageUrl },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: 'Client not found' });
    }

    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Optional: delete
router.delete('/:id', adminAuth, async (req, res) => {
  try {
    const deleted = await Client.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Client not found' });
    }
    res.json({ message: 'Client deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
