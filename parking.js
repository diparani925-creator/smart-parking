const express = require('express');
const router = express.Router();
const { bookSlot, freeSlot, getSlots } = require('../controllers/parkingController');

// Get all slots
router.get('/', getSlots);

// Book a slot
router.post('/book', bookSlot);

// Free a slot
router.post('/free', freeSlot);

module.exports = router;