const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const orderRoutes = require("./routes/order.routes");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ service: "order-service", status: "ok" });
});

app.use("/", orderRoutes);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("Orders DB connected"))
  .catch((err) => console.log(err));

app.listen(process.env.PORT, () => {
  console.log(`Order Service running on ${process.env.PORT}`);
});
