

import { useState } from "react";

function Contact() {
  const [enquiryType, setEnquiryType] = useState("");

  const [submissionStatus, setSubmissionStatus] = useState({
  type: "",
  message: "",
  });

  const chooseEnquiry = (type) => {
    setEnquiryType(type);

    document.getElementById("contact-form")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  
const handleSubmit = async (event) => {
  event.preventDefault();

  setSubmissionStatus({ type: "", message: "" });

  const form = event.currentTarget;
  const formData = new FormData(form);

  setSubmissionStatus({
    type: "loading",
    message: "",
  });

  try {
    const response = await fetch(
      "https://formspree.io/f/xkjrozoj",
      {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      }
    );

    const result = await response.json();

    if (response.ok) {
      setSubmissionStatus({
        type: "success",
        message: "Thank you! Your enquiry has been submitted successfully. We'll be in touch soon.",
      });

      form.reset();
      setEnquiryType("");
    } else {
      setSubmissionStatus({
        type: "error",
        message: result.errors
          ? result.errors.map((error) => error.message).join(", ")
          : "Something went wrong. Please try again.",
      });
    }
  } catch (error) {
    setSubmissionStatus({
      type: "error",
      message: "Unable to submit your enquiry. Please check your internet connection and try again.",
    });
  }
};

  const inputClass =
    "w-full rounded-lg border border-[#E5E7E2] bg-white px-4 py-3.5 text-sm text-[#263B34] outline-none transition duration-200 placeholder:text-gray-400 focus:border-[#173D35] focus:ring-2 focus:ring-[#173D35]/10";

  const labelClass =
    "mb-2 block text-sm font-semibold text-[#173D35]";

  const enquiryOptions = [
    {
      title: "Property Enquiries",
      description:
        "Interested in a property? Ask us about availability, details, pricing or arranging a viewing.",
      action: "Enquire about a property",
      icon: "⌂",
    },
    {
      title: "List Your Property",
      description:
        "Own a property? Connect with potential buyers and renters through the EstateSpace marketplace.",
      action: "List your property",
      icon: "+",
    },
    {
      title: "Partnerships",
      description:
        "Interested in working with EstateSpace? Let's explore opportunities to build something together.",
      action: "Explore partnerships",
      icon: "↗",
    },
    {
      title: "General Questions",
      description:
        "Need help understanding our platform or have something else in mind? We're listening.",
      action: "Send a question",
      icon: "?",
    },
  ];

  return (
    <main className="bg-white">

      {/* HERO */}
      <section className="bg-[#F7F4EC] px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">

          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.22em] text-[#A48658]">
              Get in Touch
            </p>

            <h1 className="max-w-xl text-4xl font-semibold leading-[1.15] tracking-tight text-[#173D35] sm:text-5xl lg:text-6xl">
              Let's Find the Right Way Forward.
            </h1>

            <p className="mt-6 max-w-lg text-base leading-8 text-gray-600">
              Whether you're searching for a home, looking to list a
              property, or exploring a business opportunity, EstateSpace
              is here to help you take the next step.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => chooseEnquiry("General Questions")}
                className="rounded-lg bg-[#173D35] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#245548]"
              >
                Send an Enquiry
              </button>

              <a
                href="https://wa.me/2349020824543"
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-[#173D35]/30 px-7 py-3.5 text-sm font-semibold text-[#173D35] transition hover:bg-white"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-2xl">
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85"
                alt="Beautiful modern residential interior"
                className="h-[320px] w-full object-cover sm:h-[420px] lg:h-[490px]"
              />
            </div>

            <div className="absolute -bottom-5 left-5 rounded-xl bg-white px-5 py-4 shadow-lg sm:left-8">
              <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
                Every property journey
              </p>
              <p className="mt-1 text-base font-semibold text-[#173D35]">
                Starts with a conversation.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* CONTACT INFORMATION */}
      <section className="px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-7xl">

          <div className="mb-12 max-w-2xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#A48658]">
              We're Here to Help
            </p>

            <h2 className="text-3xl font-semibold text-[#173D35] sm:text-4xl">
              Reach Out to EstateSpace
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
              Choose the communication channel that works best for you.
              We'd be glad to hear from you.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            <a
              href="mailto:estatespace1@gmail.com"
              className="rounded-xl border border-gray-100 p-6 transition hover:-translate-y-1 hover:shadow-md"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#F7F4EC] text-xl text-[#173D35]">
                @
              </span>
              <h3 className="mt-5 font-semibold text-[#173D35]">
                Email Us
              </h3>
              <p className="mt-2 break-all text-sm text-gray-600">
                estatespace1@gmail.com
              </p>
            </a>

            <a
              href="https://wa.me/2349020824543"
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-gray-100 p-6 transition hover:-translate-y-1 hover:shadow-md"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#F7F4EC] text-xl text-[#173D35]">
                ↗
              </span>
              <h3 className="mt-5 font-semibold text-[#173D35]">
                WhatsApp
              </h3>
              <p className="mt-2 text-sm text-gray-600">
                +234 912 503 7013
              </p>
            </a>

            <div className="rounded-xl border border-gray-100 p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#F7F4EC] text-xl text-[#173D35]">
                ⌂
              </span>
              <h3 className="mt-5 font-semibold text-[#173D35]">
                Our Reach
              </h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                Connecting property opportunities across Nigeria.
              </p>
            </div>

            <div className="rounded-xl border border-gray-100 p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#F7F4EC] text-xl text-[#173D35]">
                +
              </span>
              <h3 className="mt-5 font-semibold text-[#173D35]">
                Business Enquiries
              </h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                For collaborations, partnerships and business discussions.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ENQUIRY CATEGORIES */}
      <section className="bg-[#F7F4EC] px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#A48658]">
              How Can We Assist?
            </p>

            <h2 className="text-3xl font-semibold text-[#173D35] sm:text-4xl">
              What Would You Like to Discuss?
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
              Select the option that best describes your enquiry.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {enquiryOptions.map((item) => (
              <button
                key={item.title}
                type="button"
                onClick={() => chooseEnquiry(item.title)}
                className="group rounded-xl border border-[#E8E4D9] bg-white p-6 text-left transition duration-300 hover:-translate-y-1 hover:border-[#173D35]/30 hover:shadow-lg"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#173D35] text-2xl text-[#C5A77A] transition group-hover:bg-[#245548]">
                  {item.icon}
                </span>

                <h3 className="mt-6 text-lg font-semibold text-[#173D35]">
                  {item.title}
                </h3>

                <p className="mt-3 min-h-[96px] text-sm leading-7 text-gray-600">
                  {item.description}
                </p>

                <span className="mt-5 inline-block text-sm font-semibold text-[#173D35]">
                  {item.action} →
                </span>
              </button>
            ))}
          </div>

        </div>
      </section>

      {/* CONTACT FORM */}
      <section
        id="contact-form"
        className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-24"
      >
        <div className="mx-auto max-w-4xl">

          <div className="mb-12 text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#A48658]">
              Send Us a Message
            </p>

            <h2 className="text-3xl font-semibold text-[#173D35] sm:text-4xl">
              Let's Start a Conversation
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-600 sm:text-base">
              Share a few details with us, and we'll know how best to
              assist you.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-10"
          >

            <div className="grid gap-6 sm:grid-cols-2">

              <div>
                <label htmlFor="name" className={labelClass}>
                  Full Name *
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="Enter your full name"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="email" className={labelClass}>
                  Email Address *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="Enter your email address"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="phone" className={labelClass}>
                  Phone Number *
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  placeholder="Enter your phone number"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="enquiryType" className={labelClass}>
                  Enquiry Type *
                </label>
                <select
                  id="enquiryType"
                  name="enquiryType"
                  required
                  value={enquiryType}
                  onChange={(event) => setEnquiryType(event.target.value)}
                  className={`${inputClass} bg-white`}
                >
                  <option value="" disabled>
                    Select an enquiry type
                  </option>
                  {enquiryOptions.map((item) => (
                    <option key={item.title} value={item.title}>
                      {item.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="subject" className={labelClass}>
                  Subject *
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  placeholder="What is your message about?"
                  className={inputClass}
                />
              </div>

            </div>

            {/* PROPERTY ENQUIRY */}
            {enquiryType === "Property Enquiries" && (
              <div className="mt-7">
                <label htmlFor="property" className={labelClass}>
                  Property Name or Listing Reference
                  <span className="ml-2 font-normal text-gray-400">
                    (Optional)
                  </span>
                </label>
                <input
                  id="property"
                  name="property"
                  type="text"
                  placeholder="Enter the property name or reference"
                  className={inputClass}
                />
              </div>
            )}

            {/* PROPERTY LISTING */}
            {enquiryType === "List Your Property" && (
              <div className="mt-7 grid gap-6 sm:grid-cols-2">

                <div>
                  <label htmlFor="location" className={labelClass}>
                    Property Location *
                  </label>
                  <input
                    id="location"
                    name="location"
                    type="text"
                    required
                    placeholder="City, state or area"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="propertyType" className={labelClass}>
                    Property Type *
                  </label>
                  <select
                    id="propertyType"
                    name="propertyType"
                    required
                    defaultValue=""
                    className={`${inputClass} bg-white`}
                  >
                    <option value="" disabled>
                      Select property type
                    </option>
                    <option value="House">House</option>
                    <option value="Apartment">Apartment</option>
                    <option value="Land">Land</option>
                    <option value="Commercial Property">
                      Commercial Property
                    </option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="listingPurpose" className={labelClass}>
                    Listing Purpose *
                  </label>
                  <select
                    id="listingPurpose"
                    name="listingPurpose"
                    required
                    defaultValue=""
                    className={`${inputClass} bg-white`}
                  >
                    <option value="" disabled>
                      Select listing purpose
                    </option>
                    <option value="For Sale">For Sale</option>
                    <option value="For Rent">For Rent</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="askingPrice" className={labelClass}>
                    Expected Price
                    <span className="ml-2 font-normal text-gray-400">
                      (Optional)
                    </span>
                  </label>
                  <input
                    id="askingPrice"
                    name="askingPrice"
                    type="text"
                    placeholder="e.g. ₦150,000,000"
                    className={inputClass}
                  />
                </div>

              </div>
            )}

            {/* PARTNERSHIP */}
            {enquiryType === "Partnerships" && (
              <div className="mt-7">
                <label htmlFor="organisation" className={labelClass}>
                  Company or Organisation
                  <span className="ml-2 font-normal text-gray-400">
                    (Optional)
                  </span>
                </label>
                <input
                  id="organisation"
                  name="organisation"
                  type="text"
                  placeholder="Enter your organisation name"
                  className={inputClass}
                />
              </div>
            )}

            {submissionStatus.message && (
              <div
                role="alert"
                className={`mb-6 rounded-lg p-4 text-sm leading-6 ${
                  submissionStatus.type === "success"
                    ? "border border-green-200 bg-green-50 text-green-800"
                    : "border border-red-200 bg-red-50 text-red-800"
                }`}
              >
                {submissionStatus.message}
              </div>
            )}

            <div className="mt-7">
              <label htmlFor="message" className={labelClass}>
                Your Message *
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows="6"
                placeholder="Tell us more about what you need..."
                className={`${inputClass} resize-y`}
              />
            </div>

            <button
              type="submit"
              disabled={submissionStatus.type === "loading"}
              className="mt-8 inline-flex w-full items-center justify-center rounded-lg bg-[#173D35] px-8 py-4 text-sm font-semibold text-white transition duration-300 hover:bg-[#245548] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {submissionStatus.type === "loading"
                ? "Submitting..."
                : "Submit Enquiry →"}
            </button>

            <p className="mt-5 text-xs leading-6 text-gray-500">
              Your enquiry will be submitted securely to the EstateSpace team.
              We'll get back to you as soon as possible.
            </p>

          </form>
        </div>
      </section>

      {/* WHATSAPP CLOSING SECTION */}
      <section className="bg-[#173D35] px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">

          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#C5A77A]">
              Prefer a Direct Conversation?
            </p>

            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              We're Just a Message Away.
            </h2>

            <p className="mt-4 text-sm leading-7 text-white/70 sm:text-base">
              Connect with EstateSpace on WhatsApp and tell us how we
              can help with your property journey.
            </p>
          </div>

          <a
            href="https://wa.me/2349020824543"
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center justify-center rounded-lg bg-[#F7F4EC] px-8 py-4 text-sm font-semibold text-[#173D35] transition hover:bg-white"
          >
            Message EstateSpace →
          </a>

        </div>
      </section>

    </main>
  );
}

export default Contact;
