import React, { useState } from "react";
import { HiOutlineMail } from "react-icons/hi";
import { BsFillTelephoneFill } from "react-icons/bs";
import { FaLinkedin, FaGithub, FaWhatsapp } from "react-icons/fa";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message Sent! Thanks 😊");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section className="min-h-screen bg-slate-900 text-white px-6 py-20">
      <div className="max-w-3xl mx-auto">

        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
          Contact <span className="text-blue-500">Me</span>
        </h2>

        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-slate-800 p-8 rounded-2xl shadow-lg flex flex-col gap-6"
        >
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your Name"
            required
            className="px-4 py-3 rounded-lg bg-slate-700 border border-slate-600 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Your Email"
            required
            className="px-4 py-3 rounded-lg bg-slate-700 border border-slate-600 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Your Message"
            rows="6"
            required
            className="px-4 py-3 rounded-lg bg-slate-700 border border-slate-600 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          />

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-500 transition duration-300 text-white font-semibold py-3 rounded-xl"
          >
            Send Message
          </button>
        </form>

        {/* Direct Contact Info */}
        <div className="mt-12 flex flex-col md:flex-row justify-center items-center gap-6 md:gap-8 text-center">

          <a
            href="mailto:nadahassan@example.com"
            className="flex items-center gap-2 bg-slate-800 hover:bg-blue-600 transition duration-300 px-6 py-3 rounded-xl"
          >
            <HiOutlineMail size={20} />
            nadahassan@example.com
          </a>
<a
  href="tel:+201234567890"
  className="flex items-center gap-2 bg-slate-800 hover:bg-blue-600 transition duration-300 px-6 py-3 rounded-xl min-w-60 justify-center"
>
  <BsFillTelephoneFill size={18} />
  +20 123 456 7890
</a>

          <a
            href="https://wa.me/201234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-slate-800 hover:bg-green-500 transition duration-300 px-6 py-3 rounded-xl"
          >
            <FaWhatsapp size={18} />
            WhatsApp
          </a>

          <a
            href="https://www.linkedin.com/in/nadahassan"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-slate-800 hover:bg-blue-600 transition duration-300 px-6 py-3 rounded-xl"
          >
            <FaLinkedin size={18} />
            LinkedIn
          </a>

          <a
            href="https://github.com/nadahassan"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-slate-800 hover:bg-gray-600 transition duration-300 px-6 py-3 rounded-xl"
          >
            <FaGithub size={18} />
            GitHub
          </a>

        </div>

      </div>
    </section>
  );
}