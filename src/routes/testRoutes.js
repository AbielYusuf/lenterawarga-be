import express from 'express';

import { dashboard,adminOnly } from '../controllers/testController.js';

import { verifyToken } from '../middleware/authMiddleware.js';
import { checkRole } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.get("/dashboard", verifyToken, dashboard);
router.get("/admin", verifyToken, checkRole("admin", "superadmin"), adminOnly);

export default router;