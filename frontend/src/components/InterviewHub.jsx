
import { useState } from "react";

import {
  BookOpenCheck,
  Code2,
  Users,
  Brain,
  CheckCircle2
} from "lucide-react";


// 1. Interview Preparation Topics
const topics = [

  {
    group: "Technical",
    icon: Code2,

    items: [
      "Explain object-oriented programming.",
      "What is the difference between GET and POST?",
      "Explain arrays and linked lists.",
      "What is a database and why do we use it?",
      "Explain the project you have built."
    ]
  },

  {
    group: "Aptitude",
    icon: Brain,

    items: [
      "Practise percentages and profit/loss.",
      "Solve time, speed and distance problems.",
      "Revise number series and logical reasoning.",
      "Practise basic data interpretation."
    ]
  },

  {
    group: "HR interview",
    icon: Users,

    items: [
      "Tell me about yourself.",
      "What are your strengths and areas to improve?",
      "Describe a challenge you solved in a project.",
      "Why are you interested in this role?"
    ]
  }

];


// 2. Interview Hub Component
export default function InterviewHub() {


  // 3. Store Completed Topics
  const [done, setDone] = useState(() => {

    try {

      return JSON.parse(
        localStorage.getItem("careerPrepDone") || "[]"
      );

    } catch {

      return [];

    }

  });


  // 4. Toggle Topic Completion
  function toggle(item) {

    const next = done.includes(item)

      ? done.filter(x => x !== item)

      : [...done, item];

    setDone(next);

    localStorage.setItem(
      "careerPrepDone",
      JSON.stringify(next)
    );

  }


  // 5. Calculate Total Topics
  const total = topics.reduce(
    (n, t) => n + t.items.length,
    0
  );


  // 6. Display Interview Hub UI
  return (

    <div>


      {/* Page Heading */}
      <div className="page-heading">

        <div>

          <span className="overline">
            CAREER DEVELOPMENT · NEW
          </span>

          <h1>Interview preparation hub</h1>

          <p className="muted">
            Practise a little every day and track what you
            have completed.
          </p>

        </div>

      </div>


      {/* 7. Preparation Progress */}
      <section className="surface prep-progress">


        {/* Progress Icon */}
        <div className="prep-progress-icon">
          <BookOpenCheck size={25} />
        </div>


        {/* Progress Details */}
        <div className="prep-progress-copy">

          <span className="overline">
            YOUR PREPARATION PROGRESS
          </span>

          <h2>
            {done.length} of {total} topics completed
          </h2>


          {/* Progress Bar */}
          <div className="match-track">

            <div
              style={{
                width: `${done.length / total * 100}%`
              }}
            />

          </div>

        </div>


        {/* Completion Percentage */}
        <strong>
          {Math.round(done.length / total * 100)}%
        </strong>

      </section>


      {/* 8. Preparation Topic Cards */}
      <div className="prep-grid">


        {topics.map(topic => {

          // Get the icon for each topic
          const Icon = topic.icon;


          return (

            <section
              className="surface prep-card"
              key={topic.group}
            >


              {/* Topic Heading */}
              <div className="prep-card-title">


                {/* Topic Icon */}
                <div className="prep-topic-icon">
                  <Icon size={20} />
                </div>


                {/* Topic Name and Completed Count */}
                <div>

                  <h2>{topic.group}</h2>

                  <p>
                    {
                      topic.items.filter(
                        x => done.includes(x)
                      ).length
                    }

                    {" / "}

                    {topic.items.length} completed
                  </p>

                </div>

              </div>


              {/* Topic Checklist */}
              {topic.items.map(item => (

                <label
                  className="prep-check"
                  key={item}
                >


                  {/* Checkbox */}
                  <input
                    type="checkbox"
                    checked={done.includes(item)}
                    onChange={() => toggle(item)}
                  />


                  {/* Question or Practice Topic */}
                  <span>
                    {item}
                  </span>


                  {/* Completed Icon */}
                  {done.includes(item) && (
                    <CheckCircle2 size={16} />
                  )}

                </label>

              ))}


            </section>

          );

        })}


      </div>


      {/* 9. Footer Message */}
      <p className="muted prep-footnote">

        Your checklist is saved in this browser, so your
        progress remains when you return on the same device.

      </p>


    </div>

  );

}
