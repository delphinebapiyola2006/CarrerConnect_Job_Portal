import { Router } from "express";
import Application from "../models/Application.js";
import Job from "../models/Job.js";
import protect from "../middleware/auth.js";

const router = Router();

router.get("/", protect, async (req, res) => {
  try {
    const applications = await Application.find({ userId: req.userId })
      .populate("jobId")
      .sort({ appliedAt: -1 });
    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: "Unable to load applications" });
  }
});

router.post("/", protect, async (req, res) => {
  try {
    const { jobId } = req.body;
    if (!jobId) return res.status(400).json({ message: "Job ID is required" });

    const job = await Job.findById(jobId);
    if (!job) return res.status(404).json({ message: "Job not found" });

    const existing = await Application.findOne({ userId: req.userId, jobId });
    if (existing) return res.status(409).json({ message: "You have already applied for this job" });

    const application = await Application.create({ userId: req.userId, jobId });
    res.status(201).json({ message: "Application submitted successfully", application });
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: "You have already applied for this job" });
    res.status(500).json({ message: "Unable to submit application" });
  }
});

router.delete("/:id", protect, async (req, res) => {
  try {
    const application = await Application.findOneAndDelete({
      _id: req.params.id,
      userId: req.userId
    });
    if (!application) return res.status(404).json({ message: "Application not found" });
    res.json({ message: "Application withdrawn successfully" });
  } catch (error) {
    res.status(400).json({ message: "Invalid application ID" });
  }
});

export default router;
