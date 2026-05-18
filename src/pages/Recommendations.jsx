import { useState } from "react";
import jobsData from "../data/jobsData";

function Recommendations() {
  const applications =
    JSON.parse(
      localStorage.getItem(
        "applications"
      )
    ) || [];

  const userSkills =
    applications.flatMap(
      (app) =>
        app.skills
          ? app.skills
              .split(",")
              .map((s) =>
                s.trim()
                  .toLowerCase()
              )
          : []
    );

  const recommendedJobs =
    jobsData.filter((job) =>
      job.skills.some(
        (skill) =>
          userSkills.includes(
            skill.toLowerCase()
          )
      )
    );

  const [search,
    setSearch] =
    useState("");

  const filteredJobs =
    recommendedJobs.filter(
      (job) =>
        job.title
          .toLowerCase()
          .includes(
            search.toLowerCase()
          )
    );

  return (
    <div
      style={{
        minHeight:
          "100vh",
        background:
          "linear-gradient(to bottom right, #020617, #0f172a, #1e293b)",
        padding:
          "50px 30px",
        color:
          "white",
      }}
    >
      <h1
        style={{
          color:"white",
          textAlign:
            "center",
          fontSize:
            "50px",
          marginBottom:
            "10px",
          textShadow:
            "0 0 20px rgba(59,130,246,0.4)",
        }}
      >
        Recommended Jobs 
      </h1>

      <p
        style={{
          textAlign:
            "center",
          color:
            "#94a3b8",
          marginBottom:
            "40px",
          fontSize:
            "18px",
        }}
      >
        Jobs matched according to your skills
      </p>

      {/* Stats Card */}
      

       

      {/* Search */}
      <input
        type="text"
        placeholder="Search Recommended Jobs..."
        value={search}
        onChange={(e) =>
          setSearch(
            e.target.value
          )
        }
        style={{
          width: "100%",
          padding: "16px",
          borderRadius:
            "16px",
          border:
            "1px solid rgba(255,255,255,0.1)",
          background:
            "rgba(15,23,42,0.8)",
          color:
            "white",
          outline:
            "none",
          marginBottom:
            "30px",
          fontSize:
            "16px",
          boxSizing:
            "border-box",
        }}
      />

      {filteredJobs.length ===
      0 ? (
        <div
          style={{
            textAlign:
              "center",
            marginTop:
              "80px",
          }}
        >
          <h2
            style={{
              color:
                "#94a3b8",
              fontSize:
                "30px",
            }}
          >
            No Recommendations Yet 
          </h2>
        </div>
      ) : (
        filteredJobs.map(
          (job) => (
            <div
              key={job.id}
              style={
                cardStyle
              }
              onMouseEnter={(
                e
              ) => {
                e.currentTarget.style.transform =
                  "translateY(-8px) scale(1.02)";
                e.currentTarget.style.boxShadow =
                  "0 20px 40px rgba(59,130,246,0.30)";
              }}
              onMouseLeave={(
                e
              ) => {
                e.currentTarget.style.transform =
                  "translateY(0px)";
                e.currentTarget.style.boxShadow =
                  "0 10px 30px rgba(59,130,246,0.15)";
              }}
            >
              <h2>
                {
                  job.title
                }
              </h2>

              <p>
                <strong>
                  Company:
                </strong>{" "}
                {
                  job.company
                }
              </p>

              <p>
                <strong>
                  Location:
                </strong>{" "}
                {
                  job.location
                }
              </p>

              <p>
                <strong>
                  Skills:
                </strong>{" "}
                {
                  job.skills.join(
                    ", "
                  )
                }
              </p>
            </div>
          )
        )
      )}
    </div>
  );
}

const cardStyle = {
  background:
    "rgba(30,41,59,0.88)",
  padding:
    "28px",
  borderRadius:
    "24px",
  marginBottom:
    "25px",
  color:
    "white",
  backdropFilter:
    "blur(12px)",
  boxShadow:
    "0 10px 30px rgba(59,130,246,0.15)",
  border:
    "1px solid rgba(255,255,255,0.08)",
  transition:
    "all 0.3s ease",
};

export default Recommendations;