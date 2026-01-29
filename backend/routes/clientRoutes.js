const express = require("express");
const router = express.Router();
const { addClient, getClients } = require("../controllers/clientController");
const upload = require("../utils/upload");

router.post("/", upload.single("image"), addClient);
router.get("/", getClients);

module.exports = router;
