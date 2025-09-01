import React from "react";
import StudentList from "./components/StudentList";

function App() {
  const students = [
    { name: "Meena", marks: 72 },
    { name: "Arun", marks: 48 },
    { name: "Kavya", marks: 90 },
    { name: "Suresh", marks: 35 },
    { name: "Priya", marks: 60 },
  ];

  return (
    <div>
      <StudentList students={students} />
    </div>
  );
}

export default App;
