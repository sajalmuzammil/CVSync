import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
function Profile() {
  const navigate =
    useNavigate();

  const user =
    JSON.parse(
      localStorage.getItem(
        "user"
      )
    );

  const appliedJobs =
    JSON.parse(
      localStorage.getItem(
        "appliedJobs"
      )
    ) || [];

  const savedJobs =
    JSON.parse(
      localStorage.getItem(
        "savedJobs"
      )
    ) || [];

  const [profileImage,
    setProfileImage] =
    useState(
      localStorage.getItem(
        "profileImage"
      ) || null
    );

  const [tempImage,
    setTempImage] =
    useState(null);

  const handleImageChange =
    (e) => {
      const file =
        e.target.files[0];

      if (!file) return;

      const reader =
        new FileReader();

      reader.onload =
        () => {
          setTempImage(
            reader.result
          );
        };

      reader.readAsDataURL(
        file
      );
    };

  const saveImage =
    () => {
      setProfileImage(
        tempImage
      );

      localStorage.setItem(
        "profileImage",
        tempImage
      );

      setTempImage(
        null
      );

      toast(
        "Profile picture saved!"
      );
    };

  const handleDeleteAccount =
    () => {
      const confirmDelete =
        window.confirm(
          "Are you sure you want to delete your account?"
        );

      if (
        confirmDelete
      ) {
        localStorage.removeItem(
          "user"
        );

        localStorage.removeItem(
          "isLoggedIn"
        );

        localStorage.removeItem(
          "profileImage"
        );

        toast(
          "Account Deleted Successfully"
        );

        navigate(
          "/signup"
        );
      }
    };

  return (
    <div
      style={{
        minHeight:
          "100vh",
        background:
          "linear-gradient(to bottom right, #020617, #0f172a, #1e293b)",
        color:
          "white",
        padding:
          "50px 30px",
        display:
          "flex",
        justifyContent:
          "center",
        alignItems:
          "center",
      }}
    >
      <div
        style={{
          width:
            "550px",
          background:
            "rgba(30,41,59,0.88)",
          borderRadius:
            "30px",
          padding:
            "40px",
          textAlign:
            "center",
          backdropFilter:
            "blur(15px)",
          border:
            "1px solid rgba(255,255,255,0.08)",
          boxShadow:
            "0 20px 50px rgba(59,130,246,0.15)",
          transition:
            "0.3s ease",
        }}
      >
        {/* Profile Picture */}
        <div>
          {tempImage ||
          profileImage ? (
            <img
              src={
                tempImage ||
                profileImage
              }
              alt="Profile"
              style={{
                width:
                  "140px",
                height:
                  "140px",
                borderRadius:
                  "50%",
                objectFit:
                  "cover",
                border:
                  "4px solid #3b82f6",
                boxShadow:
                  "0 0 30px rgba(59,130,246,0.5)",
              }}
            />
          ) : (
            <div
              style={{
                colo:"white",
                width:
                  "140px",
                height:
                  "140px",
                borderRadius:
                  "50%",
                background:
                  "linear-gradient(135deg, #2563eb, #60a5fa)",
                margin:
                  "auto",
                display:
                  "flex",
                alignItems:
                  "center",
                justifyContent:
                  "center",
                fontSize:
                  "50px",
                fontWeight:
                  "bold",
              }}
            >
              {user?.name?.charAt(
                0
              )}
            </div>
          )}

          <br />

          <label
            style={{
              cursor:
                "pointer",
              color:
                "#60a5fa",
              fontWeight:
                "bold",
              fontSize:
                "15px",
            }}
          >
            Upload Profile Picture

            <input
              type="file"
              accept="image/*"
              onChange={
                handleImageChange
              }
              style={{
                display:
                  "none",
              }}
            />
          </label>

          {/* Save Photo Button */}
          {tempImage && (
            <button
              onClick={
                saveImage
              }
              style={{
                marginTop:
                  "15px",
                background:
                  "linear-gradient(135deg, #2563eb, #3b82f6)",
                border:
                  "none",
                color:
                  "white",
                padding:
                  "12px 25px",
                borderRadius:
                  "12px",
                cursor:
                  "pointer",
                fontWeight:
                  "bold",
                display:
                  "block",
                marginLeft:
                  "auto",
                marginRight:
                  "auto",
              }}
            >
              Save Photo
            </button>
          )}
        </div>

        <h1
          style={{
            color:"white",
            marginTop:
              "20px",
            fontSize:
              "36px",
          }}
        >
          {user?.name}
        </h1>

        <p
          style={{
            color:
              "#94a3b8",
            marginBottom:
              "30px",
          }}
        >
          {user?.email}
        </p>

        {/* Stats */}
        <div
          style={{
            display:
              "flex",
            gap:
              "20px",
            justifyContent:
              "center",
            flexWrap:
              "wrap",
          }}
        >
          <div
            style={
              statCard
            }
          >
            <h3>
              Applications
            </h3>

            <h1>
              {
                appliedJobs.length
              }
            </h1>
          </div>

          <div
            style={
              statCard
            }
          >
            <h3>
              Saved Jobs
            </h3>

            <h1>
              {
                savedJobs.length
              }
            </h1>
          </div>
        </div>

        {/* Delete Account */}
        <button
          onClick={
            handleDeleteAccount
          }
          style={{
            marginTop:
              "35px",
            background:
              "linear-gradient(135deg, #dc2626, #ef4444)",
            border:
              "none",
            color:
              "white",
            padding:
              "14px 30px",
            borderRadius:
              "14px",
            cursor:
              "pointer",
            fontWeight:
              "bold",
            fontSize:
              "16px",
            boxShadow:
              "0 10px 30px rgba(239,68,68,0.3)",
          }}
        >
          Delete Account
        </button>
      </div>
    </div>
  );
}

const statCard = {
  background:
    "rgba(15,23,42,0.8)",
  padding:
    "25px",
  borderRadius:
    "22px",
  width:
    "180px",
  border:
    "1px solid rgba(255,255,255,0.08)",
  boxShadow:
    "0 10px 30px rgba(59,130,246,0.12)",
};

export default Profile;