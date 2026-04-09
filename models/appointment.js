const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema({
    patientName: String,
    doctor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Doctor"
    },
    date: String
});

module.exports = mongoose.model("appointment", appointmentSchema);