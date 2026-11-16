import { Link } from "react-router-dom";

export default function AboutSection() {
  return (
    <section className="bg-[#F7F4EC] px-5 sm:px-8 lg:px-12 py-16 sm:py-20 lg:py-24">
      <div className="max-w-[1280px] mx-auto">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* About Image */}
          <div className="relative">
            <div className="h-[300px] sm:h-[420px] lg:h-[500px] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1460317442991-0ec209397118?w=1200&auto=format&fit=crop&q=85"
                alt="Beautiful contemporary home with a welcoming interior"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="absolute bottom-5 right-5 sm:bottom-8 sm:right-8 bg-white px-5 py-4 shadow-lg">
              <p className="font-heading text-2xl font-semibold text-[#173D35]">
                Your next chapter.
              </p>
              <p className="text-xs text-[#777D77] mt-1">
                Begins with the right space.
              </p>
            </div>
          </div>

          {/* About Content */}
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A48658]">
              About EstateSpace
            </p>

            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight text-[#173D35] mt-4">
              A Better Way to Find Your Place.
            </h2>

            <p className="text-sm sm:text-base leading-8 text-[#555B56] mt-6">
              EstateSpace brings property opportunities together in one
              place, making it easier to discover homes and spaces for
              sale or rent across Nigeria.
            </p>

            <p className="text-sm sm:text-base leading-8 text-[#555B56] mt-4">
              Whether you're searching for your next home or exploring
              new opportunities, we're here to make the journey simpler.
            </p>

            <Link
              to="/about.html"
              className="inline-flex items-center justify-center gap-3 bg-[#173D35] !text-white px-6 py-3.5 text-sm font-semibold mt-8 hover:bg-[#245448] transition-colors"
            >
              Discover Our Story
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}
