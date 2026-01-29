const Subscriber = require("../models/Subscriber");

exports.subscribe = async (req, res) => {
  try {
    const { email } = req.body;

    const existing = await Subscriber.findOne({ email }); // ✅ FIXED
    if (existing) {
      return res.status(400).json({ message: "Email already subscribed" });
    }

    await Subscriber.create({ email });
    res.status(201).json({ message: "Subscribed successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getSubscribers = async (req, res) => {
  try {
    const subscribers = await Subscriber.find(); // ✅ FIXED
    res.json(subscribers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
