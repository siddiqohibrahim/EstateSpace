

import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";

import PropertyListingSearch from "../components/PropertyListingSearch";
import PropertyFilters from "../components/PropertyFilters";
import PropertyResults from "../components/PropertyResults";

const initialFilters = {
  state: "",
  city: "",
  purpose: "",
  propertyTypes: [],
  minPrice: "",
  maxPrice: "",
  minBedrooms: "",
  minBathrooms: "",
  minSize: "",
  maxSize: "",
  furnishing: "",
};

const initialSearch = {
  city: "",
  purpose: "",
  propertyType: "",
  minPrice: "",
  maxPrice: "",
};

function Properties() {
  const [searchParams] = useSearchParams();

  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const [filters, setFilters] = useState(() => {
    const propertyType = searchParams.get("propertyType");

    return {
      ...initialFilters,
      city: searchParams.get("city") || "",
      purpose: searchParams.get("purpose") || "",
      propertyTypes: propertyType ? [propertyType] : [],
      minPrice: searchParams.get("minPrice") || "",
      maxPrice: searchParams.get("maxPrice") || "",
    };
  });

  const [searchDraft, setSearchDraft] = useState(() => ({
    city: searchParams.get("city") || "",
    purpose: searchParams.get("purpose") || "",
    propertyType: searchParams.get("propertyType") || "",
    minPrice: searchParams.get("minPrice") || "",
    maxPrice: searchParams.get("maxPrice") || "",
  }));

  useEffect(() => {
  const propertyType = searchParams.get("propertyType");

  const nextSearch = {
    city: searchParams.get("city") || "",
    purpose: searchParams.get("purpose") || "",
    propertyType: propertyType || "",
    minPrice: searchParams.get("minPrice") || "",
    maxPrice: searchParams.get("maxPrice") || "",
  };

  setSearchDraft(nextSearch);

  setFilters((previous) => ({
    ...previous,
    city: nextSearch.city,
    purpose: nextSearch.purpose,
    propertyTypes: propertyType ? [propertyType] : [],
    minPrice: nextSearch.minPrice,
    maxPrice: nextSearch.maxPrice,
  }));
  }, [searchParams]);

  // Keep filters synchronized with URL search parameters.
  useEffect(() => {
    const propertyType = searchParams.get("propertyType") || "";

    setFilters((previous) => ({
      ...previous,
      city: searchParams.get("city") || "",
      purpose: searchParams.get("purpose") || "",
      propertyTypes: propertyType ? [propertyType] : [],
      minPrice: searchParams.get("minPrice") || "",
      maxPrice: searchParams.get("maxPrice") || "",
    }));

    setSearchDraft({
      city: searchParams.get("city") || "",
      purpose: searchParams.get("purpose") || "",
      propertyType,
      minPrice: searchParams.get("minPrice") || "",
      maxPrice: searchParams.get("maxPrice") || "",
    });
  }, [searchParams]);

  const handleSearch = () => {
    setFilters((previous) => ({
      ...previous,
      city: searchDraft.city,
      purpose: searchDraft.purpose,
      propertyTypes: searchDraft.propertyType
        ? [searchDraft.propertyType]
        : [],
      minPrice: searchDraft.minPrice,
      maxPrice: searchDraft.maxPrice,
    }));
  };

  const clearFilters = () => {
    setFilters(initialFilters);
    setSearchDraft(initialSearch);
  };

  return (
    <main className="min-h-screen bg-[#F7F4EC]">
      {/* Page Introduction */}
      <section className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 pt-16 pb-12 sm:pt-20 lg:pt-24">
        <p className="text-sm font-semibold tracking-[0.2em] uppercase text-[#C5A77A]">
          Explore EstateSpace
        </p>

        <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-[#173D35] mt-4">
          Find a property that feels right.
        </h1>

        <p className="text-[#292B29]/75 text-base sm:text-lg leading-relaxed max-w-2xl mt-5">
          Explore properties for sale and rent across Nigeria. From apartments
          and family homes to commercial spaces and land, discover opportunities
          that fit your needs.
        </p>
      </section>

      {/* Property Search */}
      <section className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 pb-10">
        <PropertyListingSearch
          searchDraft={searchDraft}
          setSearchDraft={setSearchDraft}
          onSearch={handleSearch}
        />
      </section>

      {/* Filters and Property Results */}
      <section className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 pb-20">
        {/* Mobile Filter Button */}
        <div className="lg:hidden mb-5">
          <button
            type="button"
            onClick={() => setShowMobileFilters(!showMobileFilters)}
            className="w-full flex items-center justify-between bg-white border border-[#173D35]/15 px-5 py-4 text-sm font-semibold text-[#173D35]"
          >
            <span>
              {showMobileFilters ? "Hide Filters" : "Filter Properties"}
            </span>

            <span className="text-lg">
              {showMobileFilters ? "−" : "+"}
            </span>
          </button>
        </div>

        {/* Mobile Filter Panel */}
        {showMobileFilters && (
          <div className="lg:hidden mb-7">
            <PropertyFilters
              filters={filters}
              setFilters={setFilters}
              onClear={clearFilters}
            />
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-[280px_minmax(0,1fr)] gap-7 lg:gap-8">
          {/* Desktop Filters */}
          <div className="hidden lg:block">
            <PropertyFilters
              filters={filters}
              setFilters={setFilters}
              onClear={clearFilters}
            />
          </div>

          {/* Property Results */}
          <PropertyResults filters={filters} />
        </div>
      </section>
    </main>
  );
}

export default Properties;
