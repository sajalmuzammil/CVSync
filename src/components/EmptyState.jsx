function EmptyState({
  title,
  subtitle,
}) {
  return (
    <div
      style={{
        textAlign:
          "center",
        marginTop:
          "80px",
        color:
          "white",
      }}
    >
      <div
        style={{
          fontSize:
            "90px",
          marginBottom:
            "20px",
          filter:
            "drop-shadow(0 0 20px rgba(59,130,246,0.3))",
        }}
      >
        📂
      </div>

      <h2
        style={{
          fontSize:
            "30px",
          marginBottom:
            "10px",
        }}
      >
        {title}
      </h2>

      <p
        style={{
          color:
            "#94a3b8",
          fontSize:
            "18px",
        }}
      >
        {subtitle}
      </p>
    </div>
  );
}

export default EmptyState;