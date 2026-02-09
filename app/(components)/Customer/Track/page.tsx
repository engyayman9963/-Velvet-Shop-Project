"use client";
import { useState } from "react";
import Link from "next/link";

export default function TrackOrder() {
  const [orderNumber, setOrderNumber] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (orderNumber && email) {
      setStatus("Processing"); 
    } else {
      setStatus(null);
    }
  };

return (
  <div className="min-h-screen bg-linear-to-br from-rose-50 via-white to-teal-50 px-4 py-12">
    <div className="max-w-3xl mx-auto bg-white p-8 sm:p-10 rounded-3xl shadow-lg space-y-10">
      
      <div className="flex items-center gap-3">
        <span className="bg-linear-to-r from-rose-500 to-teal-500 text-white font-bold w-10 h-10 flex items-center justify-center rounded-xl shadow">
          📦
        </span>
        <span className="text-2xl font-semibold text-rose-600">
          Order Tracking
        </span>
      </div>

      <div className="space-y-2">
        <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
          Check the latest updates on your order by entering your details below.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div className="flex flex-col">
          <label className="text-gray-700 text-sm font-semibold mb-1">
            Order ID
          </label>
          <input
            type="text"
            placeholder="e.g. ORD-123456"
            value={orderNumber}
            onChange={(e) => setOrderNumber(e.target.value)}
            className="border border-gray-300 rounded-xl px-4 py-3 
              focus:outline-none focus:ring-2 focus:ring-rose-400 transition"
            required
          />
        </div>

        <div className="flex flex-col">
          <label className="text-gray-700 text-sm font-semibold mb-1">
            Email used for the order
          </label>
          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border border-gray-300 rounded-xl px-4 py-3 
              focus:outline-none focus:ring-2 focus:ring-teal-400 transition"
            required
          />
        </div>

        <button
          type="submit"
          className="bg-linear-to-r from-rose-500 to-teal-500 
            text-white py-3 rounded-xl hover:opacity-90 transition font-semibold shadow-md"
        >
          Check Status
        </button>
      </form>

      <div className="bg-gray-50 rounded-2xl p-6 space-y-2">
        <h2 className="text-xl font-semibold text-gray-800">
          Current Status
        </h2>

        {status ? (
          <p className="text-gray-700 text-sm sm:text-base">
            Your order is <strong className="text-teal-600">{status}</strong>.
          </p>
        ) : (
          <p className="text-gray-500 text-sm sm:text-base">
            No status available yet. Please enter your order details above.
          </p>
        )}
      </div>

      <div className="text-center space-y-2">
        <h2 className="text-lg font-semibold text-gray-800">
          Need assistance?
        </h2>
        <p className="text-gray-600 text-sm sm:text-base">
          Our support team is happy to help.{" "}
          <Link
            href="/Customer/Contact"
            className="text-rose-600 font-semibold hover:underline"
          >
            Get in touch with us
          </Link>
        </p>
      </div>

    </div>
  </div>
);


}
