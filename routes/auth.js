const express = require("express");
const bcrypt = require("bcrypt");
const User = require("../models/user");
const router = express.Router();

router.get("/register", (req, res) => {
    res.render("register");
});

router.post("/register", async (req, res) => {
    const { username, password, role } = req.body;
    const hash = await bcrypt.hash(password, 10);
    await User.create({ username, password: hash, role });
    res.redirect("/login");
});

router.get("/login", (req, res) => {
    res.render("login");
});

router.post("/login", async (req, res) => {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    User.findOne({username});
    if(!user) {
        return res.send("User not found! please register first.")
    }
    const valid = await bcrypt.compare(password, user.password);

    if(valid){
        req.session.user = user;
        res.redirect("/");
    } else {
        res.send("Invalid Credentials");
    }
});

module.exports = router;