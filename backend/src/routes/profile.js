import { Router } from "express";
import User from "../models/User.js";
import protect from "../middleware/auth.js";

const router = Router();

router.get("/", protect, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("-passwordHash");
    if (!user) return res.status(404).json({ message: "Profile not found" });
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: "Unable to load profile" });
  }
});

router.put("/", protect, async (req, res) => {
  try {
    const { name, phone, location, bio, skills, college, degree, department, graduationYear, cgpa, softSkills, projects, certifications } = req.body;
    const user = await User.findByIdAndUpdate(
      req.userId,
      { name, phone, location, bio, skills, college, degree, department, graduationYear, cgpa, softSkills, projects, certifications },
      { new: true, runValidators: true }
    ).select("-passwordHash");

    if (!user) return res.status(404).json({ message: "Profile not found" });
    res.json({ message: "Profile updated successfully", user });
  } catch (error) {
    res.status(500).json({ message: "Unable to update profile" });
  }
});

export default router;
