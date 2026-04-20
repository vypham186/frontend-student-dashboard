import React, { useMemo, useState } from "react";
import type { Student } from "../App";
import StudentCard from "./StudentCard";

interface Props {
  students: Student[];
}

const StudentList: React.FC<Props> = ({ students }) => {
  const [filterStatus, setFilterStatus] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const totalStudents = students.length;
  const activeCount = students.filter((student) => student.isActive).length;
  const inactiveCount = students.filter((student) => !student.isActive).length;

  const filteredStudents = useMemo(() => {
    let result = students;

    if (filterStatus === "active") {
      result = result.filter((student) => student.isActive);
    } else if (filterStatus === "inactive") {
      result = result.filter((student) => !student.isActive);
    }

    if (searchTerm.trim() !== "") {
      result = result.filter((student) =>
        student.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return result;
  }, [students, filterStatus, searchTerm]);

  return (
    <div>
      <div className="dashboard-summary">
        <div className="summary-box">
          <h3>👥 Total</h3>
          <p>{totalStudents}</p>
        </div>
        <div className="summary-box">
          <h3>🟢 Active</h3>
          <p>{activeCount}</p>
        </div>
        <div className="summary-box">
          <h3>🔴 Inactive</h3>
          <p>{inactiveCount}</p>
        </div>
      </div>

      <div className="filter-panel">
        <input
          type="text"
          placeholder="Search by student name"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          <option value="all">All Students</option>
          <option value="active">Active Students</option>
          <option value="inactive">Inactive Students</option>
        </select>
      </div>

      <h2>Student List</h2>

      {filteredStudents.length > 0 ? (
        <div className="student-grid">
          {filteredStudents.map((student) => (
            <StudentCard key={student.id} student={student} />
          ))}
        </div>
      ) : (
        <p className="no-results">No students found.</p>
      )}
    </div>
  );
};

export default StudentList;
