import React from "react";
import Header from "./components/Header";
import FilterPanel from "./components/FilterPanel";
import StudentList from "./components/StudentList";
import "./App.css";

export interface Student {
  id: number;
  name: string;
  grade: number;
  isActive: boolean;
  major: string;
  year: string;
}

const studentsData: Student[] = [
  { id: 1, name: "Anna", grade: 90, isActive: true, major: "Computer Science", year: "Freshman" },
  { id: 2, name: "John", grade: 70, isActive: false, major: "Business", year: "Sophomore" },
  { id: 3, name: "Maria", grade: 85, isActive: true, major: "Biology", year: "Junior" },
  { id: 4, name: "Sam", grade: 60, isActive: true, major: "Mathematics", year: "Senior" },
  { id: 5, name: "Liam", grade: 78, isActive: false, major: "Engineering", year: "Freshman" },
  { id: 6, name: "Sophia", grade: 95, isActive: true, major: "Psychology", year: "Senior" },
  { id: 7, name: "Noah", grade: 72, isActive: false, major: "Finance", year: "Junior" },
  { id: 8, name: "Olivia", grade: 88, isActive: true, major: "Nursing", year: "Sophomore" },
  { id: 9, name: "Ethan", grade: 67, isActive: true, major: "Chemistry", year: "Freshman" },
  { id: 10, name: "Ava", grade: 82, isActive: false, major: "English", year: "Junior" },
];

function App() {
  return (
    <div className="app-container">
      <Header title="Student Dashboard" />
      <FilterPanel />
      <StudentList students={studentsData} />
    </div>
  );
}

export default App;