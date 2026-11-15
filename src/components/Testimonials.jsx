
import { useState } from "react";

function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      name: "Amara Okafor",
      location: "Lagos",
      category: "Home Buyer",
      review:
        "Finding a home that matched what I was looking for felt much easier with EstateSpace. The property details helped me understand my options.",
    },
    {
      name: "David Ibrahim",
      location: "Abuja",
      category: "Renter",
      review:
        "I appreciated being able to explore different rental options and compare the details before deciding which properties to enquire about.",
    },
    {
      name: "Chinedu Eze",
      location: "Port Harcourt",
      category: "Property Owner",
      review:
        "Having a platform where I can present my property clearly to potential buyers is important. EstateSpace offers a promising approach.",
    },
    {
      name: "Tolu Adebayo",
      location: "Lagos",
      category: "Investor",
      review:
        "Clear property information makes it easier to assess opportunities. I like the idea of having different property options in one place.",
    },
    {
      name: "Funmi Adeyemi",
      location: "Ibadan",
      category: "Home Buyer",
      review:
        "I wanted a home that suited my family's needs. Being able to browse properties by location and price made the search more organised.",
    },
    {
      name: "Zainab Bello",
      location: "Lekki, Lagos",
      category: "Renter",
      review:
        "The property search experience is straightforward, and I like being able to narrow down my options instead of browsing endlessly.",
    },
    {
      name: "Emeka Nwosu",
      location: "Abuja",
      category: "Property Owner",
      review:
        "Presenting a property professionally matters. EstateSpace provides an organised way to showcase properties to interested people.",
    },
    {
      name: "Ngozi Eze",
      location: "Enugu",
      category: "Home Buyer",
      review:
        "I was looking for a property with enough space and the right features. Having the details available made comparing options easier.",
    },
  ];

  const nextSlide = () => {
    setActiveIndex((previous) =>
      previous >= testimonials.length - 1 ? 0 : previous + 1
    );
  };

  const previousSlide = () => {
    setActiveIndex((previous) =>
      previous === 0 ? testimonials.length - 1 : previous - 1
    );
  };

  return (
    <section className="py-20 sm:py-24 bg-[#F7F4EC]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#A48658]">
            Testimonials
          </span>

          <h2 className="text-3xl sm:text-4xl font-semibold text-[#173D35] mt-3">
            What Our Clients Say
          </h2>

          <p className="text-gray-600 mt-4 leading-relaxed">
            Every property journey is different. Here's what our clients have
            to say about their experience with EstateSpace.
          </p>
        </div>

        {/* Testimonial Carousel */}
        <div className="relative overflow-hidden">

          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{
              transform: `translateX(-${activeIndex * 100}%)`,
            }}
          >
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.name}
                className="w-full shrink-0 md:w-1/2 lg:w-1/3 px-3"
              >
                <article className="h-full bg-white rounded-2xl p-7 sm:p-8 shadow-sm border border-[#E8E4DA]">

                  {/* Star Rating */}
                  <div className="flex gap-1 text-[#A48658] mb-6">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <span key={index}>★</span>
                    ))}
                  </div>

                  {/* Review */}
                  <p className="text-gray-600 leading-relaxed mb-8">
                    "{testimonial.review}"
                  </p>

                  {/* Customer Details */}
                  <div className="border-t border-gray-100 pt-5">
                    <h3 className="font-semibold text-[#173D35]">
                      {testimonial.name}
                    </h3>

                    <p className="text-sm text-gray-500 mt-1">
                      {testimonial.category} · {testimonial.location}
                    </p>
                  </div>

                </article>
              </div>
            ))}
          </div>

        </div>

        {/* Carousel Controls */}
        <div className="flex items-center justify-center gap-5 mt-10">

          <button
            type="button"
            onClick={previousSlide}
            className="w-11 h-11 rounded-full border border-[#173D35] text-[#173D35] hover:bg-[#173D35] hover:text-white transition"
            aria-label="Previous testimonials"
          >
            ←
          </button>

          <div className="flex gap-2">
            {testimonials.map((testimonial, index) => (
              <button
                key={testimonial.name}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`h-2.5 rounded-full transition-all ${
                  activeIndex === index
                    ? "w-7 bg-[#173D35]"
                    : "w-2.5 bg-[#CFC9BC]"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={nextSlide}
            className="w-11 h-11 rounded-full border border-[#173D35] text-[#173D35] hover:bg-[#173D35] hover:text-white transition"
            aria-label="Next testimonials"
          >
            →
          </button>

        </div>

      </div>
    </section>
  );
}

export default Testimonials;
