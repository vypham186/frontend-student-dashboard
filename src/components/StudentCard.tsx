import React from "react";
import type { Student } from "../App";

interface Props {
  student: Student;
}

// Pure Component
const StudentCard: React.FC<Props> = React.memo(({ student }) => {
  const getResult = (grade: number) => {
    return grade >= 75 ? "Passed 🎉" : "Failed 💔";
  };

  const getEmoji = () => {
    if (student.grade >= 90) return "🌟";
    if (student.grade >= 75) return "✨";
    return "⚠️";
  };

  return (
    <div className="student-card">
      <div className="card-header">
        <h3>{student.name}</h3>
        <span className="emoji">{getEmoji()}</span>
      </div>

      <p><strong>🎓 Grade:</strong> {student.grade}</p>
      <p><strong>📊 Result:</strong> {getResult(student.grade)}</p>

      <p>
        <strong>⚡ Status:</strong>{" "}
        {student.isActive ? (
          <span className="status active">Active</span>
        ) : (
          <span className="status inactive">Inactive</span>
        )}
      </p>

      <p><strong>📚 Major:</strong> {student.major}</p>
      <p><strong>📅 Year:</strong> {student.year}</p>
    </div>
  );
});

export default StudentCard;