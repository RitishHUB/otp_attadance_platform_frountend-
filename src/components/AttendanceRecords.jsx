import React from "react";

function AttendanceRecords({ records }) {
  if (records.length === 0) return null;

  return (
    <div className="card">
      <h2>Attendance Records</h2>
      <table>
        <thead>
          <tr>
            <th>Student</th>
            <th>Roll</th>
            <th>Period</th>
            <th>Timestamp</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {records.map((r) => (
            <tr key={r.id}>
              <td>{r.studentName}</td>
              <td>{r.rollNumber}</td>
              <td>{r.period}</td>
              <td>{r.timestamp}</td>
              <td>{r.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AttendanceRecords;
