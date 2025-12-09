const express = require('express');
const Project = require('../models/Project');
const adminAuth = require('../middleware/adminAuth');

const router = express.Router();

// Public: get all projects
router.get('/', async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json(projects);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin: create project
router.post('/', adminAuth, async (req, res) => {
  try {
    const { name, description, imageUrl } = req.body;

    if (!name || !description || !imageUrl) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const project = await Project.create({ name, description, imageUrl });
    res.status(201).json(project);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Optional: update project
router.put('/:id', adminAuth, async (req, res) => {
  try {
    const { name, description, imageUrl } = req.body;

    const updated = await Project.findByIdAndUpdate(
      req.params.id,
      { name, description, imageUrl },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: 'Project not found' });
    }

    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Optional: delete project
router.delete('/:id', adminAuth, async (req, res) => {
  try {
    const deleted = await Project.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Project not found' });
    }
    res.json({ message: 'Project deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
