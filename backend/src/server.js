import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import authRouter from "./routes/auth.js";
import jobsRouter from "./routes/jobs.js";
import profileRouter from "./routes/profile.js";
import applicationsRouter from "./routes/applications.js";
import dashboardRouter from "./routes/dashboard.js";
import Job from "./models/Job.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ application: "CareerConnect API", status: "running" });
});

app.use("/api/auth", authRouter);
app.use("/api/jobs", jobsRouter);
app.use("/api/profile", profileRouter);
app.use("/api/applications", applicationsRouter);
app.use("/api/dashboard", dashboardRouter);

const sampleJobs = [
  {
    title: "Frontend Developer",
    company: "Northstar Digital",
    location: "Coimbatore, Tamil Nadu",
    type: "Full-time",
    salary: "₹3.5 – 5 LPA",
    description: "Build responsive web interfaces using React, JavaScript and CSS. Work with designers and backend developers to deliver reliable user experiences.",
    skills: ["React", "JavaScript", "HTML", "CSS"]
  },
  {
    title: "Java Developer",
    company: "BluePeak Technologies",
    location: "Chennai, Tamil Nadu",
    type: "Full-time",
    salary: "₹4 – 6 LPA",
    description: "Develop and maintain Java applications, write clean code and work with APIs and relational databases.",
    skills: ["Java", "OOP", "SQL", "Spring Boot"]
  },
  {
    title: "Python Developer Intern",
    company: "Aster Labs",
    location: "Remote",
    type: "Internship",
    salary: "₹12,000 – 18,000 / month",
    description: "Assist with Python backend development, API integration and testing in a collaborative engineering team.",
    skills: ["Python", "FastAPI", "MongoDB", "REST API"]
  },
  {
    title: "Data Analyst",
    company: "Meridian Insights",
    location: "Bengaluru, Karnataka",
    type: "Full-time",
    salary: "₹4 – 6.5 LPA",
    description: "Analyze business data, prepare reports and dashboards, and communicate insights to product teams.",
    skills: ["SQL", "Excel", "Python", "Power BI"]
  },
  {
    title: "UI/UX Design Intern",
    company: "MangoTree Studio",
    location: "Remote",
    type: "Internship",
    salary: "₹10,000 – 15,000 / month",
    description: "Support the design team with wireframes, prototypes and clean interface layouts.",
    skills: ["Figma", "Wireframing", "Prototyping"]
  },
  {
    title: "Backend Developer",
    company: "Cedar Systems",
    location: "Coimbatore, Tamil Nadu",
    type: "Full-time",
    salary: "₹4 – 7 LPA",
    description: "Create REST APIs, work with databases and help improve application performance and reliability.",
    skills: ["Node.js", "Express", "MongoDB", "REST API"]
  }
];

mongoose.connect("mongodb://127.0.0.1:27017/JobPortalDB")
  .then(async () => {
    console.log("MongoDB connected successfully!");

    const jobCount = await Job.countDocuments();
    if (jobCount === 0) {
      await Job.insertMany(sampleJobs);
      console.log("Sample jobs added to MongoDB.");
    }

    app.listen(3000, () => {
      console.log("CareerConnect API running at http://localhost:3000");
    });
  })
  .catch((error) => {
    console.log("MongoDB connection failed:", error.message);
  });
