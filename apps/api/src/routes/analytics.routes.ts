import { Router } from "express";
import { AnalyticsController } from "../controllers/analytics.controller.js";

export const analyticsRouter: Router = Router();

// Student Analytics
analyticsRouter.get("/student", AnalyticsController.getStudentAnalytics);

// Instructor Analytics & Failure Points
analyticsRouter.get("/instructor", AnalyticsController.getInstructorAnalytics);

// CSV Export
analyticsRouter.get("/export/csv", AnalyticsController.exportGradebookCsv);
