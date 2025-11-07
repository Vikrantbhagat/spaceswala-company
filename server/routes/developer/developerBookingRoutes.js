const express = require("express");
const router = express.Router();
const {
  createBooking,
  getAllBookings,
  getBookingById,
  updateBooking,
  deleteBooking,
} = require("../../controllers/developer/developerBookingController");

// CRUD Routes
router.post("/", createBooking);
router.get("/", getAllBookings);
router.get("/:id", getBookingById); 
router.put("/:id", updateBooking);
router.delete("/:id", deleteBooking);

module.exports = router;


// const express = require("express");
// const router = express.Router();
// const DeveloperBooking = require("../models/developerBooking");

// // ✅ 1. Add Booking (POST)
// router.post("/", async (req, res) => {
//   try {
//     const newBooking = new DeveloperBooking(req.body);
//     await newBooking.save();
//     res.status(201).json({ message: "Booking created successfully", booking: newBooking });
//   } catch (error) {
//     console.error("Error adding booking:", error);
//     res.status(500).json({ message: "Error adding booking" });
//   }
// });

// // ✅ 2. Get All Bookings (GET)
// router.get("/", async (req, res) => {
//   try {
//     const bookings = await DeveloperBooking.find()
//       .populate("developerId", "name email")
//       .populate("propertyId", "title location")
//       .populate("unitId", "unitNumber price")
//       .sort({ createdAt: -1 });
//     res.status(200).json(bookings);
//   } catch (error) {
//     console.error("Error fetching bookings:", error);
//     res.status(500).json({ message: "Error fetching bookings" });
//   }
// });

// // ✅ 3. Get Bookings by Developer ID
// router.get("/developer/:developerId", async (req, res) => {
//   try {
//     const { developerId } = req.params;
//     const bookings = await DeveloperBooking.find({ developerId })
//       .populate("propertyId", "title location")
//       .populate("unitId", "unitNumber price")
//       .sort({ createdAt: -1 });
//     res.json(bookings);
//   } catch (error) {
//     console.error("Error fetching developer bookings:", error);
//     res.status(500).json({ message: "Error fetching developer bookings" });
//   }
// });

// module.exports = router;
