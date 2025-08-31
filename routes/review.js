const express = require("express")
const router = express.Router({ mergeParams: true });
const reviews = require("../models/review.js");
const wrapasync = require("../utils/wrapsync.js");
const reviewcontroller = require("../controller/review.js")
const Listing = require("../models/listing.js");
const { isLoggedIn, isauthor, validatereview } = require("../middleware.js");

router.post("/", isLoggedIn, validatereview, wrapasync(reviewcontroller.addreview))

//delete review
router.delete("/:reviewid", isLoggedIn, isauthor, reviewcontroller.delete)
module.exports = router