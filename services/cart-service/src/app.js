const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const cartRoutes = require("./routes/cart.routes");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ service: "cart-service", status: "ok" });
});

app.use("/", cartRoutes);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("Cart DB connected"))
  .catch((err) => console.log(err));

app.listen(process.env.PORT, () => {
  console.log(`Cart Service running on ${process.env.PORT}`);
});
