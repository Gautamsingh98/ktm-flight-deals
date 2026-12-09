
const express = require('express');
const router = express.Router();

const Destination = require('../app/models/Destination');
const protectAdmin = require('../middleware/authMiddleware');

// GET all destinations - Public
router.get('/', async (req, res) => {
    try {
        const destinations = await Destination.find().sort({ createdAt: -1 });
        res.status(200).json(destinations);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET single destination - Public
router.get('/:id', async (req, res) => {
    try {
        const destination = await Destination.findById(req.params.id);

        if (!destination) {
            return res.status(404).json({ message: 'Destination not found' });
        }

        res.status(200).json(destination);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ADD destination - Admin only
router.post('/', protectAdmin, async (req, res) => {
    try {
        const destination = await Destination.create(req.body);
        res.status(201).json(destination);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// UPDATE destination - Admin only
router.put('/:id', protectAdmin, async (req, res) => {
    try {
        const destination = await Destination.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!destination) {
            return res.status(404).json({ message: 'Destination not found' });
        }

        res.status(200).json(destination);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// DELETE destination - Admin only
router.delete('/:id', protectAdmin, async (req, res) => {
    try {
        const destination = await Destination.findByIdAndDelete(req.params.id);

        if (!destination) {
            return res.status(404).json({ message: 'Destination not found' });
        }

        res.status(200).json({
            message: 'Destination deleted successfully'
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
