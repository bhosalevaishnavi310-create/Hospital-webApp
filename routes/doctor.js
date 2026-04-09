const express = require("express");
const Doctor = require("../models/doctor");
const router = express.Router();


router.post("/doctors", async (req, res) => {
    try{
    const { name,specialization,image,about,fees,location,experience } = req.body;
    //  await newDoctor.save();
     await Doctor.create({ name,specialization,image,about,fees,location,experience  });
    res.redirect("/doctors");
    }catch(e){
        console.log("error saving doctor:",e);
    }
});
router.get("/doctors",async(req,res)=>{
const doctors=await Doctor.find({});
res.render("doctors/index",{doctors});
});
router.get("/doctors/new",(req,res)=>{
    res.render("doctors/new");
});
router.get("/doctors/:id",async(req,res)=>{
    const doctor=await Doctor.findById(req.params.id);
    res.render("doctors/show",{doctor});
});

router.get("/doctors/:id/edit", async (req, res) => {
    const doctor = await Doctor.findById(req.params.id);
    res.render("doctors/edit", { doctor });
});
router.post("/doctors/:id/update",async(req,res)=>{
    await Doctor.findByIdAndUpdate(req.params.id,req.body);
    res.redirect(`/doctors/${req.params.id}`);
});
router.delete("/doctors/:id",async(req,res)=>{
    await Doctor.findByIdAndDelete(req.params.id);
    res.redirect("/doctors");
});

module.exports = router;