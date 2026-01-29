const Contact = require("../models/Contact");

exports.submitContactForm = async (req, res) => {
  try {
    const { fullName, email, mobile, city } = req.body;

    const contact = await Contact.create({
      fullName,
      email,
      mobile,
      city,
    });

    res.status(201).json({ message: "Contact form submitted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getContacts = async (req, res) => {
  try {
    const contacts = await Contact.findAll();
    res.json(contacts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
