




import { Link } from "react-router-dom";

function PropertyCard({ property }) {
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

  const structuredImages =
    property.images && !Array.isArray(property.images);

  const coverImage = structuredImages
    ? property.images.cover
    : property.image;

  const photoCount = structuredImages
    ? property.images.gallery?.length || 0
    : property.images?.length || 1;

  return (
    <article className="group bg-white border border-[#173D35]/10 overflow-hidden">
      <Link
        to={`/properties/${property.slug}`}
        className="relative block overflow-hidden aspect-[4/3]"
      >
        <img
          src={coverImage}
          alt={`${property.name} - Cover`}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <span className="absolute top-4 left-4 bg-[#173D35] text-white px-3 py-1.5 text-xs font-semibold uppercase tracking-wide">
          {property.purpose === "buy" ? "For Sale" : "For Rent"}
        </span>

        <span className="absolute top-4 right-4 bg-white/95 text-[#173D35] px-3 py-1.5 text-xs font-semibold">
          {photoCount} Photos
        </span>
      </Link>

      <div className="p-5">
        <div className="flex items-center justify-between gap-3 mb-3">
          <span className="text-[11px] uppercase tracking-[0.12em] font-semibold text-[#C5A77A]">
            {property.propertyType}
          </span>
        </div>

        <h3 className="font-heading text-xl text-[#173D35] mb-1">
          {property.name}
        </h3>

        <p className="text-sm text-[#292B29]/65 mb-4">
          {property.location}
        </p>

        <p className="text-xl font-semibold text-[#173D35] mb-4">
          {formatPrice(property.price)}
          <span className="text-xs font-normal text-[#292B29]/60">
            {priceSuffix}
          </span>
        </p>

        <div className="flex items-center gap-4 flex-wrap border-t border-[#173D35]/10 pt-4 text-xs text-[#292B29]/75">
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
                <span>{property.bedrooms} Beds</span>
              )}

              {property.bathrooms > 0 && (
                <span>{property.bathrooms} Baths</span>
              )}
            </>
          )}

          {property.size > 0 && (
            <span>
              {property.size.toLocaleString("en-NG")} sqm
            </span>
          )}
        </div>

        <Link
          to={`/properties/${property.slug}`}
          className="inline-flex items-center gap-2 mt-5 text-sm font-semibold text-[#173D35] hover:text-[#C5A77A] transition-colors"
        >
          View Property
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}

export default PropertyCard;
