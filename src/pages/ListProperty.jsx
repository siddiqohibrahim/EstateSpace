
import { useState } from "react";
import { supabase } from "../lib/supabase";
import { Link } from "react-router-dom";

function ListProperty() {
  const [images, setImages] = useState([]);
  const [purpose, setPurpose] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState({
    type: "",
    text: "",
  });

  const MAX_IMAGES = 8;
  const MAX_FILE_SIZE = 10 * 1024 * 1024;

  const ALLOWED_TYPES = [
    "image/jpeg",
    "image/png",
    "image/webp",
  ];

  const handleImageChange = (event) => {
    const selectedImages = Array.from(
      event.target.files || []
    );

    setMessage({ type: "", text: "" });

    if (selectedImages.length > MAX_IMAGES) {
      setImages([]);
      event.target.value = "";

      setMessage({
        type: "error",
        text: "You can upload a maximum of 8 images.",
      });

      return;
    }

    const invalidImage = selectedImages.find(
      (file) =>
        !ALLOWED_TYPES.includes(file.type) ||
        file.size <= 0 ||
        file.size > MAX_FILE_SIZE
    );

    if (invalidImage) {
      setImages([]);
      event.target.value = "";

      setMessage({
        type: "error",
        text: "Use JPEG, PNG or WebP images. Each image must be 10 MB or smaller.",
      });

      return;
    }

    setImages(selectedImages);
  };

  const handlePurposeChange = (event) => {
    setPurpose(event.target.value);
    setMessage({ type: "", text: "" });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setMessage({ type: "", text: "" });

    if (isSubmitting) return;

    if (images.length === 0 || images.length > MAX_IMAGES) {
      setMessage({
        type: "error",
        text: "Please upload between 1 and 8 images.",
      });

      return;
    }

    const invalidImage = images.find(
      (file) =>
        !ALLOWED_TYPES.includes(file.type) ||
        file.size <= 0 ||
        file.size > MAX_FILE_SIZE
    );

    if (invalidImage) {
      setMessage({
        type: "error",
        text: "One or more images are invalid. Please check your selected images.",
      });

      return;
    }

    setIsSubmitting(true);

    try {
      const form = event.currentTarget;
      const formData = new FormData(form);

      const selectedPurpose = formData.get("purpose");
      const rentalPeriod = formData.get("rental_period");

      if (
        selectedPurpose === "rent" &&
        !["monthly", "yearly"].includes(rentalPeriod)
      ) {
        throw new Error(
          "Please select whether the rental price is monthly or yearly."
        );
      }

      // STEP 1: Prepare image information.

      const files = images.map((file) => ({
        name: file.name,
        type: file.type,
        size: file.size,
      }));

      // STEP 2: Request a secure upload session.

      const {
        data: uploadSession,
        error: sessionError,
      } = await supabase.functions.invoke(
        "submit-property",
        {
          body: {
            action: "create-upload-session",
            files,
          },
        }
      );

      if (sessionError) throw sessionError;

      if (!uploadSession || uploadSession.error) {
        throw new Error(
          uploadSession?.error ||
            "Could not prepare image uploads."
        );
      }

      const { submissionId, uploads } = uploadSession;

      if (
        !submissionId ||
        !Array.isArray(uploads) ||
        uploads.length !== images.length
      ) {
        throw new Error(
          "Invalid upload session. Please try again."
        );
      }

      // STEP 3: Upload images using signed upload URLs.

      await Promise.all(
        images.map(async (file, index) => {
          const upload = uploads[index];

          if (!upload?.path || !upload?.token) {
            throw new Error(
              "An image upload link is missing. Please try again."
            );
          }

          const { error } = await supabase.storage
            .from("property-images")
            .uploadToSignedUrl(
              upload.path,
              upload.token,
              file,
              {
                contentType: file.type,
              }
            );

          if (error) throw error;
        })
      );

      // STEP 4: Collect property information.

      const submission = {
        full_name: formData.get("full_name"),
        email: formData.get("email"),
        phone: formData.get("phone"),
        submitter_role: formData.get("submitter_role"),
        property_name: formData.get("property_name"),
        purpose: selectedPurpose,
        rental_period:
          selectedPurpose === "rent"
            ? rentalPeriod
            : null,
        property_type: formData.get("property_type"),
        price: Number(formData.get("price")),
        state: formData.get("state"),
        city: formData.get("city"),
        bedrooms: formData.get("bedrooms") || null,
        bathrooms: formData.get("bathrooms") || null,
        property_size:
          formData.get("property_size") || null,
        full_address: formData.get("full_address"),
        description: formData.get("description"),
      };

      // STEP 5: Verify images and save the submission.

      const {
        data: result,
        error: submitError,
      } = await supabase.functions.invoke(
        "submit-property",
        {
          body: {
            action: "finalize",
            submissionId,
            submission,
          },
        }
      );

      if (submitError) throw submitError;

      if (!result || result.error) {
        throw new Error(
          result?.error ||
            "Could not submit your property."
        );
      }

      // STEP 6: Show success.

      setMessage({
        type: "success",
        text: "Your property has been submitted successfully. Our team will review it.",
      });

      form.reset();
      setImages([]);
      setPurpose("");

    } catch (error) {
      console.error(
        "Property submission error:",
        error
      );

      setMessage({
        type: "error",
        text:
          error.message ||
          "Something went wrong. Please try again.",
      });

    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F8F8F5]">

      {/* Hero */}
      
      <section className="relative overflow-hidden bg-[#173D35] px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/10 sm:h-[450px] sm:w-[450px]" />

        <div className="pointer-events-none absolute -right-12 -top-12 h-64 w-64 rounded-full border border-white/10 sm:h-[350px] sm:w-[350px]" />

        <div className="relative mx-auto max-w-[1280px]">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D1B58A]">
            Partner with EstateSpace
          </p>

          <h1 className="mt-5 max-w-3xl font-heading text-4xl font-semibold leading-[1.15] text-white sm:text-5xl lg:text-6xl">
            Have a Property to Sell or Rent?
          </h1>

          <p className="mt-6 max-w-2xl text-sm leading-8 text-white/75 sm:text-base">
            Connect your property with people searching for their next
            home, investment, or business space. Submit your property
            for review and let EstateSpace help you reach the right audience.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              href="#property-form"
              className="inline-flex items-center justify-center gap-3 rounded-lg bg-[#C5A77A] px-7 py-4 text-sm font-semibold text-[#173D35] transition-colors duration-300 hover:bg-white"
            >
              Submit Your Property
              <span aria-hidden="true">→</span>
            </a>

            <Link
              to="/listing-terms.html"
              style={{ color: "#FFFFFF" }}
              className="inline-flex items-center justify-center gap-3 rounded-lg border border-white/40 px-7 py-4 text-sm font-semibold text-white transition-colors duration-300 hover:border-[#C5A77A] hover:bg-[#C5A77A] hover:text-[#173D35]"
            >
              Read Listing Terms
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>


      {/* Introduction */}
      <section className="px-5 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-[1280px] gap-10 lg:grid-cols-2 lg:gap-20">

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A48658]">
              List with confidence
            </p>

            <h2 className="mt-3 font-heading text-3xl font-semibold text-[#173D35] sm:text-4xl">
              Your Property Deserves the Right Attention.
            </h2>

            <p className="mt-5 text-sm leading-8 text-[#666D66]">
              Whether you are an individual property owner or a real
              estate professional, EstateSpace gives you a platform
              to present your property to potential buyers and tenants.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">

            <div className="border border-[#E8E8E2] bg-white p-6">
              <span className="text-2xl text-[#A48658]">01</span>
              <h3 className="mt-4 font-heading text-lg font-semibold text-[#173D35]">
                Submit Details
              </h3>
              <p className="mt-2 text-sm leading-7 text-[#666D66]">
                Provide accurate property information and clear images.
              </p>
            </div>

            <div className="border border-[#E8E8E2] bg-white p-6">
              <span className="text-2xl text-[#A48658]">02</span>
              <h3 className="mt-4 font-heading text-lg font-semibold text-[#173D35]">
                Review Process
              </h3>
              <p className="mt-2 text-sm leading-7 text-[#666D66]">
                Our team reviews the information before a listing is approved.
              </p>
            </div>

            <div className="border border-[#E8E8E2] bg-white p-6">
              <span className="text-2xl text-[#A48658]">03</span>
              <h3 className="mt-4 font-heading text-lg font-semibold text-[#173D35]">
                Listing Approval
              </h3>
              <p className="mt-2 text-sm leading-7 text-[#666D66]">
                Approved properties can be prepared for publication.
              </p>
            </div>

            <div className="border border-[#E8E8E2] bg-white p-6">
              <span className="text-2xl text-[#A48658]">04</span>
              <h3 className="mt-4 font-heading text-lg font-semibold text-[#173D35]">
                Reach Interested People
              </h3>
              <p className="mt-2 text-sm leading-7 text-[#666D66]">
                Make your property visible to potential buyers or tenants.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Submission Form */}
      <section
        id="property-form"
        className="border-t border-[#E8E8E2] bg-white px-5 py-16 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1000px]">

          <div className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A48658]">
              Property submission
            </p>

            <h2 className="mt-3 font-heading text-3xl font-semibold text-[#173D35] sm:text-4xl">
              Tell Us About Your Property
            </h2>

            <p className="mt-3 text-sm leading-7 text-[#666D66]">
              Complete the information below. Please ensure that
              the details you provide are accurate.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-10">

            {/* Contact Information */}
            <div>
              <h3 className="border-b border-[#E8E8E2] pb-4 font-heading text-xl font-semibold text-[#173D35]">
                01. Your Contact Information
              </h3>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#555B56]">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="full_name"
                    required
                    placeholder="Enter your full name"
                    className="w-full border border-[#DDDFD8] px-4 py-3 text-sm outline-none focus:border-[#173D35]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#555B56]">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="Enter your email"
                    className="w-full border border-[#DDDFD8] px-4 py-3 text-sm outline-none focus:border-[#173D35]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#555B56]">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="+234..."
                    className="w-full border border-[#DDDFD8] px-4 py-3 text-sm outline-none focus:border-[#173D35]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#555B56]">
                    I am a *
                  </label>
                  <select
                    name="submitter_role"
                    required
                    defaultValue=""
                    className="w-full border border-[#DDDFD8] bg-white px-4 py-3 text-sm outline-none focus:border-[#173D35]"
                  >
                    <option value="" disabled>
                      Select your role
                    </option>
                    <option value="property-owner">
                      Property Owner
                    </option>
                    <option value="agent">
                      Real Estate Agent
                    </option>
                    <option value="representative">
                      Authorized Representative
                    </option>
                  </select>
                </div>

              </div>
            </div>

            {/* Property Information */}
            <div>
              <h3 className="border-b border-[#E8E8E2] pb-4 font-heading text-xl font-semibold text-[#173D35]">
                02. Property Information
              </h3>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#555B56]">
                    Property Name *
                  </label>
                  <input
                    type="text"
                    name="property_name"
                    required
                    placeholder="Enter property name"
                    className="w-full border border-[#DDDFD8] px-4 py-3 text-sm outline-none focus:border-[#173D35]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#555B56]">
                    Listing Purpose *
                  </label>
                  <select
                    name="purpose"
                    required
                    value={purpose}
                    onChange={handlePurposeChange}
                    className="w-full border border-[#DDDFD8] bg-white px-4 py-3 text-sm outline-none focus:border-[#173D35]"
                  >
                    <option value="">
                      Select purpose
                    </option>
                    <option value="buy">For Sale</option>
                    <option value="rent">For Rent</option>
                  </select>
                </div>

                {purpose === "rent" && (
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-[#555B56]">
                      Rental Period *
                    </label>
                    <select
                      name="rental_period"
                      required
                      defaultValue=""
                      className="w-full border border-[#DDDFD8] bg-white px-4 py-3 text-sm outline-none focus:border-[#173D35]"
                    >
                      <option value="" disabled>
                        Select rental period
                      </option>
                      <option value="monthly">
                        Monthly
                      </option>
                      <option value="yearly">
                        Yearly
                      </option>
                    </select>
                  </div>
                )}

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#555B56]">
                    Property Type *
                  </label>
                  <select
                    name="property_type"
                    required
                    defaultValue=""
                    className="w-full border border-[#DDDFD8] bg-white px-4 py-3 text-sm outline-none focus:border-[#173D35]"
                  >
                    <option value="" disabled>
                      Select property type
                    </option>
                    <option value="house">House</option>
                    <option value="apartment">Apartment</option>
                    <option value="mansion">Mansion</option>
                    <option value="bungalow">Bungalow</option>
                    <option value="land">Land</option>
                    <option value="commercial">Commercial Property</option>
                    <option value="office">Office Space</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#555B56]">
                    Price (₦) *
                  </label>
                  <input
                    type="number"
                    min="1"
                    name="price"
                    required
                    placeholder="Enter your asking price"
                    className="w-full border border-[#DDDFD8] px-4 py-3 text-sm outline-none focus:border-[#173D35]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#555B56]">
                    State *
                  </label>
                  <input
                    type="text"
                    name="state"
                    required
                    placeholder="e.g. Lagos"
                    className="w-full border border-[#DDDFD8] px-4 py-3 text-sm outline-none focus:border-[#173D35]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#555B56]">
                    City / Area *
                  </label>
                  <input
                    type="text"
                    name="city"
                    required
                    placeholder="e.g. Lekki Phase 1"
                    className="w-full border border-[#DDDFD8] px-4 py-3 text-sm outline-none focus:border-[#173D35]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#555B56]">
                    Bedrooms
                  </label>
                  <input
                    type="number"
                    name="bedrooms"
                    min="0"
                    placeholder="Number of bedrooms"
                    className="w-full border border-[#DDDFD8] px-4 py-3 text-sm outline-none focus:border-[#173D35]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#555B56]">
                    Bathrooms
                  </label>
                  <input
                    type="number"
                    name="bathrooms"
                    min="0"
                    placeholder="Number of bathrooms"
                    className="w-full border border-[#DDDFD8] px-4 py-3 text-sm outline-none focus:border-[#173D35]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#555B56]">
                    Property Size (sqm)
                  </label>
                  <input
                    type="number"
                    name="property_size"
                    min="0"
                    placeholder="Enter size in square metres"
                    className="w-full border border-[#DDDFD8] px-4 py-3 text-sm outline-none focus:border-[#173D35]"
                  />
                </div>

              </div>

              <div className="mt-5">
                <label className="mb-2 block text-sm font-semibold text-[#555B56]">
                  Full Property Address *
                </label>
                <input
                  type="text"
                  name="full_address"
                  required
                  placeholder="Enter the property's full address"
                  className="w-full border border-[#DDDFD8] px-4 py-3 text-sm outline-none focus:border-[#173D35]"
                />
              </div>

              <div className="mt-5">
                <label className="mb-2 block text-sm font-semibold text-[#555B56]">
                  Property Description *
                </label>
                <textarea
                  required
                  name="description"
                  rows="5"
                  placeholder="Describe the property, its features, condition and any important details..."
                  className="w-full resize-y border border-[#DDDFD8] px-4 py-3 text-sm outline-none focus:border-[#173D35]"
                />
              </div>
            </div>

            {/* Images */}
            <div>
              <h3 className="border-b border-[#E8E8E2] pb-4 font-heading text-xl font-semibold text-[#173D35]">
                03. Property Images
              </h3>

              <div className="mt-6">
                <label className="mb-2 block text-sm font-semibold text-[#555B56]">
                  Upload Property Images *
                </label>

                <div className="border border-dashed border-[#C9CEC5] bg-[#F8F8F5] p-8 text-center">
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    multiple
                    required
                    onChange={handleImageChange}
                    className="block w-full text-sm text-[#666D66] file:mr-4 file:border-0 file:bg-[#173D35] file:px-5 file:py-3 file:text-sm file:font-semibold file:text-white hover:file:bg-[#245548]"
                  />

                  <p className="mt-4 text-xs text-[#777D77]">
                    Select clear images showing the property's interior,
                    exterior and important features.
                  </p>

                  {images.length > 0 && (
                    <p className="mt-3 text-sm font-semibold text-[#173D35]">
                      {images.length} image(s) selected
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Submission Message */}
            {message.text && (
              <div
                role="status"
                aria-live="polite"
                className={`border p-4 text-sm leading-7 ${
                  message.type === "success"
                    ? "border-[#173D35]/20 bg-[#EDF4EF] text-[#173D35]"
                    : "border-red-200 bg-red-50 text-red-700"
                }`}
              >
                {message.text}
              </div>
            )}

            {/* Review Notice */}
            <div className="border border-[#E8E8E2] bg-[#F8F8F5] p-6">
              <h3 className="font-heading text-lg font-semibold text-[#173D35]">
                Before You Submit
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#666D66]">
                Every property submitted to EstateSpace is subject to
                review. Please provide accurate information and ensure
                you are authorized to list the property. Submission
                does not guarantee approval or publication. Listing
                conditions and applicable commission arrangements will
                be communicated before publication.
              </p>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#173D35] px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#245548] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {isSubmitting
                ? "Submitting Property..."
                : "Submit Property →"}
            </button>

          </form>
        </div>
      </section>

    </main>
  );
}

export default ListProperty;
