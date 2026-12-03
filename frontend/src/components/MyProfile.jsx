
import { useEffect, useState } from "react";

import {
  UserRound,
  MapPin,
  Phone,
  Save,
  Sparkles,
  GraduationCap,
  Code2
} from "lucide-react";

import { apiRequest } from "../api.js";


// 1. EMPTY FORM DATA

const empty = {
  name: "",
  email: "",
  phone: "",
  location: "",
  bio: "",

  skillsText: "",
  college: "",
  degree: "",
  department: "",
  graduationYear: "",
  cgpa: "",

  softSkillsText: "",
  projectsText: "",
  certificationsText: ""
};


// 2. COMPONENT

export default function MyProfile() {

  // 3. STATE VARIABLES

  const [form, setForm] = useState(empty);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);


  // 4. LOAD PROFILE DATA

  useEffect(() => {

    apiRequest("/profile")

      .then((u) => {

        setForm({
          ...empty,
          ...u,

          skillsText: (u.skills || []).join(", "),

          softSkillsText: (u.softSkills || []).join(", "),

          projectsText: (u.projects || []).join("\n"),

          certificationsText: (u.certifications || []).join("\n")
        });

      })

      .catch((e) => {
        setMessage(e.message);
      })

      .finally(() => {
        setLoading(false);
      });

  }, []);


  // 5. HANDLE INPUT CHANGES

  function change(e) {

    setForm({
      ...form,
      [e.target.name]: e.target.value
    });

  }


  // 6. SAVE PROFILE DATA

  async function save(e) {

    e.preventDefault();

    setMessage("");

    try {

      const d = await apiRequest("/profile", {

        method: "PUT",

        body: JSON.stringify({

          ...form,

          skills: form.skillsText
            .split(",")
            .map(x => x.trim())
            .filter(Boolean),

          softSkills: form.softSkillsText
            .split(",")
            .map(x => x.trim())
            .filter(Boolean),

          projects: form.projectsText
            .split("\n")
            .map(x => x.trim())
            .filter(Boolean),

          certifications: form.certificationsText
            .split("\n")
            .map(x => x.trim())
            .filter(Boolean)

        })

      });

      setMessage(d.message);

    } catch (err) {

      setMessage(err.message);

    }

  }


  // 7. LOADING CONDITION

  if (loading) {

    return (
      <div className="surface loading-box">
        Loading your profile...
      </div>
    );

  }


  // 8. FORM FIELD DATA

  const fields = [

    { label: "Full name", name: "name" },

    {
      label: "Email address",
      name: "email",
      disabled: true
    },

    { label: "Phone number", name: "phone" },

    { label: "Location", name: "location" },

    { label: "College / University", name: "college" },

    {
      label: "Degree",
      name: "degree",
      placeholder: "B.E / B.Tech / B.Sc"
    },

    { label: "Department", name: "department" },

    {
      label: "Graduation year",
      name: "graduationYear",
      placeholder: "2028"
    },

    {
      label: "CGPA",
      name: "cgpa",
      placeholder: "8.5"
    }

  ];


  // 9. RETURN UI

  return (

    <div>

      {/* PAGE HEADING */}

      <div className="page-heading">

        <div>

          <span className="overline">
            YOUR PROFESSIONAL IDENTITY
          </span>

          <h1>My profile</h1>

          <p className="muted">
            Build a complete profile employers can understand.
          </p>

        </div>

      </div>


      {/* PROFILE LAYOUT */}

      <div className="profile-layout">


        {/* LEFT SIDE - PROFILE SUMMARY */}

        <section className="surface profile-summary">

          <div className="profile-avatar">
            <UserRound size={34} />
          </div>

          <h2>{form.name || "Your name"}</h2>

          <p>
            {form.degree || "Add your degree"}

            {form.department
              ? ` · ${form.department}`
              : ""}
          </p>


          {/* LOCATION */}

          <div className="profile-summary-line">

            <MapPin size={15} />

            {form.location || "Add your location"}

          </div>


          {/* PHONE */}

          <div className="profile-summary-line">

            <Phone size={15} />

            {form.phone || "Add your phone"}

          </div>


          {/* PROFILE TIP */}

          <div className="profile-tip">

            <Sparkles size={17} />

            <span>
              Keep your education, skills and projects updated
              to improve your job readiness.
            </span>

          </div>


          {/* SKILL COUNT */}

          <div className="profile-mini-stat">

            <strong>
              {
                form.skillsText
                  ? form.skillsText.split(",").filter(x => x.trim()).length
                  : 0
              }
            </strong>

            <span>Technical skills added</span>

          </div>

        </section>


        {/* RIGHT SIDE - PROFILE FORM */}

        <section className="surface profile-form-panel">

          <form
            onSubmit={save}
            className="profile-form"
          >


            {/* PERSONAL INFORMATION */}

            <div className="panel-heading">

              <div>

                <span className="overline">
                  PERSONAL INFORMATION
                </span>

                <h3>About you</h3>

              </div>

            </div>


            {/* PERSONAL INPUT FIELDS */}

            <div className="form-two">

              {fields.slice(0, 4).map((f) => (

                <div key={f.name}>

                  <label>{f.label}</label>

                  <input
                    name={f.name}
                    value={form[f.name] || ""}
                    onChange={change}
                    disabled={f.disabled}
                    placeholder={f.placeholder || ""}
                    required={f.name === "name"}
                  />

                </div>

              ))}

            </div>


            {/* BIO */}

            <label>Professional introduction</label>

            <textarea
              name="bio"
              rows="4"
              value={form.bio || ""}
              onChange={change}
              placeholder="Write a short introduction about your interests and career goals..."
            />


            {/* EDUCATION SECTION */}

            <div className="panel-heading profile-section-heading">

              <div>

                <span className="overline">
                  EDUCATION
                </span>

                <h3>
                  <GraduationCap size={18} />
                  Academic qualifications
                </h3>

              </div>

            </div>


            {/* EDUCATION INPUT FIELDS */}

            <div className="form-two">

              {fields.slice(4).map((f) => (

                <div key={f.name}>

                  <label>{f.label}</label>

                  <input
                    name={f.name}
                    value={form[f.name] || ""}
                    onChange={change}
                    placeholder={f.placeholder || ""}
                  />

                </div>

              ))}

            </div>


            {/* SKILLS AND EXPERIENCE */}

            <div className="panel-heading profile-section-heading">

              <div>

                <span className="overline">
                  SKILLS & EXPERIENCE
                </span>

                <h3>
                  <Code2 size={18} />
                  Your capabilities
                </h3>

              </div>

            </div>


            {/* TECHNICAL SKILLS */}

            <label>
              Technical skills

              <span className="label-hint">
                Separate with commas
              </span>

            </label>

            <input
              name="skillsText"
              value={form.skillsText || ""}
              onChange={change}
              placeholder="Java, React, Python, SQL"
            />


            {/* SOFT SKILLS */}

            <label>
              Soft skills

              <span className="label-hint">
                Separate with commas
              </span>

            </label>

            <input
              name="softSkillsText"
              value={form.softSkillsText || ""}
              onChange={change}
              placeholder="Communication, teamwork, problem solving"
            />


            {/* PROJECTS */}

            <label>
              Projects

              <span className="label-hint">
                One project per line
              </span>

            </label>

            <textarea
              name="projectsText"
              rows="3"
              value={form.projectsText || ""}
              onChange={change}
              placeholder="Project name - short description"
            />


            {/* CERTIFICATIONS */}

            <label>
              Certifications

              <span className="label-hint">
                One certification per line
              </span>

            </label>

            <textarea
              name="certificationsText"
              rows="3"
              value={form.certificationsText || ""}
              onChange={change}
              placeholder="Certification name"
            />


            {/* MESSAGE */}

            {message && (

              <div className="notice">
                {message}
              </div>

            )}


            {/* SAVE BUTTON */}

            <button
              className="btn-primary save-button"
            >

              <Save size={16} />

              Save complete profile

            </button>


          </form>

        </section>

      </div>

    </div>

  );

}
