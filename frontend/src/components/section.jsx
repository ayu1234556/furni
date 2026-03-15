// src/components/Section.jsx
import React from "react";

const Section = () => {
  return (
    <div className="border-2 border-black mx-2 my-6 p-4 rounded-lg">
      <div className="border-2 border-black p-4 rounded-lg">
        <div className="flex justify-center mb-4">
          <span className="text-2xl text-amber-800 underline font-semibold">
            Categories
          </span>
        </div>

        <div className="border-2 border-black flex flex-wrap justify-center gap-4 p-2 rounded-lg">
          <div className="w-32 h-32 border-2 border-black hover:bg-green-300 transition rounded-lg"></div>
          <div className="w-32 h-32 border-2 border-black hover:bg-green-300 transition rounded-lg"></div>
          <div className="w-32 h-32 border-2 border-black hover:bg-green-300 transition rounded-lg"></div>
          <div className="w-32 h-32 border-2 border-black hover:bg-green-300 transition rounded-lg"></div>
        </div>
      </div>
    </div>
  );
};

export default Section;