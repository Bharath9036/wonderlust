const user=require("../models/user.js");
module.exports.signup=async(req,res)=>{
    try{
        let {username,email,password}=req.body;
    let newuser=new user({username,email})
    let newu=await user.register(newuser,password);
    req.login(newu,(err)=>{
        if(err){
            return next(err)
        }
        req.flash("success","user registered successfully")
        res.redirect("/listings")
    }) 
    }
    catch(e){
        req.flash("error",e.message)
        res.redirect("/signup")
    }

}

module.exports.login=async(req,res)=>{
req.flash("success","welcome")
let redirecturl=res.locals.redirecturl||"/listings"
res.redirect(redirecturl)
}

module.exports.logout=(req,res,next)=>{
    req.logOut((err)=>{
        if(err){
            next();
        }
        req.flash("success","you logged out")
        res.redirect("/listings")
    })
}