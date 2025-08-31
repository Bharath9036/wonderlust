const express=require("express")
const router=express.Router();
const Listing = require("../models/listing.js");

router.get("/trending",async (req,res)=>{
    let result = await Listing.find({ category: "trending" });
    if (result.length === 0) {
      req.flash("error", "no listings in this icon");
      return res.redirect("/listings"); 
    }
    res.render("listings/icons",{result})
})
router.get("/room",async (req,res)=>{
    let result = await Listing.find({ category: "room" });
    if (result.length === 0) {
      req.flash("error", "no listings in this icon");
      return res.redirect("/listings"); 
    }
    res.render("listings/icons",{result})
})
router.get("/beach",async (req,res)=>{
    let result = await Listing.find({ category: "beach" });
    if (result.length === 0) {
      req.flash("error", "no listings in this icon");
      return res.redirect("/listings"); 
    }
    res.render("listings/icons",{result})
})
router.get("/himalaya",async (req,res)=>{
    let result = await Listing.find({ category: "himalaya" });
    if (result.length === 0) {
      req.flash("error", "no listings in this icon");
      return res.redirect("/listings"); 
    }
    res.render("listings/icons",{result})
})
router.get("/bangalore",async (req,res)=>{
    let result = await Listing.find({ category: "bangalore" });
    if (result.length === 0) {
      req.flash("error", "no listings in this icon");
      return res.redirect("/listings"); 
    }
    res.render("listings/icons",{result})
})
router.get("/iconiccities",async (req,res)=>{
    let result = await Listing.find({ category: "iconiccities" });
    if (result.length === 0) {
      req.flash("error", "no listings in this icon");
      return res.redirect("/listings"); 
    }
    res.render("listings/icons",{result})
})
router.get("/amazingpools",async (req,res)=>{
    let result = await Listing.find({ category: "amazingpools" });
    if (result.length === 0) {
      req.flash("error", "no listings in this icon");
      return res.redirect("/listings"); 
    }
    res.render("listings/icons",{result})
})
router.get("/surfing",async (req,res)=>{
    let result = await Listing.find({ category: "surfing" });
    if (result.length === 0) {
      req.flash("error", "no listings in this icon");
      return res.redirect("/listings"); 
    }
    res.render("listings/icons",{result})
})
router.get("/trecking",async (req,res)=>{
    let result = await Listing.find({ category: "trecking" });
    if (result.length === 0) {
      req.flash("error", "no listings in this icon");
      return res.redirect("/listings"); 
    }
    res.render("listings/icons",{result})
})
router.get("/camping",async (req,res)=>{
    let result = await Listing.find({ category: "camping" });
    if (result.length === 0) {
      req.flash("error", "no listings in this icon");
      return res.redirect("/listings"); 
    }
    res.render("listings/icons",{result})
})
router.get("/near",async (req,res)=>{
    let result = await Listing.find({ category: "near" });
    if (result.length === 0) {
      req.flash("error", "no listings in this icon");
      return res.redirect("/listings"); 
    }
    res.render("listings/icons",{result})
})


module.exports=router;