import { Router } from "express";
import { requireAdmin } from "../middleware/auth.js";
import { listUsers, createUser, listContent, upsertContent, deleteContent, changePassword } from "../controllers/admin.js";

const router = Router();

router.use(requireAdmin);

// Password
router.post("/change-password", changePassword);

// Users
router.get("/users", listUsers);
router.post("/users", createUser);

// Content
router.get("/content", listContent);
router.post("/content", upsertContent);
router.delete("/content/:key", deleteContent);

export default router;
