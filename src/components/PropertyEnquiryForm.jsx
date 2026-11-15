

import { useState } from "react";
import { supabase } from "../lib/supabase";

function PropertyEnquiryForm({ property }) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    message: "",
  });

  const [status, setStatus] = useState("idle");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    if (status !== "submitting") {
      setStatus("idle");
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setStatus("submitting");

    const { error } = await supabase
      .from("enquiries")
      .insert([
        {
          property_slug: property.slug,
          full_name: formData.fullName.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          message: formData.message.trim(),
        },
      ]);

    if (error) {
      console.error("Enquiry submission error:", error);
      setStatus("error");
      return;
    }

    setStatus("success");

    setFormData({
      fullName: "",
      email: "",
      phone: "",
      message: "",
    });
  };

  return (
    <section className="bg-white border border-[#173D35]/10 p-6 sm:p-8">
      <h2 className="font-heading text-2xl text-[#173D35]">
        Send an Enquiry
      </h2>

      <p className="text-sm text-[#292B29]/65 leading-7 mt-3">
        Interested in {property.name}? Complete the form below and let us know
        how we can assist you.
      </p>

      <form onSubmit={handleSubmit} className="space-y-5 mt-7">
        <div>
          <label htmlFor="fullName" className="block text-sm font-semibold text-[#292B29] mb-2">
            Full Name
          </label>
          <input
            id="fullName"
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Enter your full name"
            minLength={2}
            maxLength={100}
            required
            className="w-full border border-[#173D35]/20 px-4 py-3 text-sm outline-none focus:border-[#173D35]"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-[#292B29] mb-2">
            Email Address
          </label>
          <input
            id="email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email address"
            maxLength={254}
            required
            className="w-full border border-[#173D35]/20 px-4 py-3 text-sm outline-none focus:border-[#173D35]"
          />
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-semibold text-[#292B29] mb-2">
            Phone Number
          </label>
          <input
            id="phone"
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter your phone number"
            minLength={7}
            maxLength={25}
            required
            className="w-full border border-[#173D35]/20 px-4 py-3 text-sm outline-none focus:border-[#173D35]"
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-semibold text-[#292B29] mb-2">
            Your Message
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="I'm interested in this property. Please provide more information."
            rows={5}
            minLength={10}
            maxLength={3000}
            required
            className="w-full border border-[#173D35]/20 px-4 py-3 text-sm outline-none focus:border-[#173D35] resize-y"
          />
        </div>

        <button
          type="submit"
          disabled={status === "submitting"}
          className="w-full bg-[#173D35] text-white px-5 py-4 text-sm font-semibold hover:bg-[#245448] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {status === "submitting" ? "Submitting..." : "Submit Enquiry"}
        </button>

        {status === "success" && (
          <p role="status" className="text-sm text-[#173D35] font-medium">
            Your enquiry has been submitted successfully!
          </p>
        )}

        {status === "error" && (
          <p role="alert" className="text-sm text-red-700">
            We couldn't submit your enquiry. Please try again.
          </p>
        )}
      </form>
    </section>
  );
}

export default PropertyEnquiryForm;
