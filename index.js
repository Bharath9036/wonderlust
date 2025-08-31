if(process.env.NODE_ENV!="production"){
  require('dotenv').config()
}


const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const expresserrors = require("./utils/expressErrors.js");
const listings = require("./routes/listing.js")
const review= require("./routes/review.js")
const userrouter= require("./routes/user.js")
const icons= require("./routes/icons.js")
const session = require("express-session");
const MongoStore = require('connect-mongo');
const flash=require("connect-flash")
//related to passport
const passport=require("passport");
const local=require("passport-local")
const user=require("./models/user.js")
const Listing = require("./models/listing.js");
const url=process.env.ATLAS_DB

const store=MongoStore.create({
  mongoUrl:url,
  crypto: {
    secret:process.env.SECRET
  },
  touchAfter:24*3600,
})
store.on("error",()=>{
  console.log("error");
})
app.use(session({
  store,
  secret:process.env.SECRET,      // used to sign session ID cookie
  resave: false,               // don’t save session if unmodified
  saveUninitialized: true,     // save new sessions
  cookie: {
    expires: new Date(Date.now() + 7*24*60*60*1000),
    maxAge:7*24*60*60*1000,
     httpOnly:true
     }    
}));
app.use(flash())
//middleware for flash
app.use(passport.initialize());
app.use(passport.session())
app.use((req,res,next)=>{
  res.locals.success=req.flash("success")
  res.locals.error=req.flash("error")
  res.locals.user=req.user;//stores current user as a name "user"
  next();
})
//passort

passport.use(new local(user.authenticate()))
passport.serializeUser(user.serializeUser());
passport.deserializeUser(user.deserializeUser());

// Middleware
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.engine("ejs", ejsMate);

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

const port = 3000;

// MongoDB connection
main()
  .then(() => console.log("Connected to MongoDB"))
  .catch(() => console.log("Connection failure"));

async function main() {
  await mongoose.connect(url);
}

// Routes
app.get("/", (req, res) => {
  res.redirect("/listings");
});


//listings
app.use("/listings", listings)

//reviews
app.use("/listings/:id/review",review)

//user
app.use("/",userrouter)
//icons
app.use("/icons",icons)

//search
app.get("/search",async(req,res)=>{
  let data=req.query.data;
  const result=await Listing.find({
    $or:[
       { title: { $regex: data, $options: "i" } },
      { country: { $regex: data, $options: "i" } },
      { location: { $regex: data, $options: "i" } }
    ]
  })
  res.render("listings/search",{result})
})

//demo of passport
app.get("/demo",async(req,res)=>{
  let fakeuser=new user({
    email:"bharath@123",
    username:"bharath"
  });
  let register=await user.register(fakeuser,"abc")
  res.send(register)
})


// 404 handler
app.use((req, res, next) => {
  next(new expresserrors(404, "Page not found"));
});

// Error handler
app.use((err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }
  const { statusCode = 500, message = "Something went wrong" } = err;
  res.status(statusCode).render("listings/errors", { message })
  // res.status(statusCode).send(message);
});

// Start server
app.listen(port, () => {
  console.log(`App is listening on port ${port}`);
});
