import express from "express";
import authMiddleware from "../../middlewares/auth.middleware.js";
import { createTask,getTasks,updateTask, deleteTask } from "../../controllers/task/task.controller.js";

const router = express.Router();

router.post("/", authMiddleware, createTask);   
router.get("/", authMiddleware, getTasks);
router.put("/:id", authMiddleware, updateTask);
router.delete("/:id", authMiddleware, deleteTask);

export default router;