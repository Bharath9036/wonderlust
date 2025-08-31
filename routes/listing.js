const express=require("express")
const router=express.Router();
const Listing = require("../models/listing.js");
const listingcontroller=require("../controller/listings.js")

const wrapasync = require("../utils/wrapsync.js");
const expresserrors = require("../utils/expressErrors.js");
const { isLoggedIn,isowner,validatelisting} = require("../middleware.js");
const multer  = require('multer')
const {storage}=require("../cloudconfig.js")
const upload = multer({ storage })

// INDEX - Show all listings
router.get("/", wrapasync(listingcontroller.index));

// NEW - Form to create listing
router.get("/new", isLoggedIn,listingcontroller.newform);

// SHOW - Show one listing
router.get("/:id", wrapasync(listingcontroller.show));

// CREATE - Add new listing to DB
router.post("/create", upload.single('listing[image]'),validatelisting ,wrapasync(listingcontroller.create));


// EDIT - Form to edit listing
router.get("/:id/edit", isLoggedIn,isowner,wrapasync(listingcontroller.edit));
// UPDATE - Update listing in DB
router.put("/:id",validatelisting, upload.single('listing[image]'),wrapasync(listingcontroller.update));

// DELETE - Remove listing from DB
router.delete("/:id",isLoggedIn,isowner, wrapasync(listingcontroller.delete));
module.exports=router;