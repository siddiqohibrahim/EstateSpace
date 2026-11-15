

import { useState } from "react";
import { useNavigate } from "react-router-dom";

function PropertySearch() {
  const navigate = useNavigate();

  const [search, setSearch] = useState({
    city: "",
    purpose: "",
    propertyType: "",
    priceRange: "",
  });

  const updateSearch = (name, value) => {
    setSearch((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const priceRanges = {
      "1m-5m": { minPrice: 1000000, maxPrice: 5000000 },
      "5m-15m": { minPrice: 5000000, maxPrice: 15000000 },
      "15m-50m": { minPrice: 15000000, maxPrice: 50000000 },
      "50m-100m": { minPrice: 50000000, maxPrice: 100000000 },
      "100m-300m": { minPrice: 100000000, maxPrice: 300000000 },
      "300m-500m": { minPrice: 300000000, maxPrice: 500000000 },
      "500m-1bn": { minPrice: 500000000, maxPrice: 1000000000 },
      "above-1bn": { minPrice: 1000000000, maxPrice: "" },
    };

    const selectedRange = priceRanges[search.priceRange];

    const params = new URLSearchParams();

    if (search.city.trim()) {
      params.set("city", search.city.trim());
    }

    if (search.purpose) {
      params.set("purpose", search.purpose);
    }

    if (search.propertyType) {
      params.set("propertyType", search.propertyType);
    }

    if (selectedRange) {
      params.set("minPrice", selectedRange.minPrice);

      if (selectedRange.maxPrice) {
        params.set("maxPrice", selectedRange.maxPrice);
      }
    }

    navigate(`/properties.html?${params.toString()}`);
  };

  return (
    <section className="bg-[#F7F4EC] px-5 sm:px-8 lg:px-12 py-10 sm:py-14">
      <div className="max-w-[1280px] mx-auto">

        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A48658]">
            Start your search
          </p>

          <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-[#173D35] mt-2">
            Find a property that fits.
          </h2>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white border border-[#173D35]/10 p-4 sm:p-6 shadow-sm"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

            {/* Location */}
            <div>
              <label
                htmlFor="home-search-city"
                className="block text-xs font-semibold text-[#555B56] mb-2"
              >
                Location
              </label>

              <input
                id="home-search-city"
                type="text"
                value={search.city}
                onChange={(event) =>
                  updateSearch("city", event.target.value)
                }
                placeholder="Enter city or area"
                className="w-full h-12 border border-[#D9DDD7] px-3 text-sm text-[#292B29] outline-none focus:border-[#173D35]"
              />
            </div>

            {/* Listing Type */}
            <div>
              <label
                htmlFor="home-search-purpose"
                className="block text-xs font-semibold text-[#555B56] mb-2"
              >
                Looking for
              </label>

              <select
                id="home-search-purpose"
                value={search.purpose}
                onChange={(event) =>
                  updateSearch("purpose", event.target.value)
                }
                className="w-full h-12 border border-[#D9DDD7] px-3 text-sm text-[#292B29] bg-white outline-none focus:border-[#173D35]"
              >
                <option value="">Buy or Rent</option>
                <option value="buy">Buy</option>
                <option value="rent">Rent</option>
              </select>
            </div>

            {/* Property Type */}
            <div>
              <label
                htmlFor="home-search-type"
                className="block text-xs font-semibold text-[#555B56] mb-2"
              >
                Property Type
              </label>

              <select
                id="home-search-type"
                value={search.propertyType}
                onChange={(event) =>
                  updateSearch("propertyType", event.target.value)
                }
                className="w-full h-12 border border-[#D9DDD7] px-3 text-sm text-[#292B29] bg-white outline-none focus:border-[#173D35]"
              >
                <option value="">All Properties</option>
                <option value="house">House</option>
                <option value="apartment">Apartment</option>
                <option value="land">Land</option>
                <option value="commercial">Commercial</option>
              </select>
            </div>

            {/* Price Range */}
            <div>
              <label
                htmlFor="home-search-price"
                className="block text-xs font-semibold text-[#555B56] mb-2"
              >
                Price Range
              </label>

              <select
                id="home-search-price"
                value={search.priceRange}
                onChange={(event) =>
                  updateSearch("priceRange", event.target.value)
                }
                className="w-full h-12 border border-[#D9DDD7] px-3 text-sm text-[#292B29] bg-white outline-none focus:border-[#173D35]"
              >
                <option value="">Any Budget</option>
                <option value="1m-5m">₦1m – ₦5m</option>
                <option value="5m-15m">₦5m – ₦15m</option>
                <option value="15m-50m">₦15m – ₦50m</option>
                <option value="50m-100m">₦50m – ₦100m</option>
                <option value="100m-300m">₦100m – ₦300m</option>
                <option value="300m-500m">₦300m – ₦500m</option>
                <option value="500m-1bn">₦500m – ₦1bn</option>
                <option value="above-1bn">Above ₦1bn</option>
              </select>
            </div>

          </div>

          <div className="mt-5 flex justify-end">
            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#173D35] text-white px-7 py-3.5 text-sm font-semibold hover:bg-[#245448] transition-colors"
            >
              Search Properties
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </form>

      </div>
    </section>
  );
}

export default PropertySearch;
