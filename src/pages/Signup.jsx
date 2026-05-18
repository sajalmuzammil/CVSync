import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
function Signup() {
  const navigate =
    useNavigate();

  const [name,
    setName] =
    useState("");

  const [email,
    setEmail] =
    useState("");

  const [password,
    setPassword] =
    useState("");

  const handleSignup =
    () => {
      if (
        !name ||
        !email ||
        !password
      ) {
        toast(
          "Please fill all fields"
        );
        return;
      }

      const user = {
        name,
        email,
        password,
      };

      localStorage.setItem(
        "user",
        JSON.stringify(
          user
        )
      );

      toast(
        "Account Created Successfully"
      );

      navigate(
        "/login"
      );
    };

  return (
    <div
      style={{
        minHeight:
          "100vh",
        background:
          "linear-gradient(to bottom right, #020617, #0f172a, #1e293b)",
        display:
          "flex",
        justifyContent:
          "center",
        alignItems:
          "center",
        padding:
          "20px",
      }}
    >
      <div
        style={{
          width:
            "420px",
          background:
            "rgba(30,41,59,0.88)",
          padding:
            "40px",
          borderRadius:
            "30px",
          backdropFilter:
            "blur(15px)",
          border:
            "1px solid rgba(255,255,255,0.08)",
          boxShadow:
            "0 20px 50px rgba(59,130,246,0.15)",
          transition:
            "0.3s ease",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform =
            "translateY(-6px)";
          e.currentTarget.style.boxShadow =
            "0 30px 60px rgba(59,130,246,0.25)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform =
            "translateY(0px)";
          e.currentTarget.style.boxShadow =
            "0 20px 50px rgba(59,130,246,0.15)";
        }}
      >
        <h1
          style={{
            textAlign:
              "center",
            color:
              "white",
            marginBottom:
              "10px",
            fontSize:
              "38px",
          }}
        >
          Create Account 
        </h1>

        <p
          style={{
            textAlign:
              "center",
            color:
              "#94a3b8",
            marginBottom:
              "30px",
          }}
        >
          Join CVSync and find your dream job
        </p>

        <input
          type="text"
          placeholder="Full Name"
          autoComplete="off"
          value={name}
          onChange={(e) =>
            setName(
              e.target.value
            )
          }
          style={inputStyle}
        />

        <input
          type="email"
          placeholder="Email Address"
          autoComplete="off"
          value={email}
          onChange={(e) =>
            setEmail(
              e.target.value
            )
          }
          style={inputStyle}
        />

        <input
          type="password"
          placeholder="Password"
          autoComplete="new-password"
          value={password}
          onChange={(e) =>
            setPassword(
              e.target.value
            )
          }
          style={inputStyle}
        />

        <button
          onClick={
            handleSignup
          }
          style={
            buttonStyle
          }
        >
          Sign Up
        </button>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "15px",
  marginBottom: "16px",
  borderRadius:
    "16px",
  border:
    "1px solid rgba(255,255,255,0.1)",
  outline:
    "none",
  boxSizing:
    "border-box",
  background:
    "rgba(15,23,42,0.8)",
  color:
    "white",
  fontSize:
    "15px",
};

const buttonStyle = {
  width: "100%",
  background:
    "linear-gradient(135deg, #2563eb, #3b82f6)",
  color:
    "white",
  border:
    "none",
  padding:
    "15px",
  borderRadius:
    "16px",
  cursor:
    "pointer",
  fontSize:
    "16px",
  fontWeight:
    "bold",
  marginTop:
    "10px",
  transition:
    "0.3s",
};

export default Signup;