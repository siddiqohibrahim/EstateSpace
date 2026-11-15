
function PropertyDescription({ property }) {
  return (
    <section className="bg-white border border-[#173D35]/10 p-5 sm:p-7">
      {/* Description */}
      <div>
        <h2 className="font-heading text-2xl text-[#173D35]">
          About This Property
        </h2>

        <p className="text-sm sm:text-base text-[#292B29]/75 leading-8 mt-5">
          {property.description}
        </p>
      </div>

      {/* Features */}
      {property.features?.length > 0 && (
        <div className="mt-9 pt-7 border-t border-[#173D35]/10">
          <h3 className="font-heading text-xl text-[#173D35]">
            Key Features & Amenities
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
            {property.features.map((feature, index) => (
              <div
                key={`${feature}-${index}`}
                className="flex items-center gap-3"
              >
                <span className="w-2 h-2 bg-[#C5A77A] shrink-0" />

                <p className="text-sm text-[#292B29]/80">
                  {feature}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

export default PropertyDescription;
