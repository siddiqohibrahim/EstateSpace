
import PropertyDescription from "../components/PropertyDescription";
import PropertyOverview from "../components/PropertyOverview";
import PropertyGallery from "../components/PropertyGallery";
import PropertyEnquiry from "../components/PropertyEnquiry";
import { Link, useParams } from "react-router-dom";
import { useProperties } from "../context/PropertiesContext";

function PropertyDetails() {
  const { slug } = useParams();
  const { properties, loading, error } = useProperties();

  const property = properties.find(
    (item) => item.slug === slug
  );

  if (loading && !property) {
    return (
      <main className="min-h-screen bg-[#F7F4EC] flex items-center justify-center px-5">
        <p className="text-[#292B29]/70">
          Loading property details...
        </p>
      </main>
    );
  }

  if (!property) {
    return (
      <main className="min-h-screen bg-[#F7F4EC] flex flex-col items-center justify-center px-5 text-center">
        <h1 className="font-heading text-3xl sm:text-4xl text-[#173D35]">
          Property Not Found
        </h1>

        <p className="text-[#292B29]/70 mt-4">
          {error
            ? "We couldn't load the property details. Please try again later."
            : "Sorry, we couldn't find the property you're looking for."}
        </p>

        <Link
          to="/properties.html"
          className="mt-6 bg-[#173D35] text-white px-7 py-3 text-sm font-semibold hover:bg-[#245448] transition-colors"
        >
          Explore Properties
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F7F4EC]">
      <section className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16">

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8 lg:gap-10 items-start">

          {/* Main Property Information */}
          <div className="space-y-8 min-w-0">
            <PropertyOverview property={property} />

            <PropertyDescription property={property} />

            <PropertyGallery property={property} />
          </div>

          {/* Property Enquiry Panel */}
          <div className="lg:sticky lg:top-8">
            <PropertyEnquiry property={property} />
          </div>

        </div>

      </section>
    </main>
  );
}

export default PropertyDetails;

