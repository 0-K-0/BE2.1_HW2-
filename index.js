const mongoose = require("mongoose");
require("dotenv").config();
const HotelModel = require("./Hotel.model.js");
const newHotel = {
  name: "New Hotel",
  category: "Mid-Range",
  location: "123 Main Street, Frazer Town",
  rating: 4.0,
  reviews: [],
  website: "https://hotel-example.com",
  phoneNumber: "+1234567890",
  checkInTime: "2:00 PM",
  checkOutTime: "12:00 PM",
  amenities: ["Laundry", "Room Service"],
  priceRange: "$$$ (31-60)",
  reservationsNeeded: true,
  isParkingAvailable: true,
  isWifiAvailable: true,
  isPoolAvailable: false,
  isSpaAvailable: false,
  isRestaurantAvailable: true,
  photos: [
    "https://example.com/hotel-photo1.jpg",
    "https://example.com/hotel-photo2.jpg",
  ],
};
const start = async () => {
  try {
    await mongoose.connect(process.env.dbURL);
    console.log("Connection Established successfully");
    await HotelModel.deleteMany(newHotel);
    console.log("Previous data cleared successfully");
    await HotelModel.insertMany(newHotel);
    console.log("data seeded Successfully into the database :)");
  } catch (error) {
    console.log("An error oquired ;(", error);
  } finally {
    await mongoose.disconnect();
    console.log("Disconnected form db successfully");
  }
};
start();
