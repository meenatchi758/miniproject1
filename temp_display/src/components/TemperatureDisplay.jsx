import React from "react";

const TemperatureDisplay = ({ temperature }) => {
  let status = "";

  if (temperature > 30) {
    status = "Hot";
  } else if (temperature < 15) {
    status = "Cold";
  } else {
    status = "Normal";
  }

  // Inline styles based on temperature
  const styles = {
    padding: "20px",
    borderRadius: "10px",
    textAlign: "center",
    fontSize: "20px",
    fontWeight: "bold",
    backgroundColor:
      status === "Hot"
        ? "#ff6961" // red
        : status === "Cold"
        ? "#87ceeb" // blue
        : "#90ee90", // green
    color: "#fff",
    width: "200px",
    margin: "20px auto",
  };

  return (
    <div style={styles}>
      <p>Temperature: {temperature}°C</p>
      <p>Status: {status}</p>
    </div>
  );
};

export default TemperatureDisplay;
