import express from "express";

import {
    getCategories,
    createCategory,
    updateCategory,
    deleteCategory
} from "../controllers/categoryController.js";

import { verifyToken } from "../middleware/authMiddleware.js";
import { checkRole } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get("/", verifyToken, getCategories);
router.post("/", verifyToken, checkRole("admin", "superadmin"), createCategory);
router.put("/:id", verifyToken, checkRole("admin", "superadmin"), updateCategory);
router.delete("/:id", verifyToken, checkRole("admin", "superadmin"), deleteCategory);

export default router;