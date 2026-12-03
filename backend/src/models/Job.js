import mongoose from "mongoose";

const jobSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  company: { type: String, required: true, trim: true },
  location: { type: String, required: true, trim: true },
  type: { type: String, default: "Full-time" },
  salary: { type: String, default: "Not specified" },
  description: { type: String, default: "" },
  skills: { type: [String], default: [] },
  postedAt: { type: Date, default: Date.now }
}, { timestamps: true });

const Job = mongoose.models.Job || mongoose.model("Job", jobSchema, "jobs");
export default Job;
