


import { useState } from "react";

function PropertyListingSearch({
  searchDraft,
  setSearchDraft,
  onSearch,
}) {
  const [searchApplied, setSearchApplied] = useState(false);

  const updateSearch = (name, value) => {
    setSearchDraft((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSearchApplied(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    onSearch();
    setSearchApplied(true);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-[#173D35]/10 shadow-sm p-5 sm:p-7 lg:p-8"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">

        {/* Location */}
        <div>
          <label className="block text-sm font-semibold text-[#292B29] mb-2">
            Location
          </label>

          <input
            type="text"
            value={searchDraft.city}
            onChange={(event) =>
              updateSearch("city", event.target.value)
            }
            placeholder="Enter city or area"
            className="w-full h-12 px-4 border border-[#173D35]/15 bg-[#F7F4EC]/50 text-sm outline-none focus:border-[#173D35] transition-colors"
          />
        </div>

        {/* Purpose */}
        <div>
          <label className="block text-sm font-semibold text-[#292B29] mb-2">
            Looking For
          </label>

          <select
            value={searchDraft.purpose}
            onChange={(event) =>
              updateSearch("purpose", event.target.value)
            }
            className="w-full h-12 px-4 border border-[#173D35]/15 bg-[#F7F4EC]/50 text-sm outline-none focus:border-[#173D35] transition-colors"
          >
            <option value="">Buy or Rent</option>
            <option value="buy">Buy</option>
            <option value="rent">Rent</option>
          </select>
        </div>

        {/* Property Type */}
        <div>
          <label className="block text-sm font-semibold text-[#292B29] mb-2">
            Property Type
          </label>

          <select
            value={searchDraft.propertyType}
            onChange={(event) =>
              updateSearch("propertyType", event.target.value)
            }
            className="w-full h-12 px-4 border border-[#173D35]/15 bg-[#F7F4EC]/50 text-sm outline-none focus:border-[#173D35] transition-colors"
          >
            <option value="">All Types</option>
            <option value="house">House</option>
            <option value="apartment">Apartment</option>
            <option value="duplex">Duplex</option>
            <option value="mansion">Mansion</option>
            <option value="bungalow">Bungalow</option>
            <option value="land">Land</option>
            <option value="commercial">Commercial</option>
          </select>
        </div>

        {/* Minimum Price */}
        <div>
          <label className="block text-sm font-semibold text-[#292B29] mb-2">
            Min. Price
          </label>

          <input
            type="number"
            min="0"
            value={searchDraft.minPrice}
            onChange={(event) =>
              updateSearch("minPrice", event.target.value)
            }
            placeholder="₦ Minimum"
            className="w-full h-12 px-4 border border-[#173D35]/15 bg-[#F7F4EC]/50 text-sm outline-none focus:border-[#173D35] transition-colors"
          />
        </div>

        {/* Maximum Price */}
        <div>
          <label className="block text-sm font-semibold text-[#292B29] mb-2">
            Max. Price
          </label>

          <input
            type="number"
            min="0"
            value={searchDraft.maxPrice}
            onChange={(event) =>
              updateSearch("maxPrice", event.target.value)
            }
            placeholder="₦ Maximum"
            className="w-full h-12 px-4 border border-[#173D35]/15 bg-[#F7F4EC]/50 text-sm outline-none focus:border-[#173D35] transition-colors"
          />
        </div>

      </div>

      {/* Search Button */}
      <div className="flex flex-col items-end mt-5">

        <button
          type="submit"
          className="w-full sm:w-auto min-w-[190px] inline-flex items-center justify-center gap-3 bg-[#173D35] text-white px-8 py-3 text-sm font-semibold hover:bg-[#245448] active:scale-[0.97] active:bg-[#102D27] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A77A] transition-all duration-200"
        >
          {searchApplied ? "Search Applied ✓" : "Search Properties"}

          {!searchApplied && (
            <span aria-hidden="true">→</span>
          )}
        </button>

        {searchApplied && (
          <p
            role="status"
            className="mt-3 text-xs text-[#173D35]"
          >
            Your search has been applied. Matching properties are shown below.
          </p>
        )}

      </div>
    </form>
  );
}

export default PropertyListingSearch;
