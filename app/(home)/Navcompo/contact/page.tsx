"use client";

import { useState } from "react";
import { toast } from "react-toastify";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form Data Submitted:", formData);

    toast.success("Thank you for reaching out! We will get back to you soon.");
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <div className="max-w-5xl mx-auto p-6 mt-10">
      <h1 className="text-4xl font-bold text-center mb-6">Contact Us</h1>
      <p className="text-center text-gray-600 max-w-2xl mx-auto mb-10">
        Have a question about our tote bags, your order, or just want to say hello?  
        Fill out the form below or use our contact details to reach us.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <form onSubmit={handleSubmit} className="bg-white shadow-md rounded-2xl p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Full Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-black outline-none"
              placeholder="Enter your name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-black outline-none"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Phone Number</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              maxLength={10}
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-black outline-none"
              placeholder="Optional"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Message</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows={4}
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-black outline-none resize-none"
              placeholder="Type your message here..."
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition"
          >
            Send Message
          </button>
        </form>

        <div className="space-y-6">
          <div className="w-full h-64 rounded-2xl overflow-hidden shadow-md">
            <iframe
              className="w-full h-full"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.5537427342784!2d73.8553470751879!3d18.507369982574013!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c06c96cb8cb7%3A0xb4e401abda4d0b5b!2sPune%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1691323334714!5m2!1sen!2sin"
              loading="lazy"
              allowFullScreen
            ></iframe>
          </div>

          <div className="bg-gray-50 p-6 rounded-2xl shadow-md">
            <h3 className="text-xl font-semibold mb-4">Our Details</h3>
            <p className="mb-2">
              <strong>Address:</strong> shree, Mangalwar Peth, Opp. Bus Stand, Baramati, Pune - 413102, Maharashtra
            </p>
            <p className="mb-2">
              <strong>Email:</strong> support@totebags.com
            </p>
            <p>
              <strong>Phone:</strong> +91 98765 43210
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
