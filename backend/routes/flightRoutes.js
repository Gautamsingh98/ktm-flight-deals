
const express = require('express');
const router = express.Router();

const Flight = require('../app/models/Flight');
const protectAdmin = require('../middleware/authMiddleware');

// GET all flights - Public
router.get('/', async (req, res) => {
    try {
        const flights = await Flight.find().sort({ createdAt: -1 });
        res.status(200).json(flights);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET single flight - Public
router.get('/:id', async (req, res) => {
    try {
        const flight = await Flight.findById(req.params.id);

        if (!flight) {
            return res.status(404).json({ message: 'Flight not found' });
        }

        res.status(200).json(flight);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ADD flight - Admin only
router.post('/', protectAdmin, async (req, res) => {
    try {
        const flight = await Flight.create(req.body);
        res.status(201).json(flight);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// UPDATE flight - Admin only
router.put('/:id', protectAdmin, async (req, res) => {
    try {
        const flight = await Flight.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!flight) {
            return res.status(404).json({ message: 'Flight not found' });
        }

        res.status(200).json(flight);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// DELETE flight - Admin only
router.delete('/:id', protectAdmin, async (req, res) => {
    try {
        const flight = await Flight.findByIdAndDelete(req.params.id);

        if (!flight) {
            return res.status(404).json({ message: 'Flight not found' });
        }

        res.status(200).json({
            message: 'Flight deleted successfully'
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
