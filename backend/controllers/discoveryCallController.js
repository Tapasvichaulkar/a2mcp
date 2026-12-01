
import DiscoveryCall from "../models/DiscoveryCall.js";

// POST - Create discovery call
export const createDiscoveryCall = async (req, res) => {
  try {
    const {
      name,
      email,
      company,
      phone,
      date,
      time,
      timeZone,
      duration,
      message,
    } = req.body;

    // Validate required fields
    if (
      !name?.trim() ||
      !email?.trim() ||
      !company?.trim() ||
      !phone?.trim() ||
      !date ||
      !time
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all required fields.",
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

    // Save to MongoDB
    const discoveryCall = await DiscoveryCall.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      company: company.trim(),
      phone: phone.trim(),
      date,
      time,
      timeZone: timeZone || "UTC",
      duration: duration || 30,
      message: message?.trim() || "",
    });

    return res.status(201).json({
      success: true,
      message: "Discovery call booked successfully!",
      discoveryCall,
    });

  } catch (error) {
    console.error("Discovery call error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to book discovery call. Please try again.",
    });
  }
};
