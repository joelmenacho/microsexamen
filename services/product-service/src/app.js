const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const productRoutes = require("./routes/product.routes");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ service: "product-service", status: "ok" });
});

app.use("/", productRoutes);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("Products DB connected"))
  .catch((err) => console.log(err));

app.listen(process.env.PORT, () => {
  console.log(`Product Service running on ${process.env.PORT}`);
});
