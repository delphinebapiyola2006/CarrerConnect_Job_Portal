import { Router } from "express";
import Job from "../models/Job.js";
import protect from "../middleware/auth.js";

const router = Router();

router.get("/", protect, async (req, res) => {
  try {
    const jobs = await Job.find().sort({ postedAt: -1 });
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: "Unable to load jobs" });
  }
});

router.get("/:id", protect, async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: "Job not found" });
    res.json(job);
  } catch (error) {
    res.status(400).json({ message: "Invalid job ID" });
  }
});

router.post("/", protect, async (req, res) => {
  try {
    const { title, company, location, type, salary, description, skills } = req.body;
    if (!title || !company || !location) {
      return res.status(400).json({ message: "Job title, company and location are required" });
    }
    const job = await Job.create({ title, company, location, type, salary, description, skills });
    res.status(201).json({ message: "Job created successfully", job });
  } catch (error) {
    res.status(500).json({ message: "Unable to create job" });
  }
});

router.delete("/:id", protect, async (req, res) => {
  try {
    const job = await Job.findByIdAndDelete(req.params.id);
    if (!job) return res.status(404).json({ message: "Job not found" });
    res.json({ message: "Job deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: "Invalid job ID" });
  }
});

export default router;
