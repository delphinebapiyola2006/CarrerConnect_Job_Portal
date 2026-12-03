import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  jobId: { type: mongoose.Schema.Types.ObjectId, ref: "Job", required: true },
  status: { type: String, default: "Applied" },
  appliedAt: { type: Date, default: Date.now }
}, { timestamps: true });

applicationSchema.index({ userId: 1, jobId: 1 }, { unique: true });

const Application = mongoose.models.Application || mongoose.model("Application", applicationSchema, "applications");
export default Application;
