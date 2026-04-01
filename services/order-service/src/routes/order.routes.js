const router = require("express").Router();
const controller = require("../controllers/order.controller");
const { requireAuth, requireRole } = require("../middleware/auth.middleware");

router.post("/", requireAuth, requireRole("CUSTOMER", "ADMIN"), controller.createOrder);
router.get("/my", requireAuth, requireRole("CUSTOMER", "ADMIN"), controller.getMyOrders);
router.get("/seller", requireAuth, requireRole("SELLER", "ADMIN"), controller.getSellerOrders);
router.get("/admin", requireAuth, requireRole("ADMIN"), controller.getAllOrders);
router.patch("/:id/status", requireAuth, requireRole("ADMIN", "SELLER"), controller.updateOrderStatus);

module.exports = router;
