

import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-[#173D35] text-white">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 pt-8 sm:pt-10 lg:pt-20 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-10 pb-14">

          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-flex items-center gap-3 mb-5">
              <span className="font-heading text-3xl text-white">
                EstateSpace
              </span>
            </Link>

            <p className="text-white/65 text-sm leading-7 max-w-xs">
              Discover spaces, explore opportunities and find your next place
              with EstateSpace.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-[#C5A77A] text-xs font-semibold uppercase tracking-[0.18em] mb-6">
              Explore
            </h3>

            <ul className="space-y-4 text-sm text-white/75">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/properties.html" className="hover:text-white transition-colors">
                  All Properties
                </Link>
              </li>
              <li>
                <Link to="/buy.html" className="hover:text-white transition-colors">
                  Buy a Property
                </Link>
              </li>
              <li>
                <Link to="/rent.html" className="hover:text-white transition-colors">
                  Rent a Property
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-[#C5A77A] text-xs font-semibold uppercase tracking-[0.18em] mb-6">
              Company
            </h3>

            <ul className="space-y-4 text-sm text-white/75">
              <li>
                <Link to="/about.html" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact.html" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/list-property.html" className="hover:text-white transition-colors">
                  List Your Property
                </Link>
              </li>
              <li>
                <Link to="/listing-terms.html" className="hover:text-white transition-colors">
                  Listing Terms
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-[#C5A77A] text-xs font-semibold uppercase tracking-[0.18em] mb-6">
              Get in Touch
            </h3>

            <p className="text-white/75 text-sm leading-7">
              Have a question or want to list a property?
            </p>

            <Link
              to="/contact.html"
              className="inline-flex items-center gap-3 mt-5 text-sm font-semibold text-white border-b border-[#C5A77A] pb-2 hover:text-[#C5A77A] transition-colors"
            >
              Contact EstateSpace
              <span aria-hidden="true">→</span>
            </Link>

            <p className="text-white/50 text-xs mt-6">
              Nigeria
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/15 pt-7 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/50 text-xs text-center sm:text-left">
            © {new Date().getFullYear()} EstateSpace. All rights reserved.
          </p>

          <p className="text-white/50 text-xs">
            Find the space. Own the possibilities.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
