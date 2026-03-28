import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import Tilt from "react-parallax-tilt";
import ecommerceImg from "../assets/ecommerce.png";
import flower from "../assets/flower.png";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      title: "Clothing Store",
      description:     "A modern clothing e-commerce website built with React.",

      details:
  "A fully responsive clothing store developed using React. The project includes categorized product sections, dynamic filtering functionality, and reusable components. State management was handled efficiently to ensure smooth user interactions and a clean shopping experience Built using React with reusable components and efficient state management. The application includes product categorization, dynamic filtering, and shopping cart functionality to simulate a real e-commerce experience.",
      image:
        ecommerceImg,
      github: "https://github.com/Nadaa19/clothing-store.git",
      live: "https://clothing-store-nine-sandy.vercel.app",
    },
    {
      title: "Flower Store",
      description:     "An interactive flower store website developed with HTML, CSS, and Vanilla JavaScript.",
      details:
  "A responsive flower store website developed using HTML, CSS, and Vanilla JavaScript. The project focuses on DOM manipulation and dynamic product filtering using event listeners. Designed to deliver a clean and visually appealing browsing experience across different devices."
,      image:
          flower,
      github: "https://github.com/Nadaa19/pro",
      live: "https://pro-henna-sigma.vercel.app",
    },
  ];

  return (
    <section className="relative min-h-screen bg-slate-950 text-white px-6 py-24 overflow-hidden">

      {/* Animated Background Glow */}
      <div className="absolute w-96 h-96 bg-blue-600/30 rounded-full blur-3xl -top-20 -left-20 animate-pulse"></div>
      <div className="absolute w-96 h-96 bg-purple-600/20 rounded-full blur-3xl bottom-0 right-0 animate-pulse"></div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl font-bold">
            Premium <span className="text-blue-500">Projects</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            A showcase of my best work as a passionate Frontend Developer.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {projects.map((project, index) => (
            <Tilt
              key={index}
              glareEnable={true}
              glareMaxOpacity={0.2}
              scale={1.05}
              transitionSpeed={2500}
            >
              <motion.div
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden shadow-xl hover:shadow-blue-500/20 transition duration-500 cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-60 "
                />

                <div className="p-6">
                  <h3 className="text-2xl font-semibold mb-3">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-sm">
                    {project.description}
                  </p>
                </div>
              </motion.div>
            </Tilt>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedProject && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 px-4">
          <div className="bg-slate-900 rounded-2xl max-w-lg w-full p-8 relative">
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white"
            >
              ✕
            </button>

            <h3 className="text-3xl font-bold mb-4">
              {selectedProject.title}
            </h3>

            <p className="text-gray-400 mb-6">
              {selectedProject.details}
            </p>

            <div className="flex gap-4">
              <a
                href={selectedProject.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded-lg"
              >
                <FaGithub />
                Code
              </a>

              <a
                href={selectedProject.live}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-lg"
              >
                <FaExternalLinkAlt />
                Live
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
    
  );
}