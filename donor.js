const mongoose = require("mongoose");

const donorSchema = new mongoose.Schema({
    name: String,
    bloodGroup: String,
    phone: String,
    location: String,
    lastDonated: Date,
    available: {
        type: Boolean,
        default: true   
    }
});

module.exports = mongoose.model("Donor", donorSchema);