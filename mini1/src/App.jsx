import React from "react";
import BioCard from "./components/BioCard";  // <-- Correct file name

function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-6">
      <BioCard 
        name="Meena Sriram" 
        age={24} 
        bio="I’m a React developer passionate about building beautiful user interfaces and learning new technologies. I love problem-solving and exploring creative ideas."
      />
    </div>
  );
}

export default App;