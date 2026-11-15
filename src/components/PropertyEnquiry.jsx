


import { useState } from "react";
import PropertyEnquiryForm from "./PropertyEnquiryForm";

function PropertyEnquiry({ property }) {
  const [showForm, setShowForm] = useState(false);

  const formatPrice = (price) =>
    `₦${new Intl.NumberFormat("en-NG").format(price)}`;

  const priceSuffix =
    property.purpose !== "rent"
      ? ""
      : property.rentalPeriod === "monthly"
        ? " / month"
        : property.rentalPeriod === "yearly"
          ? " / year"
          : "";

  const whatsappNumber = "2349125037013";

  const message = encodeURIComponent(
    `Hello EstateSpace, I am interested in ${property.name} located at ${property.location}. I would like to know more about this property.`
  );

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${message}`;

  return (
    <aside className="bg-white border border-[#173D35]/10 p-6 sm:p-7">
      <p className="text-xs uppercase tracking-[0.18em] text-[#173D35] font-semibold">
        Interested in this property?
      </p>

      <h2 className="font-heading text-2xl text-[#173D35] mt-3">
        Make an Enquiry
      </h2>

      <p className="text-sm text-[#292B29]/65 leading-7 mt-3">
        Get in touch to learn more about this property or arrange a viewing.
      </p>

      <div className="border-y border-[#173D35]/10 py-5 my-6">
        <p className="text-xs text-[#292B29]/60">Listed Price</p>

        <p className="text-2xl font-semibold text-[#292B29] mt-2">
          {formatPrice(property.price)}
          {priceSuffix && (
            <span className="text-sm font-normal text-[#292B29]/60">
              {priceSuffix}
            </span>
          )}
        </p>

        <p className="text-sm text-[#292B29]/65 mt-3">
          {property.location}
        </p>
      </div>

      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        style={{ color: "#FFFFFF" }}
        className="block w-full text-center bg-[#173D35] text-white px-5 py-4 text-sm font-semibold hover:bg-[#245448] transition-colors"
      >
        Enquire on WhatsApp
      </a>

      <button
        type="button"
        onClick={() => setShowForm(!showForm)}
        className="w-full border border-[#173D35] text-[#173D35] px-5 py-4 text-sm font-semibold mt-3 hover:bg-[#173D35]/5 transition-colors"
      >
        {showForm ? "Close Enquiry Form" : "Send an Enquiry"}
      </button>

      <p className="text-xs text-center text-[#292B29]/50 leading-6 mt-5">
        Contact EstateSpace for further information about this listing.
      </p>

      {showForm && (
        <div className="mt-7">
          <PropertyEnquiryForm property={property} />
        </div>
      )}
    </aside>
  );
}

export default PropertyEnquiry;
