const router = require("express").Router();
const controller = require("../controllers/auth.controller");
const { requireAuth, requireRole } = require("../middleware/auth.middleware");

router.post("/register", controller.register);
router.post("/login", controller.login);
router.get("/me", requireAuth, controller.me);
router.get("/users", requireAuth, requireRole("ADMIN"), controller.getUsers);
router.get("/sellers", requireAuth, requireRole("ADMIN"), controller.getSellers);

module.exports = router;