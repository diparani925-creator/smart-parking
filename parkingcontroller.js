const Slot = require('../models/Slot');

// Get all slots
const getSlots = async (req, res) => {
    const slots = await Slot.find();
    res.json(slots);
};

// Book a parking slot
const bookSlot = async (req, res) => {
    const { slotNumber, vehicleNumber } = req.body;
    const slot = await Slot.findOne({ slotNumber });

    if (!slot) return res.status(404).json({ message: "Slot not found" });
    if (slot.isOccupied) return res.status(400).json({ message: "Slot already occupied" });

    slot.isOccupied = true;
    slot.vehicleNumber = vehicleNumber;
    slot.startTime = new Date();
    await slot.save();

    res.json({ message: "Slot booked successfully", slot });
};

// Free a slot
const freeSlot = async (req, res) => {
    const { slotNumber } = req.body;
    const slot = await Slot.findOne({ slotNumber });

    if (!slot) return res.status(404).json({ message: "Slot not found" });
    if (!slot.isOccupied) return res.status(400).json({ message: "Slot is already free" });

    slot.isOccupied = false;
    slot.endTime = new Date();
    slot.vehicleNumber = null;
    await slot.save();

    res.json({ message: "Slot freed successfully", slot });
};

module.exports = { getSlots, bookSlot, freeSlot };