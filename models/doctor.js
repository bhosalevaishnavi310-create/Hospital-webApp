const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema({
    name: String,
    specialization: String,
    image:String,
    experience: Number,
    fees: Number,
    rating: Number,
    location: String,
    about: String,
   
});

module.exports = mongoose.model("Doctor", doctorSchema);