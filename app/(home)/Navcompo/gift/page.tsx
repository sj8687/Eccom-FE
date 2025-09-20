"use client";

import { useState } from "react";

export default function GiftCardPage() {
  const [formData, setFormData] = useState({
    senderName: "",
    recipientName: "",
    recipientEmail: "",
    amount: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAmountSelect = (amount: string) => {
    setFormData({ ...formData, amount });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.amount) {
      alert("Please select a gift card amount.");
      return;
    }

    console.log("Gift Card Data Submitted:", formData);
    alert("Gift Card Purchased Successfully!");
    setFormData({
      senderName: "",
      recipientName: "",
      recipientEmail: "",
      amount: "",
      message: "",
    });
  };

  return (
    <div className="max-w-5xl mx-auto p-6 mt-10">
      <h1 className="text-4xl font-bold text-center mb-6">Gift Cards</h1>
      <p className="text-center text-gray-600 max-w-2xl mx-auto mb-10">
        Looking for the perfect gift for a tote bag lover?  
        Our digital gift cards are the ideal way to let your loved ones choose
        their favorite designs and styles.  
        Send a thoughtful surprise instantly!
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-gray-50 shadow-md rounded-2xl p-6 space-y-6">
          <h2 className="text-2xl font-semibold">How It Works</h2>
          <ul className="space-y-4 text-gray-700">
            <li>🎁 Choose a gift card amount.</li>
            <li>📧 Enter the recipient's details.</li>
            <li>💳 Complete your purchase securely.</li>
            <li>🖥️ The recipient will receive a unique code via email to redeem on our store.</li>
          </ul>

          {/* Pre-set Amounts */}
          <div>
            <h3 className="font-medium mb-2">Select a Gift Card Amount:</h3>
            <div className="flex flex-wrap gap-3">
              {["500", "1000", "2000"].map((amount) => (
                <button
                  key={amount}
                  type="button"
                  onClick={() => handleAmountSelect(amount)}
                  className={`px-4 py-2 rounded-lg border ${
                    formData.amount === amount
                      ? "bg-black text-white border-black"
                      : "bg-white text-black border-gray-300 hover:border-black"
                  }`}
                >
                  ₹{amount}
                </button>
              ))}
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-md rounded-2xl p-6 space-y-4"
        >
          <div>
            <label className="block text-sm font-medium mb-1">Your Name</label>
            <input
              type="text"
              name="senderName"
              value={formData.senderName}
              onChange={handleChange}
              required
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-black outline-none"
              placeholder="Enter your name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Recipient's Name</label>
            <input
              type="text"
              name="recipientName"
              value={formData.recipientName}
              onChange={handleChange}
              required
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-black outline-none"
              placeholder="Enter recipient's name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Recipient's Email</label>
            <input
              type="email"
              name="recipientEmail"
              value={formData.recipientEmail}
              onChange={handleChange}
              required
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-black outline-none"
              placeholder="Enter recipient's email"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Personal Message (Optional)</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={3}
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-black outline-none resize-none"
              placeholder="Write a special message..."
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition"
          >
            Purchase Gift Card
          </button>
        </form>
      </div>
    </div>
  );
}
