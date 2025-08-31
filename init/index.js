const mongoose = require("mongoose");
const listing = require("../models/listing.js");
const objdata = require("./data.js"); 

main()
  .then(() => console.log("Connected"))
  .catch(() => console.log("Connection failure"));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/wonder');
}

const initdata = async () => {
  try {
    // Clear existing listings
    await listing.deleteMany({});

    // Attach owner to each object
    const newData = objdata.data.map((obj) => ({
      ...obj,
      owner: "68a998797c32b2c9f2e9831d" 
    }));

    // Insert into DB
    await listing.insertMany(newData);

    console.log("Data inserted");

    mongoose.connection.close(); // close connection
  } catch (err) {
    console.log(err);
  }
};

initdata();
