import { useState } from "react";
import jobsData from "../data/jobsData";
import JobCard from "../components/JobCard";
import EmptyState from "../components/EmptyState";

function Jobs() {
  const [search, setSearch] =
    useState("");

  const [location, setLocation] =
    useState("");

  const customJobs =
    JSON.parse(
      localStorage.getItem(
        "jobs"
      )
    ) || [];

  const allJobs = [
    ...jobsData,
    ...customJobs,
  ];

  const filteredJobs =
    allJobs.filter((job) => {
      const matchSearch =
        job.title
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const matchLocation =
        location === "" ||
        job.location
          .toLowerCase()
          .includes(
            location.toLowerCase()
          );

      return (
        matchSearch &&
        matchLocation
      );
    });

  return (
    <div
      style={{
        minHeight:
          "100vh",
        background:
          "linear-gradient(to bottom right, #020617, #0f172a, #1e293b)",
        padding:
          "40px",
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
        }}
      >
        Find Your
        Dream Job 
      </h1>

      <p
        style={{
          textAlign:
            "center",
          color:
            "#cbd5e1",
          marginBottom:
            "40px",
          fontSize:
            "18px",
        }}
      >
        Search jobs by
        title and
        location
      </p>

      {/* Search Section */}
      <div
        style={{
          display:
            "flex",
          justifyContent:
            "center",
          gap: "20px",
          flexWrap:
            "wrap",
          marginBottom:
            "50px",
        }}
      >
        <input
          type="text"
          placeholder=" Search Job..."
          value={search}
          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }
          style={
            inputStyle
          }
        />

        <input
          type="text"
          placeholder=" Location..."
          value={location}
          onChange={(e) =>
            setLocation(
              e.target.value
            )
          }
          style={
            inputStyle
          }
        />
      </div>

      {/* Jobs */}
      {filteredJobs.length ===
      0 ? (
       <EmptyState
  title="No Jobs Found"
  subtitle="Try another search or location"
/>
      ) : (
        filteredJobs.map(
          (job) => (
            <JobCard
              key={job.id}
              job={job}
            />
          )
        )
      )}
    </div>
  );
}

const inputStyle = {
  padding: "16px",
  width: "320px",
  borderRadius:
    "16px",
  border:
    "1px solid rgba(255,255,255,0.15)",
  outline: "none",
  background:
    "rgba(30,41,59,0.85)",
  color: "white",
  fontSize: "16px",
  backdropFilter:
    "blur(10px)",
  boxShadow:
    "0 0 20px rgba(59,130,246,0.15)",
};

export default Jobs;