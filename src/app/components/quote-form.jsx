"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function QuoteForm({ mystyle }) {
  const router = useRouter();
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);
  const [quantity, setQuantity] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);
    setErrors({});
    setLoading(true);

    const form = e.target;

    const newErrors = {};

    const width = form.width.value.trim();
    const height = form.height.value.trim();
    const email = form.email.value.trim();
    const phone = form.phone.value.trim();

    if (!width) newErrors.width = "Width is required";
    if (!height) newErrors.height = "Height is required";
    if (!quantity) {
      newErrors.quantity = "Quantity is required";
    } else if (parseInt(quantity) < 10) {
      newErrors.quantity = "Minimum quantity is 10";
    }
    if (!email) newErrors.email = "Email is required";
    if (!phone) newErrors.phone = "Phone is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setLoading(false);
      return;
    }

    const formData = new FormData(form);
    formData.set("quantity", quantity);

    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        form.reset();
        setQuantity("");
        setStatus("success");
        router.push("/thankyou");
      } else {
        setStatus("error");
        setErrors({ backend: data?.error || "Something went wrong" });
      }
    } catch (err) {
      setStatus("error");
      setErrors({ backend: "Network error or server is down." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Start: Quote Form */}
      <form
        className={`${mystyle} flex flex-col gap-4 rounded-xl`}
        onSubmit={handleSubmit}
      >
        <div className="flex flex-col md:flex-row gap-4">
          <div className="w-full">
            <input
              name="width"
              type="number"
              placeholder="Width (Inch.)"
              className={`w-full p-2 rounded bg-white border focus:outline-none ${
                errors.width
                  ? "border-red-500 focus:ring-red-500"
                  : "border-[#1f4f97] focus:ring-[#1f4f97]"
              }`}
            />
            {errors.phone && (
              <p className="text-sm text-left text-red-500 mt-1">
                {errors.width}
              </p>
            )}
          </div>
          <div className="w-full">
            <input
              name="height"
              type="number"
              placeholder="Height (Inch.)"
              className={`w-full p-2 rounded bg-white border focus:outline-none ${
                errors.height
                  ? "border-red-500 focus:ring-red-500"
                  : "border-[#1f4f97] focus:ring-[#1f4f97]"
              }`}
            />
            {errors.phone && (
              <p className="text-sm text-left text-red-500 mt-1">
                {errors.height}
              </p>
            )}
          </div>
        </div>
        <div className="flex flex-col md:flex-row gap-4">
          <div className="w-full">
            <select
              id="product"
              name="product"
              className="w-full p-2 rounded bg-white border border-[#1f4f97] focus:outline-none"
            >
              <option value="Custom Embroidered Patches">
                Custom Embroidered
              </option>
              <option value="Custom Chenille Patches">Custom Chenille</option>
              <option value="Custom Leather Patches">Custom Leather </option>
              <option value="Custom PVC Patches">Custom PVC</option>
              <option value="Custom Sublimated Patches">
                Custom Sublimated
              </option>
              <option value="Custom Woven Patches">Custom Woven</option>
              <option value="Custom Applique Patches">Custom Applique</option>
              <option value="Custom Sequin Patches">Custom Sequin</option>
              <option value="Embroidery Digitizing">
                Embroidery Digitizing
              </option>
              <option value="Vector Conversion Service">
                Vector Conversion{" "}
              </option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div className="w-full">
            <select
              id="backing"
              name="backing"
              className="w-full p-2 rounded bg-white border border-[#1f4f97] focus:outline-none"
            >
              <option value="Iron on / Heat Seal">Iron on / Heat Seal</option>
              <option value="Hook and Loop">Hook &amp; Loop</option>
              <option value="Peel and Stick / Self Adhesive">
                Peel &amp; Stick / Self Adhesive
              </option>
              <option value="Sew on">Sew on</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>
        <div className="flex flex-col md:flex-row gap-4">
          <div className="w-full">
            <input
              name="quantity"
              id="quantity"
              type="number"
              placeholder="Quantity"
              onChange={(e) => {
                const val = e.target.value;
                setQuantity(val);

                if (parseInt(val) < 10) {
                  setErrors((prev) => ({
                    ...prev,
                    quantity: "Minimum quantity is 10.",
                  }));
                } else {
                  setErrors((prev) => ({ ...prev, quantity: "" }));
                }
              }}
              className={`w-full p-2 rounded bg-white border focus:outline-none ${
                errors.quantity
                  ? "border-red-500 focus:ring-red-500"
                  : "border-[#1f4f97] focus:ring-[#1f4f97]"
              }`}
            />
            {errors.email && (
              <p className="text-sm text-left text-red-500 mt-1">
                {errors.quantity}
              </p>
            )}
          </div>
          <div className="w-full">
            <input
              name="fullName"
              type="text"
              placeholder="Full Name"
              className="w-full p-2 rounded bg-white border border-[#1f4f97] focus:outline-none"
            />
          </div>
        </div>
        <div className="flex flex-col md:flex-row gap-4">
          <div className="w-full">
            <input
              name="email"
              type="email"
              placeholder="Email"
              className={`w-full p-2 rounded bg-white border focus:outline-none ${
                errors.email
                  ? "border-red-500 focus:ring-red-500"
                  : "border-[#1f4f97] focus:ring-[#1f4f97]"
              }`}
            />
            {errors.email && (
              <p className="text-sm text-left text-red-500 mt-1">
                {errors.email}
              </p>
            )}
          </div>
          <div className="w-full">
            <input
              name="phone"
              type="tel"
              placeholder="Phone"
              className={`w-full p-2 rounded bg-white border focus:outline-none ${
                errors.phone
                  ? "border-red-500 focus:ring-red-500"
                  : "border-[#1f4f97] focus:ring-[#1f4f97]"
              }`}
            />
            {errors.phone && (
              <p className="text-sm text-left text-red-500 mt-1">
                {errors.phone}
              </p>
            )}
          </div>
        </div>
        <div className="flex flex-col md:flex-row gap-4">
          <div className="w-full">
            <input
              name="budget"
              type="text"
              placeholder="Budget in your mind"
              className="w-full p-2 rounded bg-white border border-[#1f4f97] focus:outline-none"
            />
          </div>
          <div className="w-full">
            <input
              name="file"
              type="file"
              accept=".pdf, .png, .jpg, .jpeg"
              placeholder="Upload File"
              className="w-full p-2 rounded bg-white border border-[#1f4f97] focus:outline-none"
            />
          </div>
        </div>
        <div className="w-full">
          <textarea
            name="message"
            placeholder="Message"
            className="w-full p-2  rounded bg-white border border-[#1f4f97] focus:outline-none"
          />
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
        {status === "error" && errors.backend && (
          <p className="text-red-600">{errors.backend}</p>
        )}
      </form>
      {/* End: Quote Form */}
    </>
  );
}
