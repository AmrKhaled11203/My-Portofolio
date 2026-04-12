const mongoose = require('mongoose');

const uri = "mongodb+srv://Amr:Amr@portfolio.shgv544.mongodb.net/?appName=Portfolio";

mongoose.connect(uri)
  .then(() => {
    console.log("Connected successfully");
    process.exit(0);
  })
  .catch((err) => {
    console.error("Connection error:");
    console.error(err);
    process.exit(1);
  });
