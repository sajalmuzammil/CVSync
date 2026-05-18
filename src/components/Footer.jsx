function Footer() {
  return (
    <footer
      style={{
        background:
          "rgba(15,23,42,0.9)",
        backdropFilter:
          "blur(12px)",
        padding:
          "50px 30px",
        color:
          "white",
        borderTop:
          "1px solid rgba(255,255,255,0.08)",
        marginTop:
          "50px",
        boxShadow:
          "0 -10px 35px rgba(0,0,0,0.35)",
      }}
    >
      <div
        style={{
          maxWidth:
            "1200px",
          margin:
            "auto",
          display:
            "flex",
          justifyContent:
            "space-between",
          flexWrap:
            "wrap",
          gap:
            "30px",
        }}
      >
        {/* Logo Section */}
        <div
          style={
            cardStyle
          }
        >
         <div
  style={{
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "12px",
  }}
>
  <img
    src="/logo.png"
    alt="logo"
    style={{
      width: "45px",
      height: "45px",
      borderRadius: "10px",
    }}
  />

  <h2
    style={{
      margin: 0,
      background:
        "linear-gradient(90deg,#60a5fa,#3b82f6)",
      WebkitBackgroundClip:
        "text",
      WebkitTextFillColor:
        "transparent",
    }}
  >
    CVSync
  </h2>
</div>
          <p
            style={{
              color:
                "#cbd5e1",
              maxWidth:
                "300px",
              lineHeight:
                "1.8",
            }}
          >
            Smart job
            platform for
            finding your
            dream career
            with premium
            experience.
          </p>
        </div>

        {/* Links */}
        <div
          style={
            cardStyle
          }
        >
          <h3
            style={{
              marginBottom:
                "15px",
            }}
          >
            Quick Links
          </h3>

          <p
            style={
              textStyle
            }
          >
            Home
          </p>

          <p
            style={
              textStyle
            }
          >
            Jobs
          </p>

          <p
            style={
              textStyle
            }
          >
            Dashboard
          </p>

          <p
            style={
              textStyle
            }
          >
            Profile
          </p>
        </div>

        {/* Contact */}
        <div
          style={
            cardStyle
          }
        >
          <h3
            style={{
              marginBottom:
                "15px",
            }}
          >
            Contact
          </h3>

          <p
            style={
              textStyle
            }
          >
            +92-51-2310477
          </p>

          <p
            style={
              textStyle
            }
          >
            support@cvsync.com
          </p>

          <p
            style={
              textStyle
            }
          >
            Rawalpindi,
            Pakistan
          </p>
        </div>
      </div>

      <hr
        style={{
          margin:
            "35px 0",
          borderColor:
            "#334155",
        }}
      />

      <p
        style={{
          textAlign:
            "center",
          color:
            "#94a3b8",
          fontSize:
            "15px",
        }}
      >
        © 2026
        CVSync. All
        Rights
        Reserved.
      </p>
    </footer>
  );
}

const cardStyle = {
  background:
    "rgba(255,255,255,0.04)",
  padding:
    "20px",
  borderRadius:
    "18px",
  minWidth:
    "220px",
  boxShadow:
    "0 8px 20px rgba(0,0,0,0.25)",
  border:
    "1px solid rgba(255,255,255,0.06)",
  transition:
    "0.3s ease",
};

const textStyle = {
  color:
    "#cbd5e1",
  cursor:
    "pointer",
  marginBottom:
    "10px",
};

export default Footer;