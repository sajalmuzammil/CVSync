import { useState } from "react";
import { toast } from "react-toastify";
import {
  useParams,
  useNavigate,
} from "react-router-dom";
import jobsData from "../data/jobsData";
import { extractTextFromPDF } from "../services/cvParser";
import jsPDF from "jspdf";

function ApplyJob() {
  const { id } = useParams();
  const navigate =
    useNavigate();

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

  const job = allJobs.find(
    (item) =>
      item.id === Number(id)
  );

  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [phone, setPhone] =
    useState("");

  const [skills, setSkills] =
    useState("");

  const [cvFile, setCvFile] =
    useState(null);

  const [result, setResult] =
    useState(null);

  const handleApply =
    async () => {
      const isLoggedIn =
        localStorage.getItem(
          "isLoggedIn"
        );

      if (!isLoggedIn) {
        toast(
          "Please Login First"
        );

        navigate("/login");
        return;
      }

      if (!cvFile) {
        toast(
          "Please upload CV"
        );
        return;
      }

      try {
        const cvText =
          await extractTextFromPDF(
            cvFile
          );

        const cvContent =
          cvText.toLowerCase();

        const requiredSkills =
          job.skills.map(
            (skill) =>
              skill.toLowerCase()
          );

        const matchedSkills =
          requiredSkills.filter(
            (skill) =>
              cvContent.includes(
                skill
              )
          );

        const missingSkills =
          requiredSkills.filter(
            (skill) =>
              !cvContent.includes(
                skill
              )
          );

        const score =
          Math.round(
            (matchedSkills.length /
              requiredSkills.length) *
              100
          );

        const finalResult =
          {
            score,
            matchedSkills,
            missingSkills,
            valid:
              score >= 60,
          };

        setResult(
          finalResult
        );

        const applicationData =
          {
            name,
            email,
            phone,
            jobTitle:
              job.title,
            score,
            status:
              score >= 60
                ? "Accepted"
                : "Rejected",
          };
          const appliedJobs =
  JSON.parse(
    localStorage.getItem(
      "appliedJobs"
    )
  ) || [];

const newApplication =
  {
    id: Date.now(),
    jobTitle:
      job.title,
    company:
      job.company,
    appliedAt:
      new Date().toLocaleString(),
    status:
      "Applied",
  };

appliedJobs.push(
  newApplication
);

localStorage.setItem(
  "appliedJobs",
  JSON.stringify(
    appliedJobs
  )
);

        const existingApplications =
          JSON.parse(
            localStorage.getItem(
              "applications"
            )
          ) || [];

        existingApplications.push(
          applicationData
        );

        localStorage.setItem(
          "applications",
          JSON.stringify(
            existingApplications
          )
        );
      } catch (
        error
      ) {
        console.log(
          error
        );

        toast(
          "Error reading PDF file"
        );
      }
    };

  const downloadReport =
    () => {
      const doc =
        new jsPDF();

      doc.setFontSize(
        20
      );

      doc.text(
        "CV Analysis Report",
        20,
        20
      );

      doc.setFontSize(
        14
      );

      doc.text(
        `Job Title: ${job.title}`,
        20,
        40
      );

      doc.text(
        `Match Score: ${result.score}%`,
        20,
        55
      );

      doc.text(
        `Status: ${
          result.valid
            ? "Suitable"
            : "Not Suitable"
        }`,
        20,
        70
      );

      doc.text(
        "Matched Skills:",
        20,
        90
      );

      result.matchedSkills.forEach(
        (
          skill,
          index
        ) => {
          doc.text(
            `• ${skill}`,
            25,
            100 +
              index *
                10
          );
        }
      );

      doc.text(
        "Missing Skills:",
        20,
        150
      );

      result.missingSkills.forEach(
        (
          skill,
          index
        ) => {
          doc.text(
            `• ${skill}`,
            25,
            160 +
              index *
                10
          );
        }
      );

      doc.save(
        "CV_Report.pdf"
      );
    };

  if (!job) {
    return (
      <h1
        style={{
          color:
            "white",
        }}
      >
        Job Not Found
      </h1>
    );
  }

  return (
    <div
      style={{
        minHeight:
          "100vh",
        background:
          "#020617",
        color:
          "white",
        display:
          "flex",
        justifyContent:
          "center",
        alignItems:
          "center",
        padding:
          "40px",
      }}
    >
      <div
        style={{
          background:
            "#1e293b",
          padding:
            "40px",
          borderRadius:
            "20px",
          width:
            "500px",
        }}
      >
        <h1
          style={{
            textAlign:
              "center",
            marginBottom:
              "20px",
          }}
        >
          Apply for{" "}
          {job.title}
        </h1>

        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(
            e
          ) =>
            setName(
              e.target
                .value
            )
          }
          style={
            inputStyle
          }
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(
            e
          ) =>
            setEmail(
              e.target
                .value
            )
          }
          style={
            inputStyle
          }
        />

        <input
          type="text"
          placeholder="Phone"
          value={phone}
          onChange={(
            e
          ) =>
            setPhone(
              e.target
                .value
            )
          }
          style={
            inputStyle
          }
        />

        <input
          type="text"
          placeholder="Skills"
          value={skills}
          onChange={(
            e
          ) =>
            setSkills(
              e.target
                .value
            )
          }
          style={
            inputStyle
          }
        />

        <input
          type="file"
          accept=".pdf"
          onChange={(
            e
          ) =>
            setCvFile(
              e.target
                .files[0]
            )
          }
          style={{
            marginBottom:
              "20px",
            color:
              "white",
          }}
        />

        <button
          onClick={
            handleApply
          }
          style={{
            width:
              "100%",
            background:
              "#3b82f6",
            color:
              "white",
            border:
              "none",
            padding:
              "14px",
            borderRadius:
              "10px",
            cursor:
              "pointer",
          }}
        >
          Check CV Match
        </button>

        {result && (
          <div
            style={{
              marginTop:
                "25px",
              background:
                "#0f172a",
              padding:
                "20px",
              borderRadius:
                "12px",
            }}
          >
            <h2>
              Match
              Score:{" "}
              {
                result.score
              }
              %
            </h2>

            <h3>
              {result.valid
                ? "✅ Suitable Candidate"
                : "❌ Not Suitable"}
            </h3>

            <h4>
              Matched
              Skills
            </h4>

            <ul>
              {result.matchedSkills.map(
                (
                  skill,
                  index
                ) => (
                  <li
                    key={
                      index
                    }
                  >
                    {
                      skill
                    }
                  </li>
                )
              )}
            </ul>

            <h4>
              Missing
              Skills
            </h4>

            <ul>
              {result.missingSkills.map(
                (
                  skill,
                  index
                ) => (
                  <li
                    key={
                      index
                    }
                  >
                    {
                      skill
                    }
                  </li>
                )
              )}
            </ul>

            <button
              onClick={
                downloadReport
              }
              style={{
                width:
                  "100%",
                background:
                  "#10b981",
                border:
                  "none",
                padding:
                  "12px",
                color:
                  "white",
                borderRadius:
                  "10px",
                marginTop:
                  "20px",
                cursor:
                  "pointer",
              }}
            >
              Download
              PDF Report
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom:
    "15px",
  borderRadius:
    "10px",
  border:
    "1px solid gray",
  outline: "none",
  boxSizing:
    "border-box",
};

export default ApplyJob;