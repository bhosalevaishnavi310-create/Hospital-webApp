const express = require("express");
const app = express();
const mongoose = require("mongoose");
const session = require("express-session");
const flash = require("connect-flash");
const methodOverride = require("method-override");
const path=require("path");
const engine=require("ejs-mate");

mongoose.connect("mongodb://127.0.0.1:27017/hospitalPro")
.then(()=> console.log("DB Connected"))
.catch(err=> console.log(err));

app.engine("ejs",engine);
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"))
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));
app.use(express.static("public"));

app.use(session({
    secret:"supersecret",
    resave:false,
    saveUninitialized:false
}));

app.use(flash());

app.use((req,res,next)=>{
    res.locals.success=req.flash("success");
    res.locals.error=req.flash("error");
    next();
});

app.use(require("./routes/auth"));
app.use(require("./routes/doctor"));
app.use(require("./routes/appointment"));

app.get("/",(req,res)=>{
    res.redirect("/doctors");
});

app.listen(3000,()=>{
    console.log("Server 3000 Started");
});