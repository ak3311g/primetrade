import express from "express";
import { register, login } from "../../controllers/auth/auth.controller.js";
import authMiddleware from "../../middlewares/auth.middleware.js";
import checkRole from "../../middlewares/role.middleware.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/profile", authMiddleware, (req, res) => {
  res.json({ message: "Authenticated", user: req.user });
});

router.get("/admin", checkRole("admin"), (req, res) => {
    res.json({ message: "Admin Access Granted" });
});


export default router;
