
import Booking from "../models/Booking.js";
import Contact from "../models/Contact.js";
import DiscoveryCall from "../models/DiscoveryCall.js";
import Conversation from "../models/Conversation.js";

// GET - Fetch all demo requests
export const getDemoRequests = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .sort({ createdAt: -1 })
      .lean();

    const requests = bookings.map((booking) => ({
      id: booking._id.toString(),
      name: booking.name,
      email: booking.email,
      date: booking.date,
      message: booking.message || "",
      status: booking.status || "pending",
      createdAt: booking.createdAt,
    }));

    return res.status(200).json(requests);

  } catch (error) {
    console.error("Fetch demo requests error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch demo requests.",
    });
  }
};


// GET - Fetch contact submissions
export const getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find()
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json(contacts);

  } catch (error) {
    console.error("Fetch contacts error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch contact submissions.",
    });
  }
};


// GET - Fetch discovery calls
export const getDiscoveryCalls = async (req, res) => {
  try {
    const calls = await DiscoveryCall.find()
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json(calls);

  } catch (error) {
    console.error("Fetch discovery calls error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch discovery calls.",
    });
  }
};


// GET - Dashboard statistics
export const getAdminStats = async (req, res) => {
  try {
    const today = new Date();

    today.setHours(0, 0, 0, 0);

    const [
      totalBookings,
      pendingBookings,
      acceptedBookings,
      totalContacts,
      totalDiscoveryCalls,
      totalConversations,
      conversationsToday,
    ] = await Promise.all([
      Booking.countDocuments(),

      Booking.countDocuments({
        status: "pending",
      }),

      Booking.countDocuments({
        status: "accepted",
      }),

      Contact.countDocuments(),

      DiscoveryCall.countDocuments(),

      Conversation.countDocuments(),

      Conversation.countDocuments({
        createdAt: { $gte: today },
      }),
    ]);

    return res.status(200).json({
      success: true,
      totalBookings,
      pendingBookings,
      acceptedBookings,
      totalContacts,
      totalDiscoveryCalls,
      conversations: totalConversations,
      conversationsToday,
    });

  } catch (error) {
    console.error("Dashboard stats error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch dashboard statistics.",
    });
  }
};


// PATCH - Accept or reject demo request
export const updateRequestStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    // Validate status
    if (!["pending", "accepted", "rejected"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking status.",
      });
    }

    // Update MongoDB
    const booking = await Booking.findByIdAndUpdate(
      id,
      { $set: { status } },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Demo request not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Demo request status updated successfully.",
      booking,
    });

  } catch (error) {
    console.error("Update booking status error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to update request status.",
    });
  }
};
