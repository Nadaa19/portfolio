import React from "react";

export default function About() {
  return (
    <section className="min-h-screen bg-slate-900 text-white px-6 py-20">
      <div className="max-w-6xl mx-auto">

        {/* Title */}
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
          About <span className="text-blue-500">Me</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* Left Side - Text */}
          <div>
            <h3 className="text-2xl font-semibold mb-4 text-blue-400">
              Who I Am
            </h3>

            <p className="text-slate-300 leading-relaxed mb-6">
              I'm Nada Hassan, a 22-year-old Frontend Developer passionate
              about building modern, responsive web applications using React.
              I enjoy transforming ideas into interactive digital experiences
              with clean code and beautiful UI.
            </p>

            <p className="text-slate-300 leading-relaxed">
              I graduated in 2025 from the Faculty of Computers and Information,
              Zagazig University, with an <span className="text-blue-400 font-semibold">
              Excellent with Honors
              </span> degree.
              I am always eager to learn new technologies and continuously
              improve my development and problem-solving skills.
            </p>
          </div>

          {/* Right Side - Info Cards */}
          <div className="grid grid-cols-2 gap-6">

            <div className="bg-slate-800 p-6 rounded-2xl shadow-lg hover:scale-105 transition duration-300">
              <h4 className="text-blue-400 font-semibold mb-2">Age</h4>
              <p className="text-slate-300 text-sm">22 Years Old</p>
            </div>

            <div className="bg-slate-800 p-6 rounded-2xl shadow-lg hover:scale-105 transition duration-300">
              <h4 className="text-blue-400 font-semibold mb-2">Education</h4>
              <p className="text-slate-300 text-sm">
               Faculty of Computers and Information, IT Department - Zagazig University (2025)
              </p>
            </div>

            <div className="bg-slate-800 p-6 rounded-2xl shadow-lg hover:scale-105 transition duration-300">
              <h4 className="text-blue-400 font-semibold mb-2">Degree</h4>
              <p className="text-slate-300 text-sm">
                Excellent with Honors
              </p>
            </div>

            <div className="bg-slate-800 p-6 rounded-2xl shadow-lg hover:scale-105 transition duration-300">
              <h4 className="text-blue-400 font-semibold mb-2">Location</h4>
              <p className="text-slate-300 text-sm">
                Egypt
              </p>
            </div>

          </div>
        </div>

        {/* Technical Skills */}
        <div className="mt-20">
          <h3 className="text-3xl font-bold text-center mb-10">
            Technical <span className="text-blue-500">Skills</span>
          </h3>

          <div className="flex flex-wrap justify-center gap-4">
            {[
              "HTML",
              "CSS",
              "JavaScript",
              "React",
              "Tailwind",
              "Material UI",
              "Git",
              "Responsive Design"
            ].map((skill) => (
              <span
                key={skill}
                className="bg-slate-800 px-5 py-2 rounded-full text-sm hover:bg-blue-600 transition duration-300 cursor-default"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Soft Skills */}
        <div className="mt-20">
          <h3 className="text-3xl font-bold text-center mb-10">
            Soft <span className="text-blue-500">Skills</span>
          </h3>

          <div className="flex flex-wrap justify-center gap-4">
            {[
              "Problem Solving",
              "Team Work",
              "Communication",
              "Time Management",
              "Quick Learner",
              "Attention to Detail"
            ].map((skill) => (
              <span
                key={skill}
                className="bg-slate-800 px-5 py-2 rounded-full text-sm hover:bg-blue-500 transition duration-300 cursor-default"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}