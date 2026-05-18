import { toast } from "react-toastify";
 import {
  Link,
} from "react-router-dom";
import {
  useState,
} from "react";

function JobCard({
  job,
}) {
  const [
    isSaved,
    setIsSaved,
  ] = useState(() => {
    const savedJobs =
      JSON.parse(
        localStorage.getItem(
          "savedJobs"
        )
      ) || [];

    return savedJobs.some(
      (item) =>
        item.id ===
        job.id
    );
  });

  const handleSaveJob =
    () => {
      const savedJobs =
        JSON.parse(
          localStorage.getItem(
            "savedJobs"
          )
        ) || [];

      if (
        isSaved
      ) {
        const updatedJobs =
          savedJobs.filter(
            (
              item
            ) =>
              item.id !==
              job.id
          );

        localStorage.setItem(
          "savedJobs",
          JSON.stringify(
            updatedJobs
          )
        );

        setIsSaved(
          false
        );

        toast(
          "Job Unsaved"
        );
      } else {
        savedJobs.push(
          job
        );

        localStorage.setItem(
          "savedJobs",
          JSON.stringify(
            savedJobs
          )
        );

        setIsSaved(
          true
        );

        toast(
          "Job Saved Successfully"
        );
      }

      window.dispatchEvent(
        new Event(
          "storage"
        )
      );
    };

  return (
    <div
      style={{
        background:
          "rgba(30,41,59,0.9)",
        padding:
          "25px",
        borderRadius:
          "22px",
        marginBottom:
          "25px",
        color:
          "white",
        boxShadow:
          "0 15px 35px rgba(0,0,0,0.4)",
        transition:
          "all 0.3s ease",
        border:
          "1px solid rgba(255,255,255,0.08)",
      }}
      onMouseEnter={(
        e
      ) => {
        e.currentTarget.style.transform =
          "translateY(-8px)";
        e.currentTarget.style.boxShadow =
          "0 25px 45px rgba(59,130,246,0.2)";
      }}
      onMouseLeave={(
        e
      ) => {
        e.currentTarget.style.transform =
          "translateY(0px)";
        e.currentTarget.style.boxShadow =
          "0 15px 35px rgba(0,0,0,0.4)";
      }}
    >
      <h2
        style={{
          color:"white",
          marginBottom:
            "10px",
        }}
      >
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

      <div
        style={{
          display:
            "flex",
          gap:
            "12px",
          marginTop:
            "20px",
          flexWrap:
            "wrap",
        }}
      >
        <Link
          to={`/job/${job.id}`}
        >
          <button
            style={{
              background:
                "linear-gradient(135deg, #2563eb, #3b82f6)",
              border:
                "none",
              padding:
                "12px 20px",
              color:
                "white",
              borderRadius:
                "12px",
              cursor:
                "pointer",
              fontWeight:
                "bold",
            }}
          >
            View Details
          </button>
        </Link>

        <button
          onClick={
            handleSaveJob
          }
          style={{
            background:
              isSaved
                ? "linear-gradient(135deg, #dc2626, #ef4444)"
                : "linear-gradient(135deg, #0f172a, #1e293b)",
            border:
              "1px solid rgba(255,255,255,0.1)",
            padding:
              "12px 20px",
            color:
              "white",
            borderRadius:
              "12px",
            cursor:
              "pointer",
            fontWeight:
              "bold",
          }}
        >
          {isSaved
            ? "Unsave Job "
            : "Save Job "}
        </button>
      </div>
    </div>
  );
}

export default JobCard;