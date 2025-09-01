import React from "react";

const StudentList = ({ students }) => {
  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Student List</h2>
      <ul style={styles.list}>
        {students.map((student, index) => (
          <li
            key={index}
            style={{
              ...styles.item,
              ...(student.marks > 50 ? styles.highlight : {}),
            }}
          >
            {student.name} — {student.marks} marks
          </li>
        ))}
      </ul>
    </div>
  );
};

// Inline styles
const styles = {
  container: {
    width: "400px",
    margin: "20px auto",
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "10px",
    boxShadow: "0px 4px 6px rgba(0,0,0,0.1)",
    backgroundColor: "#fafafa",
    fontFamily: "Arial, sans-serif",
  },
  heading: {
    textAlign: "center",
    marginBottom: "15px",
    color: "#333",
  },
  list: {
    listStyleType: "none",
    padding: 0,
  },
  item: {
    fontSize: "18px",
    padding: "8px",
    margin: "6px 0",
    borderRadius: "5px",
    backgroundColor: "lightcyan",
    color:"black",
  },
  highlight: {
    backgroundColor: "#d4edda",
    color: "#155724",
    fontWeight: "bold",
  },
};

export default StudentList;
