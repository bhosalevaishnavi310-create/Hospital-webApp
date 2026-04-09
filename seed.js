const mongoose = require("mongoose");
const Doctor = require("./models/doctor");
const data = require("./data");

mongoose.connect("mongodb://127.0.0.1:27017/hospitalPro");

const seedDB = async()=>{
    await Doctor.deleteMany({});
    await Doctor.insertMany(data);
    console.log("Data Seeded");
};

seedDB().then(()=>{
    mongoose.connection.close();
});