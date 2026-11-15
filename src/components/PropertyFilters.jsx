

function PropertyFilters({ filters, setFilters, onClear }) {
  const updateFilter = (name, value) => {
    setFilters((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const togglePropertyType = (type) => {
    setFilters((previous) => ({
      ...previous,
      propertyTypes: previous.propertyTypes.includes(type)
        ? previous.propertyTypes.filter((item) => item !== type)
        : [...previous.propertyTypes, type],
    }));
  };

  return (
    <aside className="bg-white border border-[#173D35]/10 p-5 sm:p-6">
      {/* Filter Heading */}
      <div className="flex items-center justify-between border-b border-[#173D35]/10 pb-5">
        <h2 className="font-heading text-xl text-[#173D35]">
          Filters
        </h2>

        <button
          type="button"
          onClick={onClear}
          className="text-xs font-semibold text-[#173D35] underline underline-offset-4 hover:text-[#C5A77A]"
        >
          Clear all
        </button>
      </div>

      {/* Location */}
      <div className="py-5 border-b border-[#173D35]/10">
        <h3 className="text-sm font-semibold text-[#292B29] mb-3">
          Location
        </h3>

        <select
          value={filters.state}
          onChange={(event) => updateFilter("state", event.target.value)}
          className="w-full h-11 px-3 border border-[#173D35]/15 bg-[#F7F4EC]/50 text-sm outline-none focus:border-[#173D35]"
        >
          <option value="">All States</option>
          <option value="Lagos">Lagos</option>
          <option value="FCT">Abuja (FCT)</option>
          <option value="Oyo">Oyo</option>
          <option value="Rivers">Rivers</option>
          <option value="Ogun">Ogun</option>
          <option value="Enugu">Enugu</option>
          <option value="Anambra">Anambra</option>
        </select>

        <input
          type="text"
          value={filters.city}
          onChange={(event) => updateFilter("city", event.target.value)}
          placeholder="Enter city or neighbourhood"
          className="w-full h-11 px-3 mt-3 border border-[#173D35]/15 bg-[#F7F4EC]/50 text-sm outline-none focus:border-[#173D35]"
        />
      </div>

      {/* Purpose */}
      <div className="py-5 border-b border-[#173D35]/10">
        <h3 className="text-sm font-semibold text-[#292B29] mb-3">
          Property Purpose
        </h3>

        <div className="flex flex-col gap-3 text-sm text-[#292B29]/80">
          {[
            { label: "For Sale", value: "buy" },
            { label: "For Rent", value: "rent" },
          ].map((option) => (
            <label key={option.value} className="flex items-center gap-3">
              <input
                type="radio"
                name="property-purpose"
                checked={filters.purpose === option.value}
                onChange={() => updateFilter("purpose", option.value)}
                className="accent-[#173D35]"
              />
              {option.label}
            </label>
          ))}
        </div>
      </div>

      {/* Property Type */}
      <div className="py-5 border-b border-[#173D35]/10">
        <h3 className="text-sm font-semibold text-[#292B29] mb-3">
          Property Type
        </h3>

        <div className="grid grid-cols-2 gap-3 text-sm text-[#292B29]/80">
          {[
            "House",
            "Apartment",
            "Duplex",
            "Mansion",
            "Bungalow",
            "Land",
            "Commercial",
          ].map((type) => (
            <label key={type} className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={filters.propertyTypes.includes(type.toLowerCase())}
                onChange={() => togglePropertyType(type.toLowerCase())}
                className="accent-[#173D35]"
              />
              {type}
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="py-5 border-b border-[#173D35]/10">
        <h3 className="text-sm font-semibold text-[#292B29] mb-3">
          Price Range
        </h3>

        <div className="grid grid-cols-2 gap-3">
          <input
            type="number"
            min="0"
            value={filters.minPrice}
            onChange={(event) => updateFilter("minPrice", event.target.value)}
            placeholder="₦ Minimum"
            className="w-full min-w-0 h-11 px-2 border border-[#173D35]/15 bg-[#F7F4EC]/50 text-sm outline-none focus:border-[#173D35]"
          />

          <input
            type="number"
            min="0"
            value={filters.maxPrice}
            onChange={(event) => updateFilter("maxPrice", event.target.value)}
            placeholder="₦ Maximum"
            className="w-full min-w-0 h-11 px-2 border border-[#173D35]/15 bg-[#F7F4EC]/50 text-sm outline-none focus:border-[#173D35]"
          />
        </div>
      </div>

      {/* Bedrooms */}
      <div className="py-5 border-b border-[#173D35]/10">
        <h3 className="text-sm font-semibold text-[#292B29] mb-3">
          Bedrooms
        </h3>

        <select
          value={filters.minBedrooms}
          onChange={(event) => updateFilter("minBedrooms", event.target.value)}
          className="w-full h-11 px-3 border border-[#173D35]/15 bg-[#F7F4EC]/50 text-sm outline-none focus:border-[#173D35]"
        >
          <option value="">Any Bedrooms</option>
          {[1, 2, 3, 4, 5, 8, 10, 15].map((number) => (
            <option key={number} value={number}>
              {number}+ {number === 1 ? "Bedroom" : "Bedrooms"}
            </option>
          ))}
        </select>
      </div>

      {/* Bathrooms */}
      <div className="py-5 border-b border-[#173D35]/10">
        <h3 className="text-sm font-semibold text-[#292B29] mb-3">
          Bathrooms
        </h3>

        <select
          value={filters.minBathrooms}
          onChange={(event) => updateFilter("minBathrooms", event.target.value)}
          className="w-full h-11 px-3 border border-[#173D35]/15 bg-[#F7F4EC]/50 text-sm outline-none focus:border-[#173D35]"
        >
          <option value="">Any Bathrooms</option>
          {[1, 2, 3, 4, 5, 10].map((number) => (
            <option key={number} value={number}>
              {number}+ {number === 1 ? "Bathroom" : "Bathrooms"}
            </option>
          ))}
        </select>
      </div>

      {/* Property Size */}
      <div className="py-5 border-b border-[#173D35]/10">
        <h3 className="text-sm font-semibold text-[#292B29] mb-3">
          Property Size (sqm)
        </h3>

        <div className="grid grid-cols-2 gap-3">
          <input
            type="number"
            min="0"
            value={filters.minSize}
            onChange={(event) => updateFilter("minSize", event.target.value)}
            placeholder="Min. size"
            className="w-full min-w-0 h-11 px-2 border border-[#173D35]/15 bg-[#F7F4EC]/50 text-sm outline-none focus:border-[#173D35]"
          />

          <input
            type="number"
            min="0"
            value={filters.maxSize}
            onChange={(event) => updateFilter("maxSize", event.target.value)}
            placeholder="Max. size"
            className="w-full min-w-0 h-11 px-2 border border-[#173D35]/15 bg-[#F7F4EC]/50 text-sm outline-none focus:border-[#173D35]"
          />
        </div>
      </div>

      {/* Furnishing */}
      <div className="pt-5">
        <h3 className="text-sm font-semibold text-[#292B29] mb-3">
          Furnishing
        </h3>

        <div className="flex flex-col gap-3 text-sm text-[#292B29]/80">
          {[
            { label: "Furnished", value: "furnished" },
            { label: "Unfurnished", value: "unfurnished" },
          ].map((option) => (
            <label key={option.value} className="flex items-center gap-3">
              <input
                type="radio"
                name="property-furnishing"
                checked={filters.furnishing === option.value}
                onChange={() => updateFilter("furnishing", option.value)}
                className="accent-[#173D35]"
              />
              {option.label}
            </label>
          ))}
        </div>
      </div>
    </aside>
  );
}

export default PropertyFilters;
