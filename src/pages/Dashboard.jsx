import {
  useEffect,
  useState,
} from "react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function Dashboard() {
  const [
    applications,
    setApplications,
  ] = useState([]);

  const [
    savedJobs,
    setSavedJobs,
  ] = useState([]);

  const [
    reviewCount,
    setReviewCount,
  ] = useState(0);

  useEffect(() => {
    const loadDashboard =
      () => {
        const applied =
          JSON.parse(
            localStorage.getItem(
              "appliedJobs"
            )
          ) || [];

        const saved =
          JSON.parse(
            localStorage.getItem(
              "savedJobs"
            )
          ) || [];

        setApplications(
          applied
        );

        setSavedJobs(
          saved
        );

        let totalReviews =
          0;

        for (
          let key in
          localStorage
        ) {
          if (
            key.startsWith(
              "reviews-"
            )
          ) {
            const reviews =
              JSON.parse(
                localStorage.getItem(
                  key
                )
              ) || [];

            totalReviews +=
              reviews.length;
          }
        }

        setReviewCount(
          totalReviews
        );
      };

    loadDashboard();

    const interval =
      setInterval(() => {
        loadDashboard();
      }, 500);

    return () =>
      clearInterval(
        interval
      );
  }, []);

  const chartData = [
    {
      name:
        "Applications",
      value:
        applications.length,
    },
    {
      name:
        "Saved Jobs",
      value:
        savedJobs.length,
    },
    {
      name:
        "Reviews",
      value:
        reviewCount,
    },
  ];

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
            "55px",
          marginBottom:
            "10px",
          fontWeight:
            "bold",
        }}
      >
        Dashboard
      </h1>

      <p
        style={{
          textAlign:
            "center",
          color:
            "#94a3b8",
          marginBottom:
            "50px",
          fontSize:
            "18px",
        }}
      >
        Analytics Overview
        of your CVSync
        activity
      </p>

      <div
        style={{
          background:
            "rgba(30,41,59,0.85)",
          borderRadius:
            "30px",
          padding:
            "35px",
          height:
            "500px",
          backdropFilter:
            "blur(10px)",
          border:
            "1px solid rgba(255,255,255,0.08)",
          boxShadow:
            "0 20px 50px rgba(59,130,246,0.15)",
        }}
      >
        <h2
          style={{
            marginBottom:
              "25px",
            color:
              "white",
            textAlign:
              "center",
          }}
        >
          Analytics
          Overview 
        </h2>

        <ResponsiveContainer
          width="100%"
          height="90%"
        >
          <BarChart
            data={
              chartData
            }
          >
            <XAxis
              dataKey="name"
              stroke="#94a3b8"
            />

            <YAxis
              stroke="#94a3b8"
            />

            <Tooltip />

            <Bar
              dataKey="value"
              fill="#3b82f6"
              radius={[
                12, 12,
                0, 0,
              ]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default Dashboard;