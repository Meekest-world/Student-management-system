import { useState } from "react";
import "./App.css";
import SigninSignup from "./pages/auth/SigninSignup";
import ApplicantOverview from "./pages/applicantOverview/ApplicantOverview";
import StudentDashboard from "./pages/studentDashboard/StudentDashboard";
import AdminDashboard from "./pages/adminDashboard/AdminDashboard";

function App() {
  return (
    <div>
      {/* <SigninSignup /> */}
      {/* <ApplicantOverview /> */}
      {/* <StudentDashboard /> */}
      {/* <ApplicantOverview /> */}
      <AdminDashboard />
    </div>
  );
}

export default App;
