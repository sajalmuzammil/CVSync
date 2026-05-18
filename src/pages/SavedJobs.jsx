import { useState } from "react";
import { toast } from "react-toastify";
import EmptyState from "../components/EmptyState";
function SavedJobs() {
  const [savedJobs,
    setSavedJobs] =
    useState(
      JSON.parse(
        localStorage.getItem(
          "savedJobs"
        )
      ) || []
    );

  const [search,
    setSearch] =
    useState("");

  const handleRemoveJob =
    (id) => {
      const updatedJobs =
        savedJobs.filter(
          (job) =>
            job.id !== id
        );

      localStorage.setItem(
        "savedJobs",
        JSON.stringify(
          updatedJobs
        )
      );

      setSavedJobs(
        updatedJobs
      );

      toast(
        "Job Removed"
      );
    };

  const filteredJobs =
    savedJobs.filter(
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
    

      <h3       
       style={{
          textAlign:
            "center",
          color:
            "white",
          marginBottom:
            "50px",
          fontSize:
            "25px",
        }}
      >
        Your favourite saved opportunities
      </h3>

      {/* Stats Card */}
    
      

      {/* Search */}
      <input
        type="text"
        placeholder="Search Saved Jobs..."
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
            No Saved Jobs Yet 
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
                  Salary:
                </strong>{" "}
                {
                  job.salary
                }
              </p>

              <button
                onClick={() =>
                  handleRemoveJob(
                    job.id
                  )
                }
                style={
                  buttonStyle
                }
              >
                Remove
              </button>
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

const buttonStyle = {
  background:
    "#ef4444",
  border:
    "none",
  padding:
    "12px 22px",
  color:
    "white",
  borderRadius:
    "12px",
  cursor:
    "pointer",
  marginTop:
    "15px",
  fontWeight:
    "bold",
};

export default SavedJobs;