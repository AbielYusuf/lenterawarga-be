import express from "express";
import { getUsers, getDetailUser, createUser, updateUser, deleteUser, updateAvatar, updatePassword } from "../controllers/userController.js";
import { verifyToken } from "../middleware/authMiddleware.js";
import { checkRole } from "../middleware/roleMiddleware.js";

// 💡 IMPORT MULTER KAMU YANG SUDAH DIPERBAIKI tadi
import upload from "../middleware/uploadMiddleware.js"; 

const router = express.Router();

router.use(verifyToken);

router.put("/:id/avatar", upload.single("avatar"), updateAvatar);

router.get("/:id", getDetailUser);
router.put("/:id", updateUser);

router.put("/:id/password", verifyToken, updatePassword);

// Superadmin Only
router.get("/", checkRole("superadmin"), getUsers);
router.post("/", checkRole("superadmin"), createUser);
router.delete("/:id", checkRole("superadmin"), deleteUser);

export default router;