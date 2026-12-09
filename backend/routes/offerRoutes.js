
const express = require('express');
const router = express.Router();

const Offer = require('../app/models/Offer');
const protectAdmin = require('../middleware/authMiddleware');

// GET all offers - Public
router.get('/', async (req, res) => {
    try {
        const offers = await Offer.find().sort({ createdAt: -1 });
        res.status(200).json(offers);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET single offer - Public
router.get('/:id', async (req, res) => {
    try {
        const offer = await Offer.findById(req.params.id);

        if (!offer) {
            return res.status(404).json({ message: 'Offer not found' });
        }

        res.status(200).json(offer);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ADD offer - Admin only
router.post('/', protectAdmin, async (req, res) => {
    try {
        const offer = await Offer.create(req.body);
        res.status(201).json(offer);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// UPDATE offer - Admin only
router.put('/:id', protectAdmin, async (req, res) => {
    try {
        const offer = await Offer.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!offer) {
            return res.status(404).json({ message: 'Offer not found' });
        }

        res.status(200).json(offer);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// DELETE offer - Admin only
router.delete('/:id', protectAdmin, async (req, res) => {
    try {
        const offer = await Offer.findByIdAndDelete(req.params.id);

        if (!offer) {
            return res.status(404).json({ message: 'Offer not found' });
        }

        res.status(200).json({
            message: 'Offer deleted successfully'
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
