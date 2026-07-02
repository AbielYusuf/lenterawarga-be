import express from "express";

import {
    getComments,
    createComment,
    deleteComment
} from "../controllers/commentController.js";

import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/:laporan_id", getComments);

router.post(
    "/",
    verifyToken,
    createComment
);

router.delete(
    "/:id",
    verifyToken,
    deleteComment
);

export default router;