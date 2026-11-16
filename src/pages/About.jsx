

import { Link } from "react-router-dom";

function About() {
  return (
    <main>
      {/* Hero Section */}
      <section className="bg-[#F7F4EC] py-14 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="max-w-xl">
              <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#A48658]">
                About EstateSpace
              </span>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#173D35] leading-[1.15] mt-3">
                Where Property Opportunities Connect.
              </h1>

              <div className="text-gray-600 text-sm sm:text-base leading-7 mt-5 space-y-4">
                <p>
                  EstateSpace is a real estate marketplace created to make
                  finding, renting, buying and listing properties more
                  accessible. We bring property owners and people searching
                  for their next home, rental space or investment opportunity
                  together on one organised platform.
                </p>

                <p>
                  We understand that finding the right property involves more
                  than browsing photographs and comparing prices. It requires
                  clear information, reliable communication and a process
                  that helps people make informed decisions. That is why
                  EstateSpace provides a platform where users can explore
                  available properties, submit listings and connect with our
                  team for enquiries and viewing arrangements.
                </p>

                <p>
                  Whether you are searching for a place to call home, looking
                  for a property to rent, or seeking opportunities to list
                  your property, EstateSpace aims to make every step clearer
                  and more convenient.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 mt-6">
                <Link
                  to="/properties.html"
                  style={{ color: "#FFFFFF" }}
                  className="inline-flex items-center justify-center bg-[#173D35] text-white px-6 py-3 rounded-md text-sm font-medium hover:bg-[#245449] transition-colors"
                >
                  Explore Properties
                </Link>

                <Link
                  to="/contact.html"
                  className="inline-flex items-center justify-center border border-[#173D35] text-[#173D35] px-2.5 sm:px-6 py-3.5 text-sm font-semibold hover:bg-[#173D35] hover:!text-white transition-colors"
                >
                  Contact Us
                </Link>
              </div>
            </div>

            {/* Living Room Image */}
            <div className="relative">
              <img
                src={`${import.meta.env.BASE_URL}About%20img.webp`}
                alt="Bright modern living room with comfortable seating and natural light"
                className="w-full h-[320px] sm:h-[400px] lg:h-[550px] object-cover rounded-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            <div>
              <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#A48658]">
                Who We Are
              </span>

              <h2 className="text-3xl sm:text-4xl font-semibold text-[#173D35] leading-tight mt-4">
                A Better Way to Discover Property.
              </h2>

              <p className="text-gray-600 text-sm sm:text-base leading-7 mt-6">
                EstateSpace was created around a simple idea: finding the
                right property should feel more organised, accessible and
                straightforward. We bring property owners and property
                seekers together through a marketplace designed to make
                property opportunities easier to explore.
              </p>

              <p className="text-gray-600 text-sm sm:text-base leading-7 mt-4">
                We serve people at different stages of their property
                journey. From individuals searching for a place to live
                to owners looking to reach potential buyers and tenants,
                our goal is to provide a useful space where both sides
                can connect and take their next steps with greater clarity.
              </p>
            </div>

            {/* Our Focus Areas */}
            <div className="space-y-7">
              <div className="border-b border-gray-200 pb-6">
                <span className="text-sm font-semibold text-[#A48658]">
                  01
                </span>
                <h3 className="text-xl font-semibold text-[#173D35] mt-2">
                  Property Discovery
                </h3>
                <p className="text-gray-600 text-sm leading-7 mt-2">
                  Helping buyers and renters explore available properties,
                  compare options and find opportunities that match their
                  needs and preferences.
                </p>
              </div>

              <div className="border-b border-gray-200 pb-6">
                <span className="text-sm font-semibold text-[#A48658]">
                  02
                </span>
                <h3 className="text-xl font-semibold text-[#173D35] mt-2">
                  Opportunities for Property Owners
                </h3>
                <p className="text-gray-600 text-sm leading-7 mt-2">
                  Providing property owners with a platform to submit
                  listings and connect with people interested in buying
                  or renting their properties.
                </p>
              </div>

              <div>
                <span className="text-sm font-semibold text-[#A48658]">
                  03
                </span>
                <h3 className="text-xl font-semibold text-[#173D35] mt-2">
                  Guided Connections
                </h3>
                <p className="text-gray-600 text-sm leading-7 mt-2">
                  Supporting communication between interested parties
                  through enquiries, viewing arrangements and guidance
                  throughout the property discovery process.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-[#F7F4EC] py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-10 sm:mb-12">
            <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#A48658]">
              Our Direction
            </span>

            <h2 className="text-3xl sm:text-4xl font-semibold text-[#173D35] leading-tight mt-3">
              What Drives EstateSpace.
            </h2>

            <p className="text-gray-600 text-sm sm:text-base leading-7 mt-4">
              Our mission defines the work we do today, while our vision
              reflects the future we are working towards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-7">
            {/* Mission Card */}
            <div className="bg-[#173D35] rounded-xl p-7 sm:p-9 lg:p-11">
              <span className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#C5A77A]/50 text-[#C5A77A] text-lg">
                M
              </span>

              <h3 className="text-2xl sm:text-3xl font-semibold text-white mt-7">
                Our Mission
              </h3>

              <p className="text-white/80 text-sm sm:text-base leading-8 mt-5">
                To make property discovery and listing simpler by connecting
                people with suitable property opportunities through an
                accessible and organised marketplace.
              </p>
            </div>

            {/* Vision Card */}
            <div className="bg-white border border-[#173D35]/10 rounded-xl p-7 sm:p-9 lg:p-11">
              <span className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#A48658]/50 text-[#A48658] text-lg">
                V
              </span>

              <h3 className="text-2xl sm:text-3xl font-semibold text-[#173D35] mt-7">
                Our Vision
              </h3>

              <p className="text-gray-600 text-sm sm:text-base leading-8 mt-5">
                To become a trusted real estate marketplace that makes
                property opportunities easier to discover and access
                across Nigeria.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-10 sm:mb-12">
            <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#A48658]">
              What We Stand For
            </span>

            <h2 className="text-3xl sm:text-4xl font-semibold text-[#173D35] leading-tight mt-3">
              The Values Behind Every Connection.
            </h2>

            <p className="text-gray-600 text-sm sm:text-base leading-7 mt-4">
              The way we work matters just as much as the opportunities
              we create. These values guide how we serve our community
              and build relationships with everyone who uses EstateSpace.
            </p>
          </div>

          {/* Values Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* Trust */}
            <div className="bg-[#F7F4EC] border border-[#173D35]/10 rounded-xl p-6 sm:p-7 hover:-translate-y-1 transition-transform duration-300">
              <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-[#173D35] text-white">
                <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
                  <path d="M12 3L19 6V11C19 16 15.5 19.5 12 21C8.5 19.5 5 16 5 11V6L12 3Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                  <path d="M9 12L11 14L15 10" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>

              <h3 className="text-xl font-semibold text-[#173D35] mt-6">
                Trust
              </h3>

              <p className="text-gray-600 text-sm leading-7 mt-3">
                Building confidence through clear communication and
                responsible property listings.
              </p>
            </div>

            {/* Transparency */}
            <div className="bg-white border border-[#173D35]/15 rounded-xl p-6 sm:p-7 hover:-translate-y-1 transition-transform duration-300">
              <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-[#F7F4EC] text-[#173D35]">
                <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
                  <path d="M2.5 12S6 5 12 5S21.5 12 21.5 12S18 19 12 19S2.5 12 2.5 12Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                  <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.7" />
                </svg>
              </div>

              <h3 className="text-xl font-semibold text-[#173D35] mt-6">
                Transparency
              </h3>

              <p className="text-gray-600 text-sm leading-7 mt-3">
                Making property information, expectations and processes
                clear from the beginning.
              </p>
            </div>

            {/* Accessibility */}
            <div className="bg-white border border-[#173D35]/15 rounded-xl p-6 sm:p-7 hover:-translate-y-1 transition-transform duration-300">
              <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-[#F7F4EC] text-[#173D35]">
                <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
                  <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.7" />
                  <path d="M3 12H21M12 3C14.5 5.5 15.5 8.5 15.5 12S14.5 18.5 12 21M12 3C9.5 5.5 8.5 8.5 8.5 12S9.5 18.5 12 21" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </div>

              <h3 className="text-xl font-semibold text-[#173D35] mt-6">
                Accessibility
              </h3>

              <p className="text-gray-600 text-sm leading-7 mt-3">
                Making it easier for people to discover properties
                that suit their needs.
              </p>
            </div>

            {/* Professionalism */}
            <div className="bg-[#F7F4EC] border border-[#173D35]/10 rounded-xl p-6 sm:p-7 hover:-translate-y-1 transition-transform duration-300">
              <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-[#173D35] text-white">
                <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
                  <rect x="3" y="7" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.7" />
                  <path d="M8 7V5C8 3.9 8.9 3 10 3H14C15.1 3 16 3.9 16 5V7M3 12H21M10 12V14H14V12" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                </svg>
              </div>

              <h3 className="text-xl font-semibold text-[#173D35] mt-6">
                Professionalism
              </h3>

              <p className="text-gray-600 text-sm leading-7 mt-3">
                Treating property owners, buyers and renters with
                respect, responsibility and care.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="bg-[#F7F4EC] py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-10 sm:mb-12">
            <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#A48658]">
              What We Offer
            </span>

            <h2 className="text-3xl sm:text-4xl font-semibold text-[#173D35] leading-tight mt-3">
              Property Opportunities for Every Journey.
            </h2>

            <p className="text-gray-600 text-sm sm:text-base leading-7 mt-4">
              Whether you are searching for a home, looking for a rental,
              listing a property or exploring real estate opportunities,
              EstateSpace provides a place to start.
            </p>
          </div>

          {/* Offer Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* Buy */}
            <div className="bg-white rounded-xl overflow-hidden border border-[#173D35]/10 group">
              <div className="h-52 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=85"
                  alt="Modern residential property available for purchase"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold text-[#173D35]">
                  Buy a Property
                </h3>

                <p className="text-gray-600 text-sm leading-7 mt-3">
                  Explore houses, apartments, land and commercial
                  properties available for purchase across different
                  locations.
                </p>

                <Link
                  to="/properties.html?purpose=buy"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#173D35] mt-5 hover:text-[#A48658] transition-colors"
                >
                  Explore Properties <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            {/* Rent */}
            <div className="bg-white rounded-xl overflow-hidden border border-[#173D35]/10 group">
              <div className="h-52 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85"
                  alt="Comfortable modern living room in a rental property"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold text-[#173D35]">
                  Rent a Property
                </h3>

                <p className="text-gray-600 text-sm leading-7 mt-3">
                  Discover residential and commercial spaces available
                  for rent, with options to suit different needs and
                  preferences.
                </p>

                <Link
                  to="/properties.html?purpose=rent"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#173D35] mt-5 hover:text-[#A48658] transition-colors"
                >
                  Find a Rental <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            {/* List */}
            <div className="bg-white rounded-xl overflow-hidden border border-[#173D35]/10 group">
              <div className="h-52 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85"
                  alt="Beautiful contemporary property for a potential listing"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold text-[#173D35]">
                  List Your Property
                </h3>

                <p className="text-gray-600 text-sm leading-7 mt-3">
                  Give your property visibility on our marketplace
                  and connect with people interested in buying or
                  renting.
                </p>

                <Link
                  to="/list-property.html"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#173D35] mt-5 hover:text-[#A48658] transition-colors"
                >
                  List Your Property <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            {/* Investment */}
            <div className="bg-white rounded-xl overflow-hidden border border-[#173D35]/10 group">
              <div className="h-52 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=85"
                  alt="Modern commercial and residential buildings"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold text-[#173D35]">
                  Investment Opportunities
                </h3>

                <p className="text-gray-600 text-sm leading-7 mt-3">
                  Explore property opportunities that may align with
                  your ownership plans and long-term real estate
                  interests.
                </p>

                <Link
                  to="/properties.html"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#173D35] mt-5 hover:text-[#A48658] transition-colors"
                >
                  View Opportunities <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="bg-[#F7F4EC] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A48658]">
              Our Process
            </span>

            <h2 className="mt-4 text-3xl font-semibold leading-tight text-[#173D35] sm:text-4xl">
              How EstateSpace Works
            </h2>

            <p className="mt-5 text-sm leading-7 text-[#686D68] sm:text-base">
              From discovering a property to arranging a viewing, we make the
              process clearer and more organised for everyone involved.
            </p>
          </div>

          {/* Process Steps */}
          <div className="relative mt-14 lg:mt-16">
            <div className="absolute bottom-10 left-7 top-7 w-px bg-[#D8D2C5] md:hidden" />

            <div className="absolute left-[12.5%] right-[12.5%] top-7 hidden h-px bg-[#D8D2C5] md:block" />

            <div className="grid grid-cols-1 gap-9 md:grid-cols-4 md:gap-5">
              {[
                {
                  number: "01",
                  title: "Explore or Submit a Property",
                  description:
                    "Browse available properties as a buyer or renter, or submit your property details if you want to list with EstateSpace.",
                },
                {
                  number: "02",
                  title: "Listing Review",
                  description:
                    "We review the submitted property information before publication to help keep listings clear and organised.",
                },
                {
                  number: "03",
                  title: "Make an Enquiry",
                  description:
                    "Found a property that interests you? Contact our team to ask questions and arrange a property viewing.",
                },
                {
                  number: "04",
                  title: "Move Towards a Transaction",
                  description:
                    "We help coordinate communication and viewing arrangements as interested parties work towards their own agreements.",
                },
              ].map((step) => (
                <div
                  key={step.number}
                  className="relative z-10 flex items-start gap-5 md:flex-col md:items-center md:gap-6 md:text-center"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#C5A77A] bg-[#173D35] text-sm font-semibold tracking-wider text-white shadow-sm">
                    {step.number}
                  </div>

                  <div className="pt-1 md:pt-0">
                    <h3 className="text-lg font-semibold leading-snug text-[#173D35]">
                      {step.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-[#686D68]">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="bg-[#173D35] px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#C5A77A]">
            Your Next Move Starts Here
          </p>

          <h2 className="mx-auto max-w-3xl text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
            Find the Right Property. Create Your Next Opportunity.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
            Whether you're looking for a place to call home or ready to list a
            property, EstateSpace helps connect you with the opportunities that
            matter.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to="/properties.html"
              className="inline-flex w-full items-center justify-center rounded-md bg-[#C5A77A] px-7 py-3.5 text-sm font-semibold text-[#173D35] transition hover:bg-[#D6BA91] sm:w-auto"
            >
              Explore Properties
            </Link>

            <Link
              to="/list-property.html"
              className="inline-flex w-full items-center justify-center rounded-md border border-white/60 px-7 py-3.5 text-sm font-semibold !text-white transition-colors duration-300 hover:!bg-white hover:!text-[#173D35] sm:w-auto"
            >
              List Your Property
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default About;