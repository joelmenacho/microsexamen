const router = require("express").Router();
const controller = require("../controllers/cart.controller");
const { requireAuth } = require("../middleware/auth.middleware");

router.use(requireAuth);

router.get("/", controller.getMyCart);
router.post("/add", controller.addToCart);
router.put("/item/:productId", controller.updateCartItem);
router.delete("/item/:productId", controller.removeCartItem);
router.delete("/clear", controller.clearCart);

module.exports = router;
