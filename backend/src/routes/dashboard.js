import { Router } from "express";
import Job from "../models/Job.js";
import Application from "../models/Application.js";
import protect from "../middleware/auth.js";

const router = Router();

router.get("/", protect, async (req, res) => {
  try {
    const [totalJobs, totalApplications, recentApplications, statusApplications] = await Promise.all([
      Job.countDocuments(),
      Application.countDocuments({ userId: req.userId }),
      Application.find({ userId: req.userId }).populate("jobId").sort({ appliedAt: -1 }).limit(4),
      Application.find({ userId: req.userId }).select("status")
    ]);
    const statusCounts = {};
    statusApplications.forEach(item => { statusCounts[item.status] = (statusCounts[item.status] || 0) + 1; });
    res.json({ totalJobs, totalApplications, recentApplications, statusCounts });
  } catch (error) {
    res.status(500).json({ message: "Unable to load dashboard" });
  }
});

export default router;
