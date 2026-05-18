function Loader() {
  return (
    <div
      style={{
        position:
          "fixed",
        top: 0,
        left: 0,
        width:
          "100%",
        height:
          "100vh",
        background:
          "#020617",
        display:
          "flex",
        justifyContent:
          "center",
        alignItems:
          "center",
        flexDirection:
          "column",
        zIndex:
          9999,
      }}
    >
      <div
        style={{
          width:
            "80px",
          height:
            "80px",
          border:
            "5px solid rgba(255,255,255,0.1)",
          borderTop:
            "5px solid #3b82f6",
          borderRadius:
            "50%",
          animation:
            "spin 1s linear infinite",
          boxShadow:
            "0 0 30px rgba(59,130,246,0.4)",
        }}
      />

      <h2
        style={{
          color:
            "white",
          marginTop:
            "25px",
          fontSize:
            "28px",
        }}
      >
        CVSync
      </h2>

      <p
        style={{
          color:
            "#94a3b8",
        }}
      >
        Loading your experience...
      </p>

      <style>
        {`
          @keyframes spin {
            0% {
              transform: rotate(0deg);
            }

            100% {
              transform: rotate(360deg);
            }
          }
        `}
      </style>
    </div>
  );
}

export default Loader;