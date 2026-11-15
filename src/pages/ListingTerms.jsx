
import { Link } from "react-router-dom";

const sections = [
  {
    title: "1. Eligibility and Property Ownership",
    content: [
      "You must be the legal owner of the property or have documented authority to represent its owner.",
      "By submitting a property, you confirm that you have the necessary rights and permission to advertise it through EstateSpace.",
    ],
  },
  {
    title: "2. Accurate Property Information",
    content: [
      "All submitted information must be truthful, current and complete, including the property location, price, size, condition, features and availability.",
      "Photographs must genuinely represent the property. Misleading, altered or unrelated images are not permitted.",
    ],
  },
  {
    title: "3. Review and Approval",
    content: [
      "Every property submission is subject to review by EstateSpace before it appears publicly.",
      "Submission does not guarantee approval or publication. EstateSpace may request additional information or supporting documents.",
    ],
  },
  {
    title: "4. Sales Commission",
    content: [
      "EstateSpace proposes a commission of 3% of the final property sale price for a successful sale facilitated through the platform.",
      "The commission arrangement must be disclosed and agreed upon with the property owner before the listing is approved.",
      "The payment process, responsible party and payment deadline must be confirmed in the separate listing agreement.",
    ],
  },
  {
    title: "5. Rental Listings",
    content: [
      "Rental properties are subject to a separate fee and agreement.",
      "The 3% sales commission does not automatically apply to rental transactions. Any applicable rental charges must be communicated and agreed upon separately.",
    ],
  },
  {
    title: "6. Property Owner Responsibilities",
    content: [
      "You are responsible for ensuring that the property is genuinely available and that its advertised details remain accurate.",
      "You must promptly inform EstateSpace if the property is sold, rented, withdrawn or otherwise unavailable.",
      "You are responsible for having the legal authority and documentation required for the transaction.",
    ],
  },
  {
    title: "7. Listing Removal",
    content: [
      "EstateSpace may suspend or remove a listing if information is misleading, incomplete, unverifiable or inconsistent with these terms.",
      "Property owners may request removal of their listings by contacting EstateSpace.",
    ],
  },
  {
    title: "8. Prohibited Listings",
    content: [
      "Properties must not be advertised using fraudulent ownership claims, false descriptions, misleading prices or unauthorized photographs.",
      "EstateSpace may reject or remove submissions that appear unlawful or involve deceptive activity.",
    ],
  },
  {
    title: "9. Disputes and Communication",
    content: [
      "Property owners should contact EstateSpace promptly if a disagreement or issue arises concerning a listing or transaction.",
      "Any agreed commission, payment or transaction dispute will be handled in accordance with the applicable listing agreement and Nigerian law.",
    ],
  },
  {
    title: "10. Changes to These Terms",
    content: [
      "EstateSpace may update these terms when its services or operating requirements change.",
      "Material changes will be communicated to affected property owners. Continued use of the platform after applicable changes may require renewed agreement.",
    ],
  },
];

function ListingTerms() {
  return (
    <main className="bg-[#F8F8F5] min-h-screen">
      <section className="bg-[#173D35] text-white py-20 sm:py-24">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <p className="text-[#C5A77A] text-xs font-semibold uppercase tracking-[0.2em] mb-5">
            EstateSpace · Property Owners
          </p>

          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl leading-tight max-w-3xl">
            Listing Terms & Conditions
          </h1>

          <p className="text-white/70 text-base sm:text-lg leading-8 max-w-2xl mt-6">
            Clear guidelines for property owners who want to list their
            properties with EstateSpace.
          </p>

          <p className="text-white/50 text-sm mt-8">
            Please read these terms carefully before submitting a property.
          </p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <div className="bg-white border border-[#173D35]/10 rounded-2xl p-6 sm:p-10 mb-10">
          <h2 className="font-heading text-2xl text-[#173D35] mb-4">
            About this agreement
          </h2>
          <p className="text-[#626B65] leading-8">
            These terms describe the proposed conditions for submitting and
            advertising properties through EstateSpace. A separate written
            listing agreement may contain additional transaction-specific
            conditions. Where a separate agreement applies, its agreed terms
            should be read alongside this page.
          </p>
        </div>

        <div className="space-y-10">
          {sections.map((section) => (
            <article
              key={section.title}
              className="border-b border-[#173D35]/10 pb-8"
            >
              <h2 className="font-heading text-xl sm:text-2xl text-[#173D35] mb-4">
                {section.title}
              </h2>

              <div className="space-y-3">
                {section.content.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-[#626B65] text-sm sm:text-base leading-8"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="bg-[#173D35] rounded-2xl p-7 sm:p-10 mt-14 text-white">
          <h2 className="font-heading text-2xl sm:text-3xl mb-4">
            Ready to list your property?
          </h2>

          <p className="text-white/70 leading-7 mb-7 max-w-2xl">
            Review the terms, confirm your authority to list the property and
            provide accurate information before submitting your property.
          </p>

          <Link
            to="/list-property.html"
            className="inline-flex items-center justify-center bg-[#C5A77A] text-[#173D35] font-semibold px-7 py-4 rounded-lg transition-colors hover:bg-[#173D35] hover:text-[#FFFFFF]"
          >
            List Your Property
          </Link>
        </div>

      </section>
    </main>
  );
}

export default ListingTerms;
