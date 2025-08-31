const Listing = require("../models/listing.js");
module.exports.index=async (req, res) => {
  const data = await Listing.find({});
  res.render("listings/index", { data });
}
module.exports.show=async (req, res) => {
  const { id } = req.params;
  const data = await Listing.findById(id).populate({path:"review",populate:{path:"author"}}).populate("owner");
  if(!data){
    req.flash("error","listing not available")
    res.redirect("/listings");
  }
  if (!data) throw new expresserrors(404, "Listing not found");
  res.render("listings/show", { data });
}
module.exports.newform= (req, res) => {
  res.render("listings/new");
}
module.exports.create=async (req, res) => {
  let url=req.file.path;
  let filename=req.file.filename;
  const newListing = new Listing(req.body.listing);
  newListing.owner=req.user._id;
  newListing.image={url,filename};
  await newListing.save();
  req.flash("success","new listing created")
  res.redirect("/listings");
}
module.exports.edit=async (req, res) => {
  const { id } = req.params;
  const data = await Listing.findById(id);
  if(!data){
    req.flash("error","listing not available")
    res.redirect("/listings");
  }
  if (!data) throw new expresserrors(404, "Listing not found");
  res.render("listings/edit", { data });
}
module.exports.update=async (req, res) => {
  const { id } = req.params;
  const updates = req.body.listing;
  let newlisting=await Listing.findByIdAndUpdate(id,{...updates})
  if(typeof req.file!=="undefined"){
    let url=req.file.path;
    let filename=req.file.filename;
    newlisting.image={url,filename};
    newlisting.save()
    }
  req.flash("success"," listing is updated")
  res.redirect(`/listings/${id}`);
}
module.exports.delete=async (req, res) => {
  const { id } = req.params;
  const deleted = await Listing.findByIdAndDelete(id);
  if (!deleted) throw new expresserrors(404, "Listing not found");
  req.flash("success"," listing is deleted")
  res.redirect("/listings");
}