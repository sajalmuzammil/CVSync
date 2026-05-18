import { Link } from "react-router-dom";

function Home() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(to bottom right, #020617, #0f172a, #1e293b)",
        color: "white",
        overflow: "hidden",
        position: "relative",
        padding: "40px",
      }}
    >
      {/* Glow Effects */}
      <div
        style={{
          position: "absolute",
          top: "-120px",
          left: "-120px",
          width: "320px",
          height: "320px",
          background: "#3b82f6",
          borderRadius: "50%",
          filter: "blur(120px)",
          opacity: 0.25,
        }}
      />

      <div
        style={{
          position: "absolute",
          bottom: "-120px",
          right: "-120px",
          width: "320px",
          height: "320px",
          background: "#8b5cf6",
          borderRadius: "50%",
          filter: "blur(120px)",
          opacity: 0.2,
        }}
      />

      {/* Hero Section */}
      <div
        style={{
          textAlign: "center",
          marginTop: "80px",
          position: "relative",
          zIndex: 1,
        }}
      >
        <h1
          style={{
            fontSize: "58px",
            fontWeight: "bold",
            marginBottom: "20px",
            color:"white",
          }}
        >

          Welcome to{" "}
          <span
            style={{
              color: "#3b82f6",
            }}
          >
            CVSync
          </span>
        </h1>

        <p
          style={{
            fontSize: "22px",
            color: "#cbd5e1",
            maxWidth: "750px",
            margin: "auto",
            lineHeight: "1.8",
          }}
        >
          Find your dream job with smart CVSync,
          personalized recommendations and real-time
          application tracking.
        </p>

        {/* Buttons */}
        <div
          style={{
            marginTop: "40px",
            display: "flex",
            justifyContent: "center",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          <Link to="/jobs">
            <button
              style={{
                background: "#3b82f6",
                border: "none",
                padding: "15px 35px",
                color: "white",
                borderRadius: "12px",
                cursor: "pointer",
                fontSize: "18px",
                fontWeight: "bold",
                boxShadow:
                  "0 0 20px rgba(59,130,246,0.4)",
              }}
            >
              Browse Jobs
            </button>
          </Link>

          <Link to="/signup">
            <button
              style={{
                background: "transparent",
                border:
                  "2px solid #3b82f6",
                padding: "15px 35px",
                color: "white",
                borderRadius: "12px",
                cursor: "pointer",
                fontSize: "18px",
                fontWeight: "bold",
              }}
            >
              Get Started
            </button>
          </Link>
        </div>
      </div>

      {/* Feature Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "25px",
          marginTop: "90px",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div style={cardStyle}>
          <h2 style={{
            color:"white",
          }}>
             AI CV Match</h2>
          <p>
            Smart resume matching to check
            whether your CV fits the job.
          </p>
        </div>

        <div style={cardStyle}>
          <h2 style={{
            color:"white",
          }}> Job Tracking</h2>
          <p>
            Track applied jobs, interviews
            and application status easily.
          </p>
        </div>

        <div style={cardStyle}>
          <h2 style={{
            color:"white",
          }}> Recommendations</h2>
          <p>
            Get personalized jobs based on
            your skills and experience.
          </p>
        </div>
      </div>

      {/* Stats Section */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "30px",
          flexWrap: "wrap",
          marginTop: "80px",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div style={statsCard}>
          <h1 style={{
            color:"white",
          }}>200+</h1>
          <p>Jobs</p>
        </div>

        <div style={statsCard}>
          <h1 style={{
            color:"white",
          }}>100+</h1>
          <p>Companies</p>
        </div>

        <div style={statsCard}>
          <h1 style={{
            color:"white",
          }}>90%</h1>
          <p>Success Rate</p>
        </div>
      </div>
    </div>
  );
}

const cardStyle = {
  background: "rgba(30,41,59,0.8)",
  padding: "30px",
  borderRadius: "20px",
  textAlign: "center",
  backdropFilter: "blur(10px)",
  boxShadow:
    "0 0 20px rgba(255,255,255,0.05)",
};

const statsCard = {
  background: "#1e293b",
  padding: "25px 40px",
  borderRadius: "18px",
  textAlign: "center",
  minWidth: "180px",
  boxShadow:
    "0 0 20px rgba(59,130,246,0.15)",
};

export default Home;