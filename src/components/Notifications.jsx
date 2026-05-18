import { useEffect, useState } from "react";

function Notifications() {
  const [message, setMessage] =
    useState("");

  useEffect(() => {
    const interval =
      setInterval(() => {
        const latestJob =
          localStorage.getItem(
            "latestJob"
          );

        if (latestJob) {
          const job =
            JSON.parse(
              latestJob
            );

          setMessage(
            `🆕 New Job Added: ${job.title}`
          );

          localStorage.removeItem(
            "latestJob"
          );

          setTimeout(() => {
            setMessage("");
          }, 4000);
        }
      }, 500);

    return () =>
      clearInterval(
        interval
      );
  }, []);

  if (!message)
    return null;

  return (
    <div
      style={{
        position:
          "fixed",
        top: "80px",
        right: "20px",
        background:
          "#22c55e",
        color:
          "white",
        padding:
          "16px 20px",
        borderRadius:
          "12px",
        zIndex: 99999,
        fontWeight:
          "bold",
        boxShadow:
          "0 0 20px rgba(0,0,0,0.4)",
      }}
    >
      {message}
    </div>
  );
}

export default Notifications;