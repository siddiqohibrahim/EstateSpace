
import { Link } from "react-router-dom";
import { useProperties } from "../context/PropertiesContext";

function FeaturedProperties() {
  const { properties } = useProperties();

  const featured = properties[0];

  const otherProperties = properties.slice(1, 4);

  const formatPrice = (price) =>
    `₦${new Intl.NumberFormat("en-NG").format(price)}`;

  const getPriceSuffix = (property) => {
    if (property.purpose !== "rent") return "";

    if (property.rentalPeriod === "monthly") return " / month";

    if (property.rentalPeriod === "yearly") return " / year";

    return "";
  };

  const getCoverImage = (property) =>
    (Array.isArray(property.images)
      ? property.images[0]
      : property.images?.cover) || property.image;

  const renderPropertyDetails = (property, featuredSize = false) => (
    <div
      className={`flex flex-wrap ${
        featuredSize ? "gap-5 mt-4 pt-4" : "gap-4 mt-3"
      } text-xs text-[#666D66] ${
        featuredSize ? "border-t border-[#E5E7E2]" : ""
      }`}
    >
      {property.propertyType === "commercial" ? (
        <>
          {property.officeCount > 0 && (
            <span>{property.officeCount} Offices</span>
          )}

          {property.retailUnits > 0 && (
            <span>{property.retailUnits} Retail Units</span>
          )}
        </>
      ) : property.propertyType === "land" ? null : (
        <>
          {property.bedrooms > 0 && (
            <span>
              {property.bedrooms} {featuredSize ? "Bedrooms" : "Beds"}
            </span>
          )}

          {property.bathrooms > 0 && (
            <span>
              {property.bathrooms} {featuredSize ? "Bathrooms" : "Baths"}
            </span>
          )}
        </>
      )}

      {property.size > 0 && (
        <span>{property.size.toLocaleString("en-NG")} sqm</span>
      )}
    </div>
  );

  return (
    <section className="bg-white px-5 sm:px-8 lg:px-12 py-16 sm:py-20 lg:py-24">
      <div className="max-w-[1280px] mx-auto">

        {/* Section Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A48658]">
              Explore our collection
            </p>

            <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-[#173D35] mt-2">
              Featured Properties
            </h2>

            <p className="text-sm sm:text-base text-[#555B56] mt-3 max-w-xl leading-7">
              Explore a selection of properties across different locations,
              styles and price ranges.
            </p>
          </div>

          <Link
            to="/properties.html"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#173D35] hover:text-[#A48658] transition-colors"
          >
            View All Properties
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>

        {/* Featured Property */}
        {featured && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">

            <article className="group">
              <Link
                to={`/properties/${featured.slug}`}
                className="relative block h-[280px] sm:h-[380px] lg:h-full lg:min-h-[460px] overflow-hidden"
              >
                <img
                  src={getCoverImage(featured)}
                  alt={featured.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <span className="absolute top-4 left-4 bg-[#173D35] text-white text-[10px] font-semibold uppercase tracking-wider px-3 py-2">
                  Featured
                </span>
              </Link>

              <div className="pt-5">
                <p className="text-xs text-[#777D77]">
                  {featured.location}
                </p>

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mt-2">
                  <h3 className="font-heading text-2xl font-semibold text-[#173D35]">
                    {featured.name}
                  </h3>

                  <p className="text-lg font-semibold text-[#173D35]">
                    {formatPrice(featured.price)}
                    <span className="text-xs font-normal">
                      {getPriceSuffix(featured)}
                    </span>
                  </p>
                </div>

                {renderPropertyDetails(featured, true)}
              </div>
            </article>

            {/* Other Properties */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

              {otherProperties.map((property) => (
                <article key={property.id} className="group">
                  <Link
                    to={`/properties/${property.slug}`}
                    className="block h-[220px] sm:h-[190px] lg:h-[210px] overflow-hidden"
                  >
                    <img
                      src={getCoverImage(property)}
                      alt={property.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </Link>

                  <div className="pt-4">
                    <p className="text-xs text-[#777D77]">
                      {property.location}
                    </p>

                    <h3 className="font-heading text-xl font-semibold text-[#173D35] mt-1">
                      {property.name}
                    </h3>

                    <p className="text-base font-semibold text-[#173D35] mt-2">
                      {formatPrice(property.price)}
                      <span className="text-xs font-normal">
                        {getPriceSuffix(property)}
                      </span>
                    </p>

                    {renderPropertyDetails(property)}
                  </div>
                </article>
              ))}

            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default FeaturedProperties;

