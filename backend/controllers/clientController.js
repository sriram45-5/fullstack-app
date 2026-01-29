const Client = require("../models/Client");

exports.addClient = async (req, res) => {
  try {
    const { name, description, designation } = req.body;
    const image = req.file ? req.file.filename : null;

    const client = await Client.create({
      name,
      description,
      designation,
      image,
    });

    res.status(201).json(client);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getClients = async (req, res) => {
  try {
    const clients = await Client.findAll();
    res.json(clients);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
