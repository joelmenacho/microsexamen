const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, default: "" },
    price: { type: Number, required: true, min: 0 },
    stock: { type: Number, default: 0, min: 0 },
    imageUrl: { type: String, default: "" },
    category: { type: String, default: "general" },
    isActive: { type: Boolean, default: true },
    sellerId: { type: String, required: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
