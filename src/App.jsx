import React, { useState } from "react";
import Staff from "./components/Staff";
import Student from "./components/Student";
import AttendanceRecords from "./components/AttendanceRecords";
import "./App.css";

function App() {
  const [userType, setUserType] = useState("student"); // 'student' or 'staff'
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [currentOTP, setCurrentOTP] = useState("");
  const [otpExpiry, setOtpExpiry] = useState(null);
  const [selectedPeriod, setSelectedPeriod] = useState("");

  return (
    <div className="app-container">
      <h1 className="title">College Attendance System</h1>

      {/* User Type Selection */}
      <div className="card">
        <h2>Select User Type</h2>
        <div className="button-group">
          <button
            onClick={() => setUserType("student")}
            className={userType === "student" ? "active-btn" : ""}
          >
            Student
          </button>
          <button
            onClick={() => setUserType("staff")}
            className={userType === "staff" ? "active-btn" : ""}
          >
            Staff
          </button>
        </div>
      </div>

      {/* Render Modules */}
      {userType === "staff" ? (
        <Staff
          currentOTP={currentOTP}
          setCurrentOTP={setCurrentOTP}
          otpExpiry={otpExpiry}
          setOtpExpiry={setOtpExpiry}
          attendanceRecords={attendanceRecords}
          setAttendanceRecords={setAttendanceRecords}
          selectedPeriod={selectedPeriod}
          setSelectedPeriod={setSelectedPeriod}
        />
      ) : (
        <Student
          currentOTP={currentOTP}
          otpExpiry={otpExpiry}
          attendanceRecords={attendanceRecords}
          setAttendanceRecords={setAttendanceRecords}
          selectedPeriod={selectedPeriod}
        />
      )}

      {/* Shared Attendance Records */}
      <AttendanceRecords records={attendanceRecords} />
    </div>
  );
}

export default App;
