
import { useState } from "react";
import { Link } from "react-router-dom";
import { useProperties } from "../context/PropertiesContext";

function Rent() {
  const { properties, loading, error } = useProperties();

  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("all");
  const [propertyType, setPropertyType] = useState("all");
  const [bedrooms, setBedrooms] = useState("all");

  const rentalProperties = properties.filter(
    (property) => property.purpose === "rent"
  );

  const filteredProperties = rentalProperties.filter((property) => {
    const matchesSearch =
      property.name.toLowerCase().includes(search.toLowerCase()) ||
      property.location.toLowerCase().includes(search.toLowerCase());

    const matchesLocation =
      location === "all" || property.state === location;

    const matchesType =
      propertyType === "all" || property.propertyType === propertyType;

    const matchesBedrooms =
      bedrooms === "all" ||
      property.bedrooms >= Number(bedrooms);

    return (
      matchesSearch &&
      matchesLocation &&
      matchesType &&
      matchesBedrooms
    );
  });

  const formatPrice = (price) =>
    `₦${new Intl.NumberFormat("en-NG").format(price)}`;

  const getCoverImage = (property) =>
    property.images?.cover || property.image || "";

  const getRentalPeriod = (property) => {
    if (property.rentalPeriod === "monthly") return "/ month";
    if (property.rentalPeriod === "yearly") return "/ year";
    return "";
  };

  return (
    <main className="min-h-screen bg-[#F8F8F5]">

      {/* Hero */}
      <section className="bg-[#173D35] px-5 sm:px-8 lg:px-12 py-20 sm:py-28">
        <div className="max-w-[1280px] mx-auto">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D1B58A]">
            Find your next space
          </p>

          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-semibold text-white mt-4 max-w-3xl leading-tight">
            Find a Place That Feels Like Home.
          </h1>

          <p className="text-sm sm:text-base text-white/75 mt-5 max-w-2xl leading-7">
            Explore available rental properties across different
            locations, styles and price ranges. Find a space that
            suits your lifestyle and everyday needs.
          </p>

          <a
            href="#rent-listings"
            className="inline-flex items-center gap-3 mt-8 bg-[#C5A77A] text-[#173D35] px-7 py-4 text-sm font-semibold hover:bg-[#D8BD94] transition-colors"
          >
            Explore Properties <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      {/* Property Listings */}
      <section
        id="rent-listings"
        className="px-5 sm:px-8 lg:px-12 py-16 sm:py-20"
      >
        <div className="max-w-[1280px] mx-auto">

          <div className="mb-9">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A48658]">
              Available for rent
            </p>

            <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-[#173D35] mt-2">
              Properties for Rent
            </h2>

            <p className="text-sm text-[#666D66] mt-3">
              Explore available rental spaces and find one that suits your needs.
            </p>
          </div>

          {/* Filters */}
          <div className="bg-white border border-[#E8E8E2] p-5 sm:p-6 mb-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

              <div>
                <label className="block text-xs font-semibold text-[#555B56] mb-2">
                  Search
                </label>
                <input
                  type="text"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Property name or location"
                  className="w-full border border-[#DDDFD8] px-4 py-3 text-sm outline-none focus:border-[#173D35]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#555B56] mb-2">
                  State
                </label>
                <select
                  value={location}
                  onChange={(event) => setLocation(event.target.value)}
                  className="w-full border border-[#DDDFD8] px-4 py-3 text-sm bg-white outline-none focus:border-[#173D35]"
                >
                  <option value="all">All Locations</option>
                  {[...new Set(rentalProperties.map((property) => property.state))].map((state) => (
                    <option key={state} value={state}>{state}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#555B56] mb-2">
                  Property Type
                </label>
                <select
                  value={propertyType}
                  onChange={(event) => setPropertyType(event.target.value)}
                  className="w-full border border-[#DDDFD8] px-4 py-3 text-sm bg-white outline-none focus:border-[#173D35]"
                >
                  <option value="all">All Property Types</option>
                  {[...new Set(rentalProperties.map((property) => property.propertyType))].map((type) => (
                    <option key={type} value={type}>
                      {type.charAt(0).toUpperCase() + type.slice(1)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#555B56] mb-2">
                  Bedrooms
                </label>
                <select
                  value={bedrooms}
                  onChange={(event) => setBedrooms(event.target.value)}
                  className="w-full border border-[#DDDFD8] px-4 py-3 text-sm bg-white outline-none focus:border-[#173D35]"
                >
                  <option value="all">Any Number</option>
                  <option value="2">2+ Bedrooms</option>
                  <option value="3">3+ Bedrooms</option>
                  <option value="4">4+ Bedrooms</option>
                  <option value="5">5+ Bedrooms</option>
                </select>
              </div>

            </div>
          </div>

          {/* Results Heading */}
          <div className="flex items-center justify-between gap-4 mb-6">
            <p className="text-sm text-[#666D66]">
              <span className="font-semibold text-[#173D35]">
                {filteredProperties.length}
              </span>{" "}
              {filteredProperties.length === 1 ? "property" : "properties"} found
            </p>
          </div>

          {error && (
            <p className="text-sm text-amber-700 mb-4">
              Some published listings could not be loaded. Showing available properties.
            </p>
          )}

          {/* Property Cards */}
          {filteredProperties.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">

              {filteredProperties.map((property) => (
                <article
                  key={property.id}
                  className="group bg-white border border-[#EAEAE5] overflow-hidden"
                >
                  <Link
                    to={`/properties/${property.slug}`}
                    className="relative block h-[240px] sm:h-[230px] overflow-hidden"
                  >
                    <img
                      src={getCoverImage(property)}
                      alt={property.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    <span className="absolute top-4 left-4 bg-[#173D35] text-white text-[10px] font-semibold uppercase tracking-wider px-3 py-2">
                      For Rent
                    </span>
                  </Link>

                  <div className="p-5">
                    <p className="text-xs text-[#777D77]">
                      {property.location}
                    </p>

                    <h3 className="font-heading text-xl font-semibold text-[#173D35] mt-2">
                      {property.name}
                    </h3>

                    <p className="text-lg font-semibold text-[#173D35] mt-3">
                      {formatPrice(property.price)}
                      {getRentalPeriod(property) && (
                        <span className="text-xs font-normal text-[#777D77]">
                          {" "}{getRentalPeriod(property)}
                        </span>
                      )}
                    </p>

                    <div className="flex flex-wrap gap-4 border-t border-[#E8E8E2] mt-4 pt-4 text-xs text-[#666D66]">
                      {property.bedrooms > 0 && (
                        <span>{property.bedrooms} Bedrooms</span>
                      )}

                      {property.bathrooms > 0 && (
                        <span>{property.bathrooms} Bathrooms</span>
                      )}

                      {property.size > 0 && (
                        <span>{property.size.toLocaleString("en-NG")} sqm</span>
                      )}
                    </div>

                    <Link
                      to={`/properties/${property.slug}`}
                      className="inline-flex items-center gap-2 mt-5 text-sm font-semibold text-[#173D35] hover:text-[#A48658] transition-colors"
                    >
                      View Property <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </article>
              ))}

            </div>
          ) : loading ? (
            <p className="text-sm text-[#666D66] py-10">
              Loading properties...
            </p>
          ) : (
            <div className="bg-white border border-[#E8E8E2] text-center py-16 px-5">
              <h3 className="font-heading text-2xl font-semibold text-[#173D35]">
                No properties found
              </h3>
              <p className="text-sm text-[#666D66] mt-3">
                Try adjusting your search or filters to see more properties.
              </p>
              <button
                onClick={() => {
                  setSearch("");
                  setLocation("all");
                  setPropertyType("all");
                  setBedrooms("all");
                }}
                className="mt-6 text-sm font-semibold text-[#173D35] underline underline-offset-4"
              >
                Clear Filters
              </button>
            </div>
          )}

        </div>
      </section>

    </main>
  );
}

export default Rent;

