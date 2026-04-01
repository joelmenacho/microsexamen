const router = require("express").Router();
const controller = require("../controllers/product.controller");
const { requireAuth, requireRole } = require("../middleware/auth.middleware");

router.get("/", controller.getAllProducts);
router.get("/:id", controller.getProductById);

router.post("/", requireAuth, requireRole("SELLER", "ADMIN"), controller.createProduct);
router.put("/:id", requireAuth, requireRole("SELLER", "ADMIN"), controller.updateProduct);
router.delete("/:id", requireAuth, requireRole("SELLER", "ADMIN"), controller.deleteProduct);

module.exports = router;
