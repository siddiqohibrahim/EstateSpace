

import { Link } from "react-router-dom";

function FinalCTA() {
  return (
    <section className="bg-white pt-8 pb-8 sm:pt-10 sm:pb-10 lg:py-28">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="relative overflow-hidden bg-[#F0EDE4] px-6 py-12 sm:px-10 sm:py-16 lg:px-16 lg:py-20">
          <div className="relative z-10 max-w-2xl">
            <p className="text-[#173D35] text-xs font-semibold uppercase tracking-[0.2em] mb-5">
              For Property Owners
            </p>

            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-[#292B29] leading-tight">
              Have a Property to List?
            </h2>

            <p className="text-[#292B29]/70 text-sm sm:text-base leading-7 mt-5 max-w-xl">
              Bring your property to the attention of people searching for
              their next space. Start your listing journey with EstateSpace.
            </p>

            <Link
              to="/list-property.html"
              style={{ color: "#FFFFFF" }}
              className="inline-flex items-center justify-center gap-3 mt-8 bg-[#173D35] px-7 py-4 text-sm font-semibold hover:bg-[#245448] transition-colors duration-300"
            >
              List Your Property
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div
            aria-hidden="true"
            className="absolute -right-20 -bottom-36 w-80 h-80 sm:w-[440px] sm:h-[440px] rounded-full border border-[#173D35]/10"
          />

          <div
            aria-hidden="true"
            className="absolute -right-10 -bottom-24 w-60 h-60 sm:w-[340px] sm:h-[340px] rounded-full border border-[#C5A77A]/40"
          />
        </div>
      </div>
    </section>
  );
}

export default FinalCTA;
