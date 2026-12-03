import { Router } from "express";
import { AdminController } from "../controllers/admin.controller.js";
import { authenticate, requireRole } from "../middleware/auth.middleware.js";
import { Role } from "@prisma/client";

export const adminRouter: Router = Router();

// Protect all admin endpoints with ADMIN role
adminRouter.use(authenticate, requireRole(Role.ADMIN));

adminRouter.get("/users", AdminController.listUsers);
adminRouter.patch("/users/:id/role", AdminController.updateRole);
adminRouter.delete("/users/:id", AdminController.deleteUser);
