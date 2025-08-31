
const Listing = require("./models/listing.js");
const reviews = require("./models/review.js");
const expresserrors = require("./utils/expressErrors.js");
const { listingSchema,reviewschema} = require("./joischema.js");
module.exports.isLoggedIn = (req, res, next) => {
    if (!req.isAuthenticated()) {
        req.session.redirecturl=req.originalUrl;
        req.flash("error", "You must be logged in first!");
        return res.redirect("/login"); 
    }
    next(); 
};
module.exports.saveredirecturl=(req,res,next)=>{
    if(req.session.redirecturl){
        res.locals.redirecturl=req.session.redirecturl;
    }
    next();
}

module.exports.isowner=async (req,res,next)=>{
   const { id } = req.params;
  const data = await Listing.findById(id);
  if(!data.owner._id.equals(res.locals.user._id)){
    req.flash("error","you are not owner")
   return res.redirect(`/listings/${id}`);
  }
  next();
}
module.exports.isauthor=async (req,res,next)=>{
   let { id, reviewid } = req.params;
  const data = await reviews.findById(reviewid);
  if(!data.author._id.equals(res.locals.user._id)){
    req.flash("error","you are not author")
   return res.redirect(`/listings/${id}`);
  }
  next();
}

module.exports. validatelisting=(req,res,next)=>{
let {error} = listingSchema.validate(req.body);
if (error) {
  throw new expresserrors(400, error);
}else{
  next()
}
}

module.exports. validatereview = (req, res, next) => {
  let { error } = reviewschema.validate(req.body);
  if (error) {
    throw new expresserrors(400, error);
  } else {
    next()
  }
}