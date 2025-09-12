"use client";

import { useState } from "react";

export default function ContactForm({ mystyle }) {
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);
    setErrors({});
    setLoading(true);

    const form = e.target;
    const data = {
      firstName: form.firstName.value.trim(),
      lastName: form.lastName.value.trim(),
      email: form.email.value.trim(),
      phone: form.phone.value.trim(),
      message: form.message.value.trim(),
    };

    // Basic client-side validation
    const newErrors = {};
    if (!data.email) newErrors.email = "Email is required";
    if (!data.phone) newErrors.phone = "phone is required";
    if (!data.message) newErrors.message = "Message is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        body: JSON.stringify(data),
        headers: { "Content-Type": "application/json" },
      });

      if (res.ok) {
        form.reset();
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch (err) {
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Start: Contact Form */}
            <form
              className={`${mystyle} flex flex-col gap-4 rounded-xl`}
              onSubmit={handleSubmit}
            >
              <div className="flex flex-col md:flex-row gap-4">
                <input
                  name="firstName"
                  type="text"
                  placeholder="First Name"
                  className="flex-1 p-2 rounded bg-white border border-[#1f4f97] focus:outline-none"
                />
                <input
                  name="lastName"
                  type="text"
                  placeholder="Last Name"
                  className="flex-1 p-2 rounded bg-white border border-[#1f4f97] focus:outline-none"
                />
              </div>
              <div className="flex flex-col md:flex-row gap-4">
                <div className="w-full">
                  <input
                    name="email"
                    type="email"
                    placeholder="Email"
                    className="w-full p-2 rounded bg-white border border-[#1f4f97] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="text-sm text-left text-red-500 mt-1">{errors.email}</p>
                  )}
                </div>
                <div className="w-full">
                  <input
                    name="phone"
                    type="tel"
                    placeholder="Phone"
                    className="w-full p-2 rounded bg-white border border-[#1f4f97] focus:outline-none"
                  />
                  {errors.phone && (
                    <p className="text-sm text-left text-red-500 mt-1">{errors.phone}</p>
                  )}
                </div>
              </div>
              <div className="w-full">
                <textarea
                  name="message"
                  placeholder="Message"
                  className="w-full p-2  rounded bg-white border border-[#1f4f97] focus:outline-none"
                />
                {errors.message && (
                  <p className="text-sm text-left text-red-500 mt-1">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`px-8 py-2 rounded-md duration-200 ${
                  loading
                    ? "bg-gray-400 text-white cursor-not-allowed"
                    : "bg-[#1f4f97] text-[#fcb200] hover:text-black hover:bg-white border hover:border"
                }`}
              >
                {loading ? "Sending..." : "Get Quote Now"}
              </button>

              {status === "success" && (
                <p className="text-green-600">Message sent successfully!</p>
              )}
              {status === "error" && (
                <p className="text-red-600">
                  Failed to send message. Try again.
                </p>
              )}
            </form>
      {/* End: Contact Form */}
    </>
  );
}
