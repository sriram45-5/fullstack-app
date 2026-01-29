const dotenv = require("dotenv");
dotenv.config();   // MUST be first

const express = require("express");
const cors = require("cors");
const sequelize = require("./config/db");

// import models
require("./models/Project");
require("./models/Client");
require("./models/Contact");
require("./models/Subscriber");

const projectRoutes = require("./routes/projectRoutes");
const clientRoutes = require("./routes/clientRoutes");
const contactRoutes = require("./routes/contactRoutes");
const subscriberRoutes = require("./routes/subscriberRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

app.use("/api/projects", projectRoutes);
app.use("/api/clients", clientRoutes);
app.use("/api/contacts", contactRoutes);
app.use("/api/subscribers", subscriberRoutes);

sequelize
  .sync({ alter: true })
  .then(() => console.log("MySQL connected"))
  .catch((err) => console.log(err));

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
