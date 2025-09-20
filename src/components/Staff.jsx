import React from "react";

function Staff({
  currentOTP,
  setCurrentOTP,
  otpExpiry,
  setOtpExpiry,
  attendanceRecords,
  setAttendanceRecords,
  selectedPeriod,
  setSelectedPeriod,
}) {
  const staffInfo = {
    name: "Dr. John Smith",
    subject: "Computer Science",
    classCode: "CS101",
  };

  const generateOTP = () => {
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    setCurrentOTP(otp);
    setOtpExpiry(Date.now() + 5 * 60 * 1000); // 5 mins
  };

  const isOTPExpired = () => !otpExpiry || Date.now() > otpExpiry;

  const getTimeRemaining = () => {
    if (!otpExpiry) return "";
    const remaining = Math.max(0, otpExpiry - Date.now());
    const minutes = Math.floor(remaining / 60000);
    const seconds = Math.floor((remaining % 60000) / 1000);
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  return (
    <div className="card">
      <h2>Staff Dashboard</h2>
      <p><b>Name:</b> {staffInfo.name}</p>
      <p><b>Subject:</b> {staffInfo.subject}</p>
      <p><b>Class:</b> {staffInfo.classCode}</p>

      <div className="form-group">
        <label>Select Period:</label>
        <select
          value={selectedPeriod}
          onChange={(e) => setSelectedPeriod(e.target.value)}
        >
          <option value="">-- Select --</option>
          {[...Array(8)].map((_, i) => (
            <option key={i} value={`Period ${i + 1}`}>
              Period {i + 1}
            </option>
          ))}
        </select>
      </div>

      <button onClick={generateOTP} disabled={!selectedPeriod}>
        Generate OTP
      </button>

      {currentOTP && !isOTPExpired() && (
        <div className="otp-box">
          <p><b>OTP:</b> {currentOTP}</p>
          <p>Expires in: {getTimeRemaining()}</p>
          <p><b>For:</b> {selectedPeriod}</p>
        </div>
      )}
    </div>
  );
}

export default Staff;
