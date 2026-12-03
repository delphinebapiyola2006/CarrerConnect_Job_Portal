import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash: { type: String, required: true },
  role: { type: String, default: "candidate" },
  phone: { type: String, default: "" },
  location: { type: String, default: "" },
  skills: { type: [String], default: [] },
  bio: { type: String, default: "" },
  college: { type: String, default: "" },
  degree: { type: String, default: "" },
  department: { type: String, default: "" },
  graduationYear: { type: String, default: "" },
  cgpa: { type: String, default: "" },
  softSkills: { type: [String], default: [] },
  projects: { type: [String], default: [] },
  certifications: { type: [String], default: [] }
}, { timestamps: true });

const User = mongoose.models.User || mongoose.model("User", userSchema, "users");
export default User;
