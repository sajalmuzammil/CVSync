import { useEffect, useState } from "react";
import { toast } from "react-toastify";
function AdminPanel() {
  const [title, setTitle] =
    useState("");

  const [company, setCompany] =
    useState("");

  const [location, setLocation] =
    useState("");

  const [salary, setSalary] =
    useState("");

  const [skills, setSkills] =
    useState("");

  const [jobs, setJobs] =
    useState([]);

  const [editId, setEditId] =
    useState(null);

  useEffect(() => {
    loadJobs();
  }, []);

  const loadJobs = () => {
    const savedJobs =
      JSON.parse(
        localStorage.getItem(
          "jobs"
        )
      ) || [];

    setJobs(savedJobs);
  };

  const handleAddJob =
    () => {
      if (
        !title ||
        !company ||
        !location ||
        !salary ||
        !skills
      ) {
        toast(
          "Please fill all fields"
        );
        return;
      }

      const existingJobs =
        JSON.parse(
          localStorage.getItem(
            "jobs"
          )
        ) || [];

      if (editId) {
        const updatedJobs =
          existingJobs.map(
            (job) =>
              job.id ===
              editId
                ? {
                    ...job,
                    title,
                    company,
                    location,
                    salary,
                    skills:
                      skills
                        .split(",")
                        .map(
                          (
                            skill
                          ) =>
                            skill.trim()
                        ),
                  }
                : job
          );

        localStorage.setItem(
          "jobs",
          JSON.stringify(
            updatedJobs
          )
        );

        toast(
          "Job Updated Successfully"
        );

        setEditId(null);
      } else {
        const newJob = {
          id: Date.now(),
          title,
          company,
          location,
          salary,
          skills:
            skills
              .split(",")
              .map(
                (skill) =>
                  skill.trim()
              ),
          description:
            "New Job Opportunity",
          experience:
            "1+ Years",
        };

        existingJobs.push(
          newJob
        );

        localStorage.setItem(
          "jobs",
          JSON.stringify(
            existingJobs
          )
        );

        localStorage.setItem(
          "latestJob",
          JSON.stringify(
            newJob
          )
        );

        toast(
          "Job Added Successfully"
        );
      }

      setTitle("");
      setCompany("");
      setLocation("");
      setSalary("");
      setSkills("");

      loadJobs();
    };

  const handleDeleteJob =
    (id) => {
      const updatedJobs =
        jobs.filter(
          (job) =>
            job.id !== id
        );

      localStorage.setItem(
        "jobs",
        JSON.stringify(
          updatedJobs
        )
      );

      loadJobs();

      toast(
        "Job Deleted"
      );
    };

  const handleEditJob =
    (job) => {
      setTitle(job.title);

      setCompany(
        job.company
      );

      setLocation(
        job.location
      );

      setSalary(
        job.salary
      );

      setSkills(
        job.skills.join(
          ", "
        )
      );

      setEditId(job.id);
    };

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
            "35px",
        }}
      >
        Admin Panel 
      </h1>

      {/* Form */}
      <div
        style={{
          background:
            "rgba(30,41,59,0.88)",
          padding:
            "30px",
          borderRadius:
            "24px",
          marginBottom:
            "35px",
          backdropFilter:
            "blur(12px)",
          boxShadow:
            "0 15px 35px rgba(0,0,0,0.25)",
          border:
            "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <input
          type="text"
          placeholder="Job Title"
          value={title}
          onChange={(e) =>
            setTitle(
              e.target.value
            )
          }
          style={inputStyle}
        />

        <input
          type="text"
          placeholder="Company Name"
          value={company}
          onChange={(e) =>
            setCompany(
              e.target.value
            )
          }
          style={inputStyle}
        />

        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) =>
            setLocation(
              e.target.value
            )
          }
          style={inputStyle}
        />

        <input
          type="text"
          placeholder="Salary"
          value={salary}
          onChange={(e) =>
            setSalary(
              e.target.value
            )
          }
          style={inputStyle}
        />

        <input
          type="text"
          placeholder="Skills (React, JS)"
          value={skills}
          onChange={(e) =>
            setSkills(
              e.target.value
            )
          }
          style={inputStyle}
        />

        <button
          onClick={
            handleAddJob
          }
          style={buttonStyle}
        >
          {editId
            ? "Update Job"
            : "Add Job"}
        </button>
      </div>

      <h2
        style={{
          color:"white",
          marginBottom:
            "25px",
          fontSize:
            "32px",
        }}
      >
        Manage Jobs
      </h2>

      {jobs.length ===
      0 ? (
        <p>
          No Jobs Added
        </p>
      ) : (
        jobs.map((job) => (
          <div
            key={job.id}
            style={
              jobCard
            }
            onMouseEnter={(e) => {
              e.currentTarget.style.transform =
                "translateY(-8px) scale(1.02)";
              e.currentTarget.style.boxShadow =
                "0 20px 40px rgba(59,130,246,0.30)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform =
                "translateY(0px)";
              e.currentTarget.style.boxShadow =
                "0 10px 30px rgba(59,130,246,0.15)";
            }}
          >
            <h2 style={{
              color:"white",
            }}>
              {job.title}
            </h2>

            <p>
              Company:{" "}
              {
                job.company
              }
            </p>

            <p>
              Location:{" "}
              {
                job.location
              }
            </p>

            <p>
              Salary:{" "}
              {
                job.salary
              }
            </p>

            <div
              style={{
                display:
                  "flex",
                gap: "12px",
                marginTop:
                  "15px",
              }}
            >
              <button
                onClick={() =>
                  handleEditJob(
                    job
                  )
                }
                style={{
                  background:
                    "#f59e0b",
                  border:
                    "none",
                  padding:
                    "12px 18px",
                  color:
                    "white",
                  borderRadius:
                    "12px",
                  cursor:
                    "pointer",
                }}
              >
                Edit
              </button>

              <button
                onClick={() =>
                  handleDeleteJob(
                    job.id
                  )
                }
                style={{
                  background:
                    "#ef4444",
                  border:
                    "none",
                  padding:
                    "12px 18px",
                  color:
                    "white",
                  borderRadius:
                    "12px",
                  cursor:
                    "pointer",
                }}
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "15px",
  marginBottom: "15px",
  borderRadius: "16px",
  border:
    "1px solid rgba(255,255,255,0.1)",
  outline: "none",
  background:
    "rgba(15,23,42,0.8)",
  color: "white",
  boxSizing:
    "border-box",
  fontSize: "16px",
};

const buttonStyle = {
  background:
    "#3b82f6",
  border:
    "none",
  padding:
    "14px 24px",
  color:
    "white",
  borderRadius:
    "14px",
  cursor:
    "pointer",
  fontWeight:
    "bold",
  fontSize:
    "16px",
};

const jobCard = {
  background:
    "rgba(30,41,59,0.88)",
  padding:
    "25px",
  borderRadius:
    "22px",
  marginBottom:
    "22px",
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

export default AdminPanel;