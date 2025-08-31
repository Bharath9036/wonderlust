const { ref } = require("joi");
const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review.js");
const { listingSchema } = require("../joischema");

const ListingSchema = new Schema({
  title: {
    type: String,
    required: true
  },
  description: String,
  image: {
    url:String,
    filename:String
  },
  price: {
    type: Number,
    required: true
  },
  location: {
    type: String,
   required: true
  },
  country: {
    type: String,
   required: true
  },
  // creating relation one to many
  review:[
    {
    type:Schema.Types.ObjectId,
    ref:"review"
  }
],
owner:{
    type:Schema.Types.ObjectId,
    ref:"user"
},
category: {
  type: String,
  enum: ["trending", "beach", "room","iconiccities","amazingpools","surfing","trecking","camping","near","bangalore","himalaya"],
  default: "room"
}
});

ListingSchema.post("findOneAndDelete", async function (listing) {
  if (listing) {
    await Review.deleteMany({ _id: { $in: listing.review } });
  }
});
const Listing = mongoose.model("Listing", ListingSchema);
module.exports = Listing;
