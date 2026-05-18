import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Jobs from "./pages/Jobs";
import JobDetails from "./pages/JobDetails";
import ApplyJob from "./pages/ApplyJob";
import Dashboard from "./pages/Dashboard";
import AdminPanel from "./pages/AdminPanel";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import SavedJobs from "./pages/SavedJobs";
import Notifications from "./components/Notifications";
import ProtectedRoute from "./components/ProtectedRoute";
import Profile from "./pages/Profile";
import { useState, useEffect } from "react";
import Loader from "./components/Loader";

function App() {
  const [loading,
  setLoading] =
  useState(true);

useEffect(() => {
  setTimeout(() => {
    setLoading(
      false
    );
  }, 2000);
}, []);

if (loading) {
  return <Loader />;
}
  return (
    
    <BrowserRouter>
      <div
        style={{
          background: "#020617",
          minHeight: "100vh",
          color: "white",
        }}
      >
        <Navbar />
        <ToastContainer
  position="top-right"
  autoClose={2500}
  theme="dark"
/>
<Notifications />
        <Routes>
          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/jobs"
            element={<Jobs />}
          />

          <Route
            path="/job/:id"
            element={
              <JobDetails />
            }
          />

          <Route
            path="/apply/:id"
            element={
              <ApplyJob />
            }
          />

         <Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  }
/>

         <Route
  path="/admin"
  element={
    <ProtectedRoute>
      <AdminPanel />
    </ProtectedRoute>
  }
/>

          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/signup"
            element={
              <Signup />
            }
          />

          <Route
  path="/saved-jobs"
  element={
    <ProtectedRoute>
      <SavedJobs />
    </ProtectedRoute>
  }
/>

  
<Route
  path="/profile"
  element={
    <ProtectedRoute>
      <Profile />
    </ProtectedRoute>
  }
/>
        </Routes>
      </div>
              <Footer />

    </BrowserRouter>
  );
}

export default App;