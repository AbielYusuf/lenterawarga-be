import express from "express";

import { getLaporan, getDetailLaporan, createLaporan, updateStatus, deleteStatus, getMyLaporan } from "../controllers/laporanController.js";

import { verifyToken } from "../middleware/authMiddleware.js";
import { checkRole } from "../middleware/roleMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.get("/", getLaporan);

router.get("/my-reports", verifyToken, getMyLaporan)
router.get("/:id", getDetailLaporan);

router.post("/", verifyToken, upload.single("image"), createLaporan);

router.patch("/status/:id", verifyToken, checkRole("admin", "superadmin"), updateStatus);

router.delete("/status/:id", verifyToken, checkRole("admin", "superadmin"), deleteStatus);

export default router;