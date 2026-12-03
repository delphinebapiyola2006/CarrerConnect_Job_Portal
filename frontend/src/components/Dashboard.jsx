
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  ArrowUpRight,
  BriefcaseBusiness,
  ClipboardCheck,
  Target,
  UserRound,
  GraduationCap
} from "lucide-react";

import { apiRequest } from "../api.js";

export default function Dashboard() {

  // 1. Store dashboard data
  const [data, setData] = useState({
    totalJobs: 0,
    totalApplications: 0,
    recentApplications: [],
    statusCounts: {}
  });

  // 2. Store profile data
  const [profile, setProfile] = useState(null);

  // 3. Store error message
  const [error, setError] = useState("");


  // 4. Fetch dashboard and profile data
  useEffect(() => {

    Promise.all([
      apiRequest("/dashboard"),
      apiRequest("/profile")
    ])

      .then(([d, p]) => {
        setData(d);
        setProfile(p);
      })

      .catch(e => {
        setError(e.message);
      });

  }, []);


  // 5. Application status calculations
  const counts = data.statusCounts || {};

  const total = data.totalApplications || 0;

  const applied = counts.Applied || 0;
  const shortlisted = counts.Shortlisted || 0;
  const interview = counts.Interview || 0;
  const selected = counts.Selected || 0;


  // 6. Calculate profile completion percentage
  const completion = profile
    ? Math.min(
        100,
        Math.round(
          (
            [
              profile.phone,
              profile.location,
              profile.bio,
              profile.college,
              profile.degree,
              profile.department,
              profile.graduationYear,
              profile.cgpa,
              (profile.skills || []).length,
              (profile.projects || []).length
            ].filter(Boolean).length / 10
          ) * 100
        )
      )
    : 0;


  // 7. Dashboard UI
  return (

    <div>

      {/* Welcome Banner */}
      <div className="welcome-banner">

        <div>

          <span className="overline light">
            YOUR CAREER OVERVIEW
          </span>

          <h1>Make your next move count.</h1>

          <p>
            Discover opportunities, understand your strengths
            and prepare for what comes next.
          </p>

          <Link to="/jobs" className="banner-link">
            Explore jobs
            <ArrowUpRight size={16} />
          </Link>

        </div>


        {/* Banner Illustration */}
        <div className="banner-art">

          <div className="art-circle circle-one" />
          <div className="art-circle circle-two" />

          <BriefcaseBusiness
            size={74}
            strokeWidth={1.1}
          />

        </div>

      </div>


      {/* Error Message */}
      {error && (
        <div className="notice error-notice">
          {error}
        </div>
      )}


      {/* Activity Heading */}
      <div className="section-title-row">

        <div>
          <span className="overline">
            AT A GLANCE
          </span>

          <h2>Your activity</h2>
        </div>

        <span className="live-label">
          <span />
          LIVE OVERVIEW
        </span>

      </div>


      {/* 8. Dashboard Metric Cards */}
      <div className="metric-grid">


        {/* Available Jobs */}
        <div className="metric-card">

          <div className="metric-icon mint">
            <BriefcaseBusiness size={20} />
          </div>

          <p>Available jobs</p>

          <strong>{data.totalJobs}</strong>

          <span>Opportunities to explore</span>

        </div>


        {/* Applications Sent */}
        <div className="metric-card">

          <div className="metric-icon peach">
            <ClipboardCheck size={20} />
          </div>

          <p>Applications sent</p>

          <strong>{total}</strong>

          <span>Your submitted applications</span>

        </div>


        {/* Shortlisted Applications */}
        <div className="metric-card">

          <div className="metric-icon lavender">
            <Target size={20} />
          </div>

          <p>Shortlisted</p>

          <strong>{shortlisted}</strong>

          <span>Applications progressing</span>

        </div>


        {/* Profile Completion */}
        <div className="metric-card">

          <div className="metric-icon mint">
            <UserRound size={20} />
          </div>

          <p>Profile completion</p>

          <strong>{completion}%</strong>

          <span>Keep your profile updated</span>

        </div>

      </div>


      {/* 9. Dashboard Main Content */}
      <div className="dashboard-grid">


        {/* Application Insights */}
        <section className="surface recent-panel">

          <div className="panel-heading">

            <div>
              <span className="overline">
                APPLICATION INSIGHTS
              </span>

              <h3>Application status</h3>
            </div>

            <Link to="/applications" className="text-link">
              View all
              <ArrowUpRight size={15} />
            </Link>

          </div>


          {/* Application Status Chart */}
          <div className="status-chart">

            <div className="status-chart-bars">

              {[
                ["Applied", applied, "#159b83"],
                ["Shortlisted", shortlisted, "#f0a04b"],
                ["Interview", interview, "#7885c5"],
                ["Selected", selected, "#46a477"]
              ].map(([label, value, color]) => (

                <div className="chart-column" key={label}>

                  <strong>{value}</strong>

                  <div className="chart-bar-bg">

                    <div
                      style={{
                        height: `${
                          total
                            ? Math.max(6, value / total * 100)
                            : 0
                        }%`,

                        background: color
                      }}
                    />

                  </div>

                  <span>{label}</span>

                </div>

              ))}

            </div>

            <div className="chart-caption">
              Your application journey at a glance
            </div>

          </div>


          {/* Recent Applications */}
          {data.recentApplications?.length > 0 && (

            <div className="recent-list">

              {data.recentApplications
                .slice(0, 3)
                .map(item => (

                  <div className="activity-row" key={item._id}>

                    <div className="company-mark">
                      {item.jobId?.company?.charAt(0) || "J"}
                    </div>

                    <div className="activity-info">

                      <strong>
                        {item.jobId?.title || "Job listing"}
                      </strong>

                      <span>
                        {item.jobId?.company || "Company"}
                      </span>

                    </div>

                    <span className="status-pill">
                      {item.status}
                    </span>

                  </div>

                ))}

            </div>

          )}

        </section>


        {/* Next Step Section */}
        <section className="surface tips-panel">

          <div className="tip-icon">
            <GraduationCap size={20} />
          </div>

          <span className="overline">
            YOUR NEXT STEP
          </span>

          <h3>Prepare beyond applying.</h3>

          <p>
            Compare your skills with a role and practise
            common interview questions to get ready
            for opportunities.
          </p>

          <Link to="/skill-gap" className="text-link">
            Analyze my skills
            <ArrowUpRight size={15} />
          </Link>


          {/* Other Feature Links */}
          <div className="tip-links">

            <Link to="/preparation">
              Interview preparation
              <ArrowUpRight size={14} />
            </Link>

            <Link to="/profile">
              Complete my profile
              <ArrowUpRight size={14} />
            </Link>

          </div>

        </section>

      </div>

    </div>

  );

}
