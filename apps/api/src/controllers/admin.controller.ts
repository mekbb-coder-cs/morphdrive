import { Request, Response, NextFunction } from "express";
import { prisma } from "../lib/prisma.js";
import { Role } from "@prisma/client";

export class AdminController {
  /**
   * GET /api/admin/users
   * List registered institutional users
   */
  static async listUsers(req: Request, res: Response, next: NextFunction) {
    try {
      const users = await prisma.user.findMany({
        select: {
          id: true,
          email: true,
          username: true,
          role: true,
          createdAt: true,
          updatedAt: true,
          _count: {
            select: { attempts: true, progress: true },
          },
        },
        orderBy: { createdAt: "desc" },
      });

      return res.json({ users });
    } catch (err) {
      return next(err);
    }
  }

  /**
   * PATCH /api/admin/users/:id/role
   * Update institutional user role (STUDENT, INSTRUCTOR, ADMIN)
   */
  static async updateRole(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string;
      const { role } = req.body;

      if (!Object.values(Role).includes(role)) {
        return res.status(400).json({ error: `Invalid role. Must be one of: ${Object.values(Role).join(", ")}` });
      }

      const updated = await prisma.user.update({
        where: { id },
        data: { role },
        select: { id: true, email: true, username: true, role: true },
      });

      return res.json({ user: updated });
    } catch (err) {
      return next(err);
    }
  }

  /**
   * DELETE /api/admin/users/:id
   * Remove a user account
   */
  static async deleteUser(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string;
      await prisma.user.delete({ where: { id } });
      return res.json({ message: "User deleted successfully" });
    } catch (err) {
      return next(err);
    }
  }
}
