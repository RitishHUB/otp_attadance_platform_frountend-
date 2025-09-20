import React, { useState } from "react";

function Student({
  currentOTP,
  otpExpiry,
  attendanceRecords,
  setAttendanceRecords,
  selectedPeriod,
}) {
  const [studentName, setStudentName] = useState("");
  const [rollNumber, setRollNumber] = useState("");
  const [enteredOTP, setEnteredOTP] = useState("");
  const [message, setMessage] = useState("");

  const isOTPExpired = () => !otpExpiry || Date.now() > otpExpiry;

  const submitAttendance = () => {
    if (!enteredOTP || !rollNumber || !studentName) {
      setMessage("Please fill all fields");
      return;
    }

    if (isOTPExpired()) {
      setMessage("OTP expired, ask staff to regenerate.");
      return;
    }

    if (enteredOTP === currentOTP) {
      const record = {
        id: Date.now(),
        studentName,
        rollNumber,
        period: selectedPeriod,
        timestamp: new Date().toLocaleString(),
        status: "Present",
      };
      setAttendanceRecords((prev) => [record, ...prev]);
      setMessage("Attendance marked successfully!");
      setEnteredOTP("");
    } else {
      setMessage("Invalid OTP. Try again.");
    }
  };

  return (
    <div className="card">
      <h2>Student Portal</h2>

      <input
        type="text"
        placeholder="Your Name"
        value={studentName}
        onChange={(e) => setStudentName(e.target.value)}
      />
      <input
        type="text"
        placeholder="Roll Number"
        value={rollNumber}
        onChange={(e) => setRollNumber(e.target.value)}
      />
      <input
        type="text"
        placeholder="Enter OTP"
        value={enteredOTP}
        onChange={(e) => setEnteredOTP(e.target.value)}
        maxLength={6}
      />
      <button onClick={submitAttendance}>Mark Attendance</button>

      {message && <p className="message">{message}</p>}
    </div>
  );
}

export default Student;
