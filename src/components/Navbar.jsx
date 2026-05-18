import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate =
    useNavigate();

  const isLoggedIn =
    localStorage.getItem(
      "isLoggedIn"
    );

  const user =
    JSON.parse(
      localStorage.getItem(
        "user"
      )
    );

  const savedJobs =
    JSON.parse(
      localStorage.getItem(
        "savedJobs"
      )
    ) || [];

  const handleLogout =
    () => {
      localStorage.removeItem(
        "isLoggedIn"
      );

      navigate("/login");
    };

  return (
    <nav
      style={{
        background:
          "rgba(15,23,42,0.85)",
        backdropFilter:
          "blur(10px)",
        padding:
          "18px 22px",
        display:
          "flex",
        justifyContent:
          "space-between",
        alignItems:
          "center",
        borderBottom:
          "1px solid rgba(255,255,255,0.08)",
        boxShadow:
          "0 8px 25px rgba(0,0,0,0.35)",
        position:
          "sticky",
        top: 0,
        zIndex:
          1000,
      }}
    >
      {/* Logo */}
    <div
  style={{
    display: "flex",
    alignItems: "center",
    gap: "10px",
  }}
>
  <img
    src="/logo.png"
    alt="logo"
    style={{
      width: "42px",
      height: "42px",
      borderRadius: "10px",
      objectFit: "cover",
    }}
  />

  <h2
    style={{
      margin: 0,
      fontSize: "26px",
      fontWeight: "bold",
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

      {/* Nav Links */}
      <div
        style={{
          display:
            "flex",
          alignItems:
            "center",
          gap:
            "18px",
          flexWrap:
            "wrap",
        }}
      >
        <Link
          to="/"
          style={linkStyle}
        >
          Home
        </Link>

        <Link
          to="/jobs"
          style={linkStyle}
        >
          Jobs
        </Link>

        <Link
          to="/dashboard"
          style={linkStyle}
        >
          Dashboard
        </Link>

        <Link
          to="/admin"
          style={linkStyle}
        >
          Admin
        </Link>

        <Link
          to="/saved-jobs"
          style={linkStyle}
        >
          Saved 
          
          
        </Link>

        {isLoggedIn && (
          <Link
            to="/profile"
            style={linkStyle}
          >
            Profile
          </Link>
        )}

        {!isLoggedIn ? (
          <>
            <Link
              to="/login"
              style={
                linkStyle
              }
            >
              Login
            </Link>

            <Link
              to="/signup"
            >
              <button
                style={{
                  background:
                    "linear-gradient(135deg,#2563eb,#3b82f6)",
                  border:
                    "none",
                  padding:
                    "8px 16px",
                  borderRadius:
                    "10px",
                  color:
                    "white",
                  cursor:
                    "pointer",
                  fontWeight:
                    "bold",
                  boxShadow:
                    "0 4px 15px rgba(59,130,246,0.3)",
                }}
              >
                Sign Up
              </button>
            </Link>
          </>
        ) : (
          <>
            <span
              style={{
                color:
                  "white",
                background:
                  "rgba(255,255,255,0.06)",
                padding:
                  "8px 14px",
                borderRadius:
                  "10px",
              }}
            >
              Welcome,{" "}
              {
                user?.name
              }
            </span>

            <button
              onClick={
                handleLogout
              }
              style={{
                background:
                  "linear-gradient(135deg,#dc2626,#ef4444)",
                color:
                  "white",
                border:
                  "none",
                padding:
                  "8px 14px",
                borderRadius:
                  "10px",
                cursor:
                  "pointer",
                boxShadow:
                  "0 4px 15px rgba(239,68,68,0.25)",
              }}
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

const linkStyle = {
  color: "white",
  textDecoration:
    "none",
  fontSize: "16px",
  padding:
    "8px 12px",
  borderRadius:
    "10px",
  transition:
    "0.3s ease",
};

export default Navbar;