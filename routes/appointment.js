const isLoggedIn = require("../middleware/isloggedIn");
const express = require("express");
const Appointment = require("../models/appointment");
const Doctor = require("../models/doctor");
const router = express.Router();

router.get("/book/:id", isLoggedIn, async(req,res)=>{
    const doctor=await Doctor.findById(req.params.id);
    res.render("appointments/new",{doctor});
});

router.post("/book/:id", isLoggedIn, async(req,res)=>{
    await Appointment.create({
        patientName:req.session.user.username,
        date:req.body.date,
        doctor:req.params.id
    });
    res.redirect("/appointments");
});

router.get("/appointments", isLoggedIn, async(req,res)=>{
    const appointments = await Appointment.find({ 
        patientName: req.session.user.username 
    }).populate("doctor");

    res.render("appointments/index",{appointments});
});
router.delete("/appointments/:id", isLoggedIn, async(req,res)=>{
    await Appointment.findByIdAndDelete(req.params.id);
    res.redirect("/appointments");
});

module.exports = router;