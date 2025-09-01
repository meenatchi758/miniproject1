import React from "react";

function BioCard({ name, age, bio }) {
  return (
    <div className="max-w-sm w-full bg-white/90 backdrop-blur-md shadow-2xl rounded-2xl p-6 text-center transform transition-all hover:scale-105 hover:shadow-pink-500/50">
      <img 
        className="w-24 h-24 mx-auto rounded-full border-4 border-indigo-500 shadow-lg" 
        src="https://ui-avatars.com/api/?name=Meena+Sriram&background=random" 
        alt="Profile"
      />
      <h2 className="mt-4 text-2xl font-bold text-gray-800">{name}</h2>
      <p className="text-sm text-gray-500">Age: {age}</p>
      <p className="mt-3 text-gray-600 leading-relaxed">{bio}</p>
      <button className="mt-5 px-4 py-2 rounded-lg bg-gradient-to-r from-indigo-500 to-pink-500 text-white font-medium shadow-md hover:opacity-90 transition">
        Contact Me
      </button>
    </div>
  );
}

export default BioCard;
