const mongoose = require("mongoose");
const express=require("express")
const app=express()

async function connectDB() {
  try {
    await mongoose.connect(
      "mongodb+srv://librarytech_12:library123@cluster0.c1vt3m0.mongodb.net/libraryTech?retryWrites=true&w=majority"
    );
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    process.exit(1);
  }
}

module.exports = connectDB;
