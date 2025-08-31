const express=require("express")
const router=express.Router();
const user=require("../models/user.js");
const wrapsync = require("../utils/wrapsync.js");
const passport = require("passport");
const {saveredirecturl}=require("../middleware.js")
const usercontroller=require("../controller/user.js")

router.get("/signup",(req,res)=>{
    res.render("user/signup");
})
router.post("/signup",wrapsync(usercontroller.signup))


router.get("/login",(req,res)=>{
    res.render("user/login");
})

router.post("/login",saveredirecturl,passport.authenticate("local",{
    failureRedirect:"/login",
    failureFlash:true,
}),usercontroller.login)
//logout
router.get("/logout",usercontroller.logout)


module.exports=router