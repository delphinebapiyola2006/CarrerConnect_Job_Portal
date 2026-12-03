
import { useEffect, useState } from "react";

import { Link } from "react-router-dom";

import {
  Target,
  CheckCircle2,
  AlertCircle,
  ArrowRight
} from "lucide-react";

import { apiRequest } from "../api.js";


// 1. COMPONENT

export default function SkillGap() {

  // 2. STATE VARIABLES

  const [jobs, setJobs] = useState([]);

  const [skills, setSkills] = useState([]);

  const [selected, setSelected] = useState("");

  const [loading, setLoading] = useState(true);


  // 3. LOAD JOBS AND PROFILE DATA

  useEffect(() => {

    Promise.all([
      apiRequest("/jobs"),
      apiRequest("/profile")
    ])

      .then(([j, p]) => {

        setJobs(j);

        setSkills(p.skills || []);

        if (j[0]) {
          setSelected(j[0]._id);
        }

      })

      .catch(() => {})

      .finally(() => {
        setLoading(false);
      });

  }, []);


  // 4. FIND SELECTED JOB

  const job = jobs.find(
    j => j._id === selected
  );


  // 5. GET USER SKILLS IN LOWERCASE

  const mine = skills.map(
    s => s.toLowerCase()
  );


  // 6. GET REQUIRED JOB SKILLS

  const required = job?.skills || [];


  // 7. FIND MATCHED SKILLS

  const matched = required.filter(
    s => mine.includes(s.toLowerCase())
  );


  // 8. FIND MISSING SKILLS

  const missing = required.filter(
    s => !mine.includes(s.toLowerCase())
  );


  // 9. CALCULATE SKILL MATCH PERCENTAGE

  const percent = required.length
    ? Math.round(
        matched.length / required.length * 100
      )
    : 0;


  // 10. LOADING CONDITION

  if (loading) {

    return (
      <div className="surface loading-box">
        Comparing your skills...
      </div>
    );

  }


  // 11. RETURN UI

  return (

    <div>


      {/* PAGE HEADING */}

      <div className="page-heading">

        <div>

          <span className="overline">
            CAREER INSIGHT · NEW
          </span>

          <h1>Skill gap analyzer</h1>

          <p className="muted">
            Compare your profile with a job and see what to learn next.
          </p>

        </div>

      </div>


      {/* INTRODUCTION SECTION */}

      <section className="surface analyzer-intro">

        <div className="analyzer-icon">
          <Target size={25} />
        </div>

        <div>

          <h2>Know your job readiness</h2>

          <p>
            Choose a role. CareerConnect compares the required skills
            with the technical skills saved in your profile.
          </p>

        </div>

        <Link to="/profile" className="text-link">

          Update my skills

          <ArrowRight size={15} />

        </Link>

      </section>


      {/* SKILL ANALYZER PANEL */}

      <section className="surface analyzer-panel">


        {/* JOB SELECTION */}

        <label>Select a job to compare</label>

        <select
          value={selected}
          onChange={e => setSelected(e.target.value)}
        >

          {jobs.map(j => (

            <option key={j._id} value={j._id}>
              {j.title} – {j.company}
            </option>

          ))}

        </select>


        {/* CHECK WHETHER JOB EXISTS */}

        {!job ? (

          <p>No jobs available yet.</p>

        ) : (

          <>


            {/* MATCH OVERVIEW */}

            <div className="match-overview">

              <div>

                <span className="overline">
                  YOUR SKILL MATCH
                </span>

                <div className="match-number">
                  {percent}%
                </div>

                <p>
                  {matched.length} of {required.length} required skills matched
                </p>

              </div>


              {/* CIRCULAR MATCH INDICATOR */}

              <div
                className="match-ring"
                style={{
                  background: `conic-gradient(
                    #159b83 ${percent * 3.6}deg,
                    #e9efec 0deg
                  )`
                }}
              >

                <div>
                  {percent}%
                </div>

              </div>

            </div>


            {/* PROGRESS BAR */}

            <div className="match-track">

              <div
                style={{
                  width: `${percent}%`
                }}
              />

            </div>


            {/* SKILL COMPARISON */}

            <div className="skill-columns">


              {/* SKILLS USER HAS */}

              <div>

                <h3>
                  <CheckCircle2 size={18} />
                  Skills you have
                </h3>

                {matched.length ? (

                  matched.map(s => (

                    <span
                      className="skill-result good"
                      key={s}
                    >
                      {s}
                    </span>

                  ))

                ) : (

                  <p className="muted">
                    No matching skills yet.
                  </p>

                )}

              </div>


              {/* MISSING SKILLS */}

              <div>

                <h3>
                  <AlertCircle size={18} />
                  Skills to develop
                </h3>

                {missing.length ? (

                  missing.map(s => (

                    <span
                      className="skill-result missing"
                      key={s}
                    >
                      {s}
                    </span>

                  ))

                ) : (

                  <p className="muted">
                    Great! All listed skills match your profile.
                  </p>

                )}

              </div>

            </div>


            {/* NEXT STEP SUGGESTION */}

            <div className="analyzer-note">

              <strong>Your next step</strong>

              <p>

                {missing.length

                  ? `Focus on ${missing.slice(0, 2).join(" and ")} to improve your match for this role.`

                  : "Your listed skills match this job's requirements. Review the job description before applying."

                }

              </p>


              {/* INTERVIEW PREPARATION LINK */}

              <Link
                to="/preparation"
                className="text-link"
              >

                Go to interview preparation

                <ArrowRight size={15} />

              </Link>

            </div>


          </>

        )}

      </section>

    </div>

  );

}
