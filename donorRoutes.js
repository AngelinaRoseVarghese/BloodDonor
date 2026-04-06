const express = require("express");
const router = express.Router();
const Donor = require("../models/donor");

// Add donor
router.post("/add", async (req, res) => {
    try {
        const donor = new Donor({
            ...req.body,
            available: true   // ✅ default available
        });

        await donor.save();
        res.send("Donor Added");
    } catch (err) {
        res.status(500).send(err);
    }
});
// Get all donors
router.get("/", async (req, res) => {
    const donors = await Donor.find();
    res.json(donors);
});

// Search donors
router.get("/search", async (req, res) => {
    const { bloodGroup, location } = req.query;

    const donors = await Donor.find({
        bloodGroup: bloodGroup,
        location: location
    });

    res.json(donors);
});

module.exports = router;
// Toggle availability
router.put("/toggle/:id", async (req, res) => {
    try {
        const donor = await Donor.findById(req.params.id);
        donor.available = !donor.available;
        await donor.save();

        res.json(donor);
    } catch (err) {
        res.status(500).send(err);
    }
});