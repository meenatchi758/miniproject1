import React from "react";
import TemperatureDisplay from "./components/TemperatureDisplay";

function App() {
  return (
    <div>
      <h1 style={{ textAlign: "center" }}>Temperature Display</h1>
      <TemperatureDisplay temperature={35} />
      <TemperatureDisplay temperature={10} />
      <TemperatureDisplay temperature={25} />
    </div>
  );
}

export default App;
