


function PropertyOverview({ property }) {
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

  const details = [
    { label: "Property Type", value: property.propertyType },

    ...(property.propertyType === "commercial"
      ? [
          {
            label: "Offices",
            value: property.officeCount > 0 ? property.officeCount : null,
          },
          {
            label: "Retail Units",
            value: property.retailUnits > 0 ? property.retailUnits : null,
          },
        ]
      : property.propertyType === "land"
        ? []
        : [
            {
              label: "Bedrooms",
              value: property.bedrooms > 0 ? property.bedrooms : null,
            },
            {
              label: "Bathrooms",
              value: property.bathrooms > 0 ? property.bathrooms : null,
            },
          ]),

    {
      label: "Property Size",
      value:
        property.size > 0
          ? `${property.size.toLocaleString("en-NG")} sqm`
          : null,
    },

    ...(property.propertyType !== "land" && property.furnishing
      ? [{ label: "Furnishing", value: property.furnishing }]
      : []),
  ];

  return (
    <section className="bg-white border border-[#173D35]/10 p-5 sm:p-8">

      {/* Property Introduction */}
      <div className="pb-7 border-b border-[#173D35]/10">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span className="bg-[#173D35]/10 text-[#173D35] px-4 py-2 text-xs font-semibold uppercase tracking-wider">
            {property.purpose === "buy" ? "For Sale" : "For Rent"}
          </span>

          <span className="text-sm text-[#292B29]/60 capitalize">
            {property.propertyType}
          </span>
        </div>

        <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-[#173D35]">
          {property.name}
        </h1>

        <p className="text-sm sm:text-base text-[#292B29]/65 mt-3">
          {property.location}
        </p>

        <p className="text-2xl sm:text-3xl font-semibold text-[#292B29] mt-6">
          {formatPrice(property.price)}
          {priceSuffix && (
            <span className="text-sm font-normal text-[#292B29]/60">
              {priceSuffix}
            </span>
          )}
        </p>
      </div>

      {/* Property Overview */}
      <div className="pt-7">
        <h2 className="font-heading text-2xl text-[#173D35] mb-6">
          Property Overview
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
          {details.map((detail) => {
            if (!detail.value) return null;

            return (
              <div
                key={detail.label}
                className="border-t border-[#173D35]/15 pt-4"
              >
                <p className="text-xs text-[#292B29]/60 mb-2">
                  {detail.label}
                </p>

                <p className="text-sm sm:text-base font-semibold text-[#292B29] capitalize">
                  {detail.value}
                </p>
              </div>
            );
          })}
        </div>
      </div>

    </section>
  );
}

export default PropertyOverview;
