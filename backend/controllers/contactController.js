
import Contact from "../models/Contact.js";

// POST - Save contact form submission
export const createContact = async (req, res) => {
  try {
    const {
      name,
      company,
      email,
      role,
      area,
      message,
    } = req.body;

    // Validate required fields
    if (
      !name?.trim() ||
      !company?.trim() ||
      !email?.trim() ||
      !message?.trim()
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
    const contact = await Contact.create({
      name: name.trim(),
      company: company.trim(),
      email: email.trim().toLowerCase(),
      role: role?.trim() || "",
      area: area?.trim() || "",
      message: message.trim(),
    });

    return res.status(201).json({
      success: true,
      message: "Your message has been submitted successfully.",
      contactId: contact._id,
    });

  } catch (error) {
    console.error("Contact form error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to submit your message. Please try again.",
    });
  }
};
