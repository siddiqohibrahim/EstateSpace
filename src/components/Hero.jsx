

import { Link } from "react-router-dom";
import { properties } from "../data/properties";

export default function Hero() {
  const crestResidence = properties.find(
    (property) => property.slug === "the-crest-residence"
  );

  const heroImage =
    crestResidence?.images?.cover || crestResidence?.image;

  return (
    <section className="bg-[#F7F4EC]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 pt-4 pb-10 sm:pb-12 lg:pb-14">

        {/* Hero Text */}
        <div className="max-w-3xl mx-auto text-center">

          <p className="text-xs sm:text-sm font-semibold tracking-[0.18em] uppercase text-[#A48658] mb-3">
            Discover EstateSpace
          </p>

          <h1 className="font-heading text-4xl sm:text-5xl font-bold leading-[1.12] text-[#173D35]">
            Find the space.
            <span className="block italic font-bold text-[#A48658]">
              Own the possibilities.
            </span>
          </h1>

          <p className="mt-4 text-sm sm:text-base leading-7 text-[#555B56] max-w-2xl mx-auto">
            Discover properties for sale and rent, explore desirable
            locations and find a space that fits your lifestyle, needs
            and ambitions.
          </p>

          {/* Hero Buttons */}
          <div className="flex w-full flex-nowrap items-center justify-center gap-3 sm:gap-3 mt-6">

            <Link
              to="/properties.html"
              className="inline-flex items-center justify-center gap-3 bg-[#173D35] !text-white px-2.5 sm:px-6 py-3.5 text-sm font-semibold hover:bg-[#245448] transition-colors"
            >
              Explore Properties
              <span aria-hidden="true">&rarr;</span>
            </Link>

            <Link
              to="/contact.html"
              className="inline-flex items-center justify-center border border-[#173D35] text-[#173D35] px-2.5 sm:px-6 py-3.5 text-sm font-semibold hover:bg-[#173D35] hover:!text-white transition-colors"
            >
              Contact Us
            </Link>

          </div>
        </div>

        {/* Hero Image */}
        <div className="relative w-full max-w-[1200px] mx-auto mt-4 sm:mt-5 lg:mt-6">

          <Link
            to="/properties/the-crest-residence"
            aria-label="View The Crest Residence property details"
            className="group block"
          >
            <div className="h-[260px] sm:h-[320px] lg:h-[450px] overflow-hidden">
              <img
                src={heroImage}
                alt="The Crest Residence building"
                fetchPriority="high"
                loading="eager"
                decoding="async"
                width="1200"
                height="800"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            {/* Image Detail */}
            <div className="absolute bottom-3 left-3 sm:bottom-6 sm:left-6 bg-white px-3 py-2.5 sm:px-5 sm:py-4 shadow-lg max-w-[175px] sm:max-w-[210px]">
              <p className="text-[9px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.14em] text-[#A48658] font-semibold">
                Featured Property
              </p>

              <p className="font-heading text-base sm:text-lg font-semibold text-[#173D35] mt-1">
                The Crest Residence
              </p>
            </div>
          </Link>

        </div>

      </div>
    </section>
  );
}
