
import Booking from "../models/Booking.js";

// POST - Save a new demo booking
export const createBooking = async (req, res) => {
  try {
    const {
      name,
      email,
      company,
      message,
      product,
      date,
      time,
      timeZone,
    } = req.body;

    // Validate required fields
    if (
      !name?.trim() ||
      !email?.trim() ||
      !product ||
      !date ||
      !time
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required fields.",
      });
    }

    // Validate email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address.",
      });
    }

    let booking = null;

    // Generate unique 5-digit Booking ID
    for (let attempt = 0; attempt < 10; attempt++) {
      const bookingId = String(
        Math.floor(10000 + Math.random() * 90000)
      );

      try {
        booking = await Booking.create({
          bookingId,
          name,
          email,
          company,
          message,
          product,
          date,
          time,
          timeZone,
        });

        break;
      } catch (error) {
        if (
          error.code === 11000 &&
          error.keyPattern?.bookingId
        ) {
          continue;
        }

        throw error;
      }
    }

    if (!booking) {
      return res.status(500).json({
        success: false,
        message: "Could not generate a unique Booking ID.",
      });
    }

    return res.status(201).json({
      success: true,
      message: "Demo booking saved successfully!",
      booking: {
        bookingId: booking.bookingId,
        name: booking.name,
        email: booking.email,
        company: booking.company,
        product: booking.product,
        date: booking.date,
        time: booking.time,
        timeZone: booking.timeZone,
        status: booking.status,
      },
    });

  } catch (error) {
    console.error("Booking error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to save booking.",
    });
  }
};
