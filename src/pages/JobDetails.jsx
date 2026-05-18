import { useParams } from "react-router-dom";
import jobsData from "../data/jobsData";
import { Link } from "react-router-dom";
import JobReviews from "../components/JobReviews";

function JobDetails() {
  const { id } = useParams();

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
  (item) => item.id === Number(id)
);

  if (!job) {
    return (
      <h1 style={{ color: "white" }}>
        Job Not Found
      </h1>
    );
  }

  return (
    <div
      style={{
        padding: "50px",
        color: "white",
      }}
    >
      <h1 style={{
        color:"white",
      }}>
        {job.title}</h1>

      <h3>Company: {job.company}</h3>

      <p>Location: {job.location}</p>

      <p>Salary: {job.salary}</p>

      <p>Experience: {job.experience}</p>

      <h3>Required Skills:</h3>

      <ul>
        {job.skills.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>

      <p>{job.description}</p>

<Link to={`/apply/${job.id}`}>
  <button
    style={{
      background: "#3b82f6",
      border: "none",
      padding: "12px 20px",
      color: "white",
      borderRadius: "8px",
      cursor: "pointer",
    }}
  >
    Apply for Job
  </button>
</Link>
<JobReviews
  jobId={job.id}
/>
    </div>
  );
}

export default JobDetails;