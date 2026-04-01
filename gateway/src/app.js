const express = require("express");
const cors = require("cors");
const { createProxyMiddleware } = require("http-proxy-middleware");
require("dotenv").config();

const app = express();
app.use(cors());

app.get("/health", (req, res) => {
  res.json({
    service: "gateway",
    status: "ok",
    routes: ["/auth", "/products", "/cart", "/orders"]
  });
});

app.use(
  "/auth",
  createProxyMiddleware({
    target: process.env.AUTH_SERVICE_URL,
    changeOrigin: true,
    pathRewrite: {
      "^/auth": ""
    }
  })
);

app.use(
  "/products",
  createProxyMiddleware({
    target: process.env.PRODUCT_SERVICE_URL,
    changeOrigin: true,
    pathRewrite: {
      "^/products": ""
    }
  })
);

app.use(
  "/cart",
  createProxyMiddleware({
    target: process.env.CART_SERVICE_URL,
    changeOrigin: true,
    pathRewrite: {
      "^/cart": ""
    }
  })
);

app.use(
  "/orders",
  createProxyMiddleware({
    target: process.env.ORDER_SERVICE_URL,
    changeOrigin: true,
    pathRewrite: {
      "^/orders": ""
    }
  })
);

app.listen(process.env.PORT, () => {
  console.log(`Gateway running on ${process.env.PORT}`);
});