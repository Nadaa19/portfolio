import React from "react";
import img1 from "../assets/DSC_4363.jpg";

export default function Mainsec() {
  return (
    <section className="min-h-screen bg-slate-900 flex items-center justify-center px-6">
      <div className="grid md:grid-cols-2 gap-2 items-center max-w-6xl w-full">

        {/* Image */}
        <div className="flex justify-center">
          <div className="w-72 h-72 rounded-full overflow-hidden border-4 border-blue-700 shadow-xl">
            <img
              src={img1}
              alt="Nada Hassan"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Text */}
        <div className="text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Nada Hassan
          </h1>

          <p className="text-blue-400 text-lg mb-2">
            Frontend Developer
          </p>

          <p className="text-slate-300 leading-relaxed">
            Passionate frontend developer specialized in React. 
            I build responsive, modern, and user-friendly web applications 
            with clean code and smooth UI experiences.
          </p>

          <button className="mt-6 px-6 py-3 bg-blue-700 text-white rounded-xl hover:bg-blue-500 transition duration-300">
            Download CV
          </button>
        </div>

      </div>
    </section>
  );
}