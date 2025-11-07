const DeveloperBooking = require("../../models/developerbooking");
const Developer = require("../../models/developer");
const Property = require("../../models/property");
const PropertyUnit = require("../../models/propertyUnit");


// ➤ Create new booking
exports.createBooking = async (req, res) => {
  try {
    const {
      developerId,
      propertyId,
      unitId,
      customerName,
      customerEmail,
      customerPhone,
      amount,
      paymentStatus,
      bookingStatus,
      notes,
    } = req.body;

    if (!developerId || !propertyId || !unitId || !customerName || !customerEmail || !customerPhone || !amount) {
      return res.status(400).json({ message: "All required fields must be provided" });
    }

    const booking = new DeveloperBooking({
      developerId,
      propertyId,
      unitId,
      customerName,
      customerEmail,
      customerPhone,
      amount,
      paymentStatus,
      bookingStatus,
      notes,
    });

    const savedBooking = await booking.save();
    res.status(201).json({
      message: "✅ Booking created successfully",
      data: savedBooking,
    });
  } catch (error) {
    console.error("Error creating booking:", error);
    res.status(500).json({ message: "Error creating booking", error: error.message });
  }
};

// ➤ Get all bookings
exports.getAllBookings = async (req, res) => {
  try {
    const bookings = await DeveloperBooking.find()
      .populate("developerId", "name email")
      .populate("propertyId", "name location")
      .populate("unitId", "unitName type price");

    res.status(200).json({
      count: bookings.length,
      data: bookings,
    });
  } catch (error) {
    res.status(500).json({ message: "Error fetching bookings", error: error.message });
  }
};

// ➤ Get single booking by ID
exports.getBookingById = async (req, res) => {
  try {
    const booking = await DeveloperBooking.findById(req.params.id)
      .populate("developerId", "name email")
      .populate("propertyId", "name location")
      .populate("unitId", "unitName type price");

    if (!booking) return res.status(404).json({ message: "Booking not found" });

    res.status(200).json({ data: booking });
  } catch (error) {
    res.status(500).json({ message: "Error fetching booking", error: error.message });
  }
};

// ➤ Update booking
exports.updateBooking = async (req, res) => {
  try {
    const updatedBooking = await DeveloperBooking.findByIdAndUpdate(req.params.id, req.body, { new: true });

    if (!updatedBooking) return res.status(404).json({ message: "Booking not found" });

    res.status(200).json({
      message: "✅ Booking updated successfully",
      data: updatedBooking,
    });
  } catch (error) {
    res.status(500).json({ message: "Error updating booking", error: error.message });
  }
};

// ➤ Delete booking
exports.deleteBooking = async (req, res) => {
  try {
    const deletedBooking = await DeveloperBooking.findByIdAndDelete(req.params.id);

    if (!deletedBooking) return res.status(404).json({ message: "Booking not found" });

    res.status(200).json({ message: "🗑️ Booking deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting booking", error: error.message });
  }
};
