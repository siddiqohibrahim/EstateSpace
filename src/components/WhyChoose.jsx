
const benefits = [
  {
    number: "01",
    title: "Simplified Property Discovery",
    description:
      "Explore properties for sale and rent in one convenient place, without the unnecessary complexity.",
  },
  {
    number: "02",
    title: "Location-Focused Search",
    description:
      "Discover property opportunities across Nigerian cities and neighbourhoods, all in one place.",
  },
  {
    number: "03",
    title: "A Clearer Search Experience",
    description:
      "Compare important property details and explore your options with greater clarity and confidence.",
  },
];

function WhyChoose() {
  return (
    <section className="bg-[#173D35] text-white pt-20 pb-8 sm:pt-24 sm:pb-10 lg:py-28">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">

        <div className="max-w-2xl mb-14 sm:mb-16">
          <p className="text-[#C5A77A] text-xs font-semibold uppercase tracking-[0.2em] mb-5">
            The EstateSpace Difference
          </p>

          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl leading-tight">
            A better property search starts here.
          </h2>

          <p className="text-white/70 text-sm sm:text-base leading-7 mt-5 max-w-xl">
            Finding the right property should feel straightforward. EstateSpace
            brings useful property options and location-focused discovery
            together to make your search easier.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-white/20">
          {benefits.map((benefit, index) => (
            <div
              key={benefit.number}
              className={`py-9 sm:py-10 md:px-7 lg:px-10 ${
                index === 0 ? "md:pl-0" : ""
              } ${
                index !== 0 ? "border-t border-white/20 md:border-t-0 md:border-l" : ""
              } ${
                index === 2 ? "md:pr-0" : ""
              }`}
            >
              <span className="font-heading text-3xl text-[#C5A77A]">
                {benefit.number}
              </span>

              <h3 className="font-heading text-xl sm:text-2xl mt-7 mb-4">
                {benefit.title}
              </h3>

              <p className="text-white/65 text-sm leading-7 max-w-sm">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default WhyChoose;
