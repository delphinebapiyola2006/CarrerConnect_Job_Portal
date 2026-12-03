# CareerConnect – Job & Career Development Platform

A full-stack student career platform built with React + Vite, Express and **local MongoDB Community Server**. It uses the same beginner-friendly project concepts: components, props, state, effects, React Router, fetch/API calls, Express routes, MongoDB/Mongoose, bcrypt and JWT.

## Pages and features

1. **Dashboard** – available jobs, applications, shortlist count, profile completion and an application-status chart.
2. **Find jobs** – search by role/company/skill, filter by location and employment type.
3. **Job details** – each job opens at its own `/jobs/:id` page with description, company, salary, location, skills and Apply action. Use Back to all jobs to return.
4. **My profile** – personal details, contact, college, degree, department, graduation year, CGPA, technical skills, soft skills, projects and certifications. Save changes to MongoDB.
5. **My applications** – view application status and withdraw an application.
6. **Skill gap analyzer** – compares the skills in the student's saved profile with a selected job's required skills and shows matched/missing skills and percentage.
7. **Interview preparation hub** – technical, aptitude and HR question checklist. Progress is saved in the browser on the same device.

## Requirements
- Node.js LTS recommended
- MongoDB Community Server running locally
- MongoDB Compass optional

No MongoDB Atlas is used. Database: `JobPortalDB` at `mongodb://127.0.0.1:27017/JobPortalDB`.

## Setup (Windows PowerShell)

Extract the ZIP. Open one terminal in the extracted `CareerConnect_Final` folder and install dependencies:

```powershell
npm install
npm install --prefix backend
npm install --prefix frontend
```

Make sure MongoDB Community Server is running. Then open **Terminal 1**:

```powershell
cd .\backend
npm run dev
```

Wait for `MongoDB connected successfully!` and `CareerConnect API running at http://localhost:3000`. Keep this terminal open.

Open **Terminal 2**:

```powershell
cd .\frontend
npm run dev
```

Open the Vite URL (normally `http://localhost:5173`). Create an account and then log in with the same email and password.

## MongoDB collections
- `users`: authentication plus profile, education, skills, projects and certifications
- `jobs`: job title, company, location, type, salary, description and required skills
- `applications`: student, job, application status and date

Sample job listings are inserted only when the `jobs` collection is empty.

## API routes
- `POST /api/auth/signup`, `POST /api/auth/login`, `GET /api/auth/me`
- `GET /api/jobs`, `GET /api/jobs/:id`, `POST /api/jobs`, `DELETE /api/jobs/:id`
- `GET /api/profile`, `PUT /api/profile`
- `GET /api/applications`, `POST /api/applications`, `DELETE /api/applications/:id`
- `GET /api/dashboard`

## Troubleshooting
- **Port 3000 already in use:** run `netstat -ano | findstr :3000`, identify the PID on the LISTENING row, then `taskkill /PID <PID> /F`. Do not kill a process until you identify it.
- **MongoDB connection failed:** start the MongoDB Community Server service.
- Keep backend and frontend running in separate terminals.
- If login says `Invalid email or password`, sign up first and use the same email/password.
- Interview checklist progress uses browser localStorage; profile, jobs and applications are stored in MongoDB.

## Notes
The skill match is a basic exact-name comparison between saved profile skills and job-required skills. The interview hub is a self-practice checklist, not an AI interviewer. Dashboard charts are rendered with CSS; no additional chart package is required.
