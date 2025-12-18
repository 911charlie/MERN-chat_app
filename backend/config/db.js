const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.DB_URI);
    console.log("MongoDB Connected:", conn.connection.host);
  } catch (error) {
    console.log("MongoDB Not Connected", error);
    process.exit();
  }
};

module.exports = connectDB;

/* Better optimization */
/* import can only be used with type:module in package.json file,
else we should use require*/

// import mongoose from "mongoose";

// export default async function connectDB() {
//   try {
//     await mongoose.connect(process.env.DB_URI);
//     console.log("DB Connected Successfully");
//   } catch (error) {
//     console.log("MongoDB connection Failed", error);
//     process.exit();
//   }
// }
