"use client";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Form submitted! We will get back to you soon.");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

return (
  <div className="min-h-screen bg-linear-to-br from-rose-50 via-white to-orange-50 px-4 py-12">
    <div className="max-w-3xl mx-auto bg-white p-8 sm:p-10 rounded-3xl shadow-lg space-y-10">
      
      <div className="flex items-center gap-3">
        <span className="bg-linear-to-r from-rose-500 to-orange-500 text-white font-bold w-10 h-10 flex items-center justify-center rounded-xl shadow">
          S
        </span>
        <span className="text-2xl font-semibold text-rose-600">
          Contact
        </span>
      </div>

      <section className="space-y-4">
        <h1 className="text-4xl font-extrabold bg-linear-to-r from-rose-500 to-orange-500 bg-clip-text text-transparent">
          Let’s Talk
        </h1>
        <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
          We’d love to hear from you. Whether you have a question, feedback, or
          just want to say hello, feel free to reach out anytime.
        </p>

        <ul className="space-y-2 text-gray-700 text-sm sm:text-base">
          <li>
            <strong className="text-rose-500">Location:</strong> 123 Shop Street,
            October City, Egypt
          </li>
          <li>
            <strong className="text-rose-500">Phone:</strong> (+20) 01093333333
          </li>
          <li>
            <strong className="text-rose-500">Email:</strong>{" "}
            <a
              href="mailto:support@shopmart.com"
              className="text-orange-500 font-semibold hover:underline"
            >
              support@shopmart.com
            </a>
          </li>
        </ul>
      </section>

      <section className="space-y-5">
        <h2 className="text-2xl font-semibold text-gray-800">
          Send a Message
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Full Name"
            className="border border-gray-200 rounded-xl px-4 py-3 
              focus:outline-none focus:ring-2 focus:ring-rose-400 transition"
            required
          />

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email Address"
            className="border border-gray-200 rounded-xl px-4 py-3 
              focus:outline-none focus:ring-2 focus:ring-rose-400 transition"
            required
          />

          <input
            type="text"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            placeholder="Subject"
            className="border border-gray-200 rounded-xl px-4 py-3 
              focus:outline-none focus:ring-2 focus:ring-rose-400 transition"
            required
          />

          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Write your message here..."
            rows={5}
            className="border border-gray-200 rounded-xl px-4 py-3 
              focus:outline-none focus:ring-2 focus:ring-rose-400 transition resize-none"
            required
          />

          <button
            type="submit"
            className="bg-linear-to-r from-rose-500 to-orange-500 
              text-white py-3 rounded-xl hover:opacity-90 transition font-semibold shadow"
          >
            Send Message
          </button>
        </form>
      </section>

    </div>
  </div>
);

}