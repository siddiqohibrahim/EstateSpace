



import { Link } from "react-router-dom";

import lagosImage from "../assets/locations/lagos.webp";
import abujaImage from "../assets/locations/abuja.webp";
import portHarcourtImage from "../assets/locations/port-harcourt.webp";

const locations = [
  {
    name: "Lagos",
    description: "Explore opportunities across Nigeria's commercial hub.",
    image: lagosImage,
    link: "/properties.html?location=Lagos",
    featured: true,
  },
  {
    name: "Abuja",
    description: "Discover spaces in Nigeria's capital.",
    image: abujaImage,
    link: "/properties.html?location=Abuja",
    imagePosition: "object-[center_70%]",
  },
  {
    name: "Port Harcourt",
    description: "Find your next space in the Garden City.",
    image: portHarcourtImage,
    link: "/properties.html?location=Port%20Harcourt",
    imagePosition: "object-[center_95%]",
  },
];

function ExploreLocations() {
  return (
    <section className="bg-[#F7F4EC] py-5 sm:py-8 lg:py-10">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-10 sm:mb-12">
          <div>
            <p className="text-[#173D35] text-xs font-semibold uppercase tracking-[0.2em] mb-4">
              Explore by location
            </p>

            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-[#292B29] leading-tight">
              <span className="whitespace-nowrap">Find your place</span>
              <br />
              <span className="whitespace-nowrap">in the right city.</span>
            </h2>
          </div>

          <p className="text-[#292B29]/65 text-sm sm:text-base leading-7 max-w-md">
            From vibrant city life to growing neighbourhoods, explore property
            opportunities across some of Nigeria's most recognised cities.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <Link
            to={locations[0].link}
            className="group relative min-h-[340px] sm:min-h-[430px] lg:min-h-[620px] overflow-hidden"
          >
            <img
              src={locations[0].image}
              alt="Aerial view of Victoria Island, Lagos"
              width="1200"
              height="800"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />

            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-9 text-white">
              <p className="text-xs uppercase tracking-[0.2em] mb-3 text-white/80">
                Explore the city
              </p>

              <h3 className="font-heading text-4xl sm:text-5xl mb-3">
                Lagos
              </h3>

              <p className="text-sm text-white/85 mb-5 max-w-sm">
                Explore opportunities across Nigeria's commercial hub.
              </p>

              <span className="inline-flex items-center gap-3 text-sm font-semibold border-b border-white/70 pb-2">
                Explore Properties
                <span aria-hidden="true">→</span>
              </span>
            </div>
          </Link>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5 lg:min-h-[700px]">
            {locations.slice(1).map((location) => (
              <Link
                key={location.name}
                to={location.link}
                className="group relative min-h-[280px] sm:min-h-[300px] lg:min-h-0 lg:flex-1 overflow-hidden"
              >
                <img
                  src={location.image}
                  alt={
                    location.name === "Abuja"
                      ? "Aso Rock in Abuja"
                      : "Port Harcourt Tower"
                  }
                  width="1200"
                  height="800"
                  loading="lazy"
                  decoding="async"
                  className={`absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105 ${location.imagePosition}`}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-7 text-white">
                  <p className="text-xs uppercase tracking-[0.2em] mb-2 text-white/80">
                    Explore the city
                  </p>

                  <h3 className="font-heading text-3xl sm:text-4xl mb-2">
                    {location.name}
                  </h3>

                  <p className="text-sm text-white/85 mb-4">
                    {location.description}
                  </p>

                  <span className="inline-flex items-center gap-3 text-sm font-semibold border-b border-white/70 pb-2">
                    Explore Properties
                    <span aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ExploreLocations;
