const reviews = require("../models/review.js");
const Listing = require("../models/listing.js");

module.exports.addreview=async (req, res) => {
  let listing = await Listing.findById(req.params.id)
  let newreview = new reviews(req.body.review)
  newreview.author=req.user._id;
  console.log(newreview)
  listing.review.push(newreview);
  await newreview.save();
  await listing.save();
  res.redirect(`/listings/${listing._id}`)
}
module.exports.delete=async (req, res) => {
  let { id, reviewid } = req.params;
  await Listing.findByIdAndUpdate(id, { $pull: { review: reviewid } })
  await reviews.findByIdAndDelete(reviewid);
  res.redirect(`/listings/${id}`)
}