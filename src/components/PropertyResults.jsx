


import { useState } from "react";
import { useProperties } from "../context/PropertiesContext";
import PropertyCard from "./PropertyCard";

function PropertyResults({ filters }) {
  const { properties, loading, error } = useProperties();
  const [sortBy, setSortBy] = useState("newest");

  const filteredProperties = properties.filter((property) => {
    const matchesState =
      !filters.state || property.state === filters.state;

    const matchesCity =
      !filters.city ||
      property.city.toLowerCase().includes(filters.city.toLowerCase()) ||
      property.location.toLowerCase().includes(filters.city.toLowerCase());

    const matchesPurpose =
      !filters.purpose || property.purpose === filters.purpose;

    const matchesType =
      filters.propertyTypes.length === 0 ||
      filters.propertyTypes.includes(property.propertyType);

    const matchesMinPrice =
      !filters.minPrice || property.price >= Number(filters.minPrice);

    const matchesMaxPrice =
      !filters.maxPrice || property.price <= Number(filters.maxPrice);

    const matchesBedrooms =
      !filters.minBedrooms ||
      property.bedrooms >= Number(filters.minBedrooms);

    const matchesBathrooms =
      !filters.minBathrooms ||
      property.bathrooms >= Number(filters.minBathrooms);

    const matchesMinSize =
      !filters.minSize || property.size >= Number(filters.minSize);

    const matchesMaxSize =
      !filters.maxSize || property.size <= Number(filters.maxSize);

    const matchesFurnishing =
      !filters.furnishing || property.furnishing === filters.furnishing;

    return (
      matchesState &&
      matchesCity &&
      matchesPurpose &&
      matchesType &&
      matchesMinPrice &&
      matchesMaxPrice &&
      matchesBedrooms &&
      matchesBathrooms &&
      matchesMinSize &&
      matchesMaxSize &&
      matchesFurnishing
    );
  });

  const sortedProperties = [...filteredProperties].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price;

      case "price-high":
        return b.price - a.price;

      case "size":
        return b.size - a.size;

      case "bedrooms":
        return b.bedrooms - a.bedrooms;

      default: {
        const dateA = new Date(a.publishedAt || a.createdAt || 0).getTime();
        const dateB = new Date(b.publishedAt || b.createdAt || 0).getTime();

        return dateB - dateA;
      }
    }
  });

  return (
    <section className="min-w-0">
      {/* Results Heading */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h2 className="font-heading text-2xl sm:text-3xl text-[#173D35]">
            Available Properties
          </h2>

          <p className="text-sm text-[#292B29]/65 mt-2">
            Showing {sortedProperties.length} of {properties.length} properties
          </p>
        </div>

        {/* Sorting */}
        <div className="flex items-center gap-3">
          <label
            htmlFor="property-sort"
            className="text-sm text-[#292B29]/70 whitespace-nowrap"
          >
            Sort by:
          </label>

          <select
            id="property-sort"
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
            className="h-11 px-3 border border-[#173D35]/15 bg-white text-sm text-[#292B29] outline-none focus:border-[#173D35]"
          >
            <option value="newest">Newest First</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="size">Largest Property Size</option>
            <option value="bedrooms">Most Bedrooms</option>
          </select>
        </div>
      </div>

      {error && (
        <p className="text-sm text-amber-700 mb-4">
          Some published listings could not be loaded. Showing available properties.
        </p>
      )}

      {/* Property Cards */}
      {sortedProperties.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-6">
          {sortedProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      ) : loading ? (
        <p className="text-sm text-[#292B29]/65 py-10">
          Loading properties...
        </p>
      ) : (
        <div className="bg-white border border-[#173D35]/10 px-6 py-14 text-center">
          <h3 className="font-heading text-2xl text-[#173D35]">
            No properties found
          </h3>

          <p className="text-sm text-[#292B29]/65 mt-3">
            Try adjusting your filters to explore more properties.
          </p>
        </div>
      )}
    </section>
  );
}

export default PropertyResults;
