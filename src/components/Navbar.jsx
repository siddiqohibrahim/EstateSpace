
import { useState } from "react";
import { Link } from "react-router-dom";

function EstateLogo() {
  return (
    <Link
      to="/"
      className="flex items-center gap-3 shrink-0"
      aria-label="EstateSpace home"
    >
      <svg
        viewBox="0 0 120 100"
        className="w-10 h-10 sm:w-12 sm:h-12"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="EstateSpace logo"
      >
        <path
          d="M8 82V43L32 28V82"
          stroke="#173D35"
          strokeWidth="5"
          strokeLinejoin="round"
        />
        <path
          d="M43 82V13L69 1V82"
          stroke="#173D35"
          strokeWidth="5"
          strokeLinejoin="round"
        />
        <path d="M80 82V31L103 43V82" fill="#C5A77A" />
        <path
          d="M5 91H108"
          stroke="#173D35"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path d="M43 13L69 1" stroke="#173D35" strokeWidth="5" />
      </svg>

      <span className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#173D35]">
        EstateSpace
      </span>
    </Link>
  );
}

export default function Navbar() {
  const [propertiesOpen, setPropertiesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMenus = () => {
    setPropertiesOpen(false);
    setMobileOpen(false);
  };

  const navLinkClass =
    "text-[#173D35] font-medium hover:text-[#C5A77A] transition-colors";

  return (
    <header className="relative z-50 bg-[#F7F4EC] border-b border-[#173D35]/15">
      <nav className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 min-h-[72px] flex items-center justify-between">
        <EstateLogo />

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8 xl:gap-10">
          <Link to="/" className={navLinkClass}>
            Home
          </Link>

          {/* Properties Dropdown */}
          <div className="relative flex items-center gap-1">
            <Link
              to="/properties.html"
              className={navLinkClass}
              onClick={closeMenus}
            >
              Properties
            </Link>

            <button
              type="button"
              onClick={() => setPropertiesOpen(!propertiesOpen)}
              aria-label="Toggle properties menu"
              aria-expanded={propertiesOpen}
              className="text-[#173D35] p-1"
            >
              <svg
                className={`w-4 h-4 transition-transform ${
                  propertiesOpen ? "rotate-180" : ""
                }`}
                viewBox="0 0 20 20"
                fill="none"
              >
                <path
                  d="M4 7L10 13L16 7"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            {propertiesOpen && (
              <div className="absolute top-full left-0 mt-4 w-48 bg-white shadow-lg border border-[#173D35]/10 rounded-md overflow-hidden">
                <Link
                  to="/buy.html"
                  onClick={closeMenus}
                  className="block px-5 py-4 text-[#173D35] hover:bg-[#F7F4EC] transition-colors"
                >
                  Buy a Property
                </Link>

                <Link
                  to="/rent.html"
                  onClick={closeMenus}
                  className="block px-5 py-4 text-[#173D35] border-t border-gray-100 hover:bg-[#F7F4EC] transition-colors"
                >
                  Rent a Property
                </Link>
              </div>
            )}
          </div>

          <Link to="/about.html" className={navLinkClass}>
            About Us
          </Link>

          <Link to="/contact.html" className={navLinkClass}>
            Contact
          </Link>
        </div>

        {/* Desktop Listing Button */}
        <Link
          to="/list-property.html"
          className="hidden lg:inline-flex items-center gap-3 bg-[#173D35] !text-white px-6 py-3.5 font-bold hover:bg-[#245448] transition-colors"
        >
          List a Property
          <span aria-hidden="true">&rarr;</span>
        </Link>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={mobileOpen}
          className="lg:hidden text-[#173D35] p-2"
        >
          {mobileOpen ? (
            <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none">
              <path
                d="M6 6L18 18M18 6L6 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none">
              <path
                d="M3 6H21M3 12H21M3 18H21"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#F7F4EC] border-t border-[#173D35]/10 px-6 py-6 space-y-5">
          <Link
            to="/"
            onClick={closeMenus}
            className="block text-[#173D35] font-medium"
          >
            Home
          </Link>

          {/* Mobile Properties */}
          <div>
            <div className="flex items-center justify-between">
              <Link
                to="/properties.html"
                onClick={closeMenus}
                className="text-[#173D35] font-medium"
              >
                Properties
              </Link>

              <button
                type="button"
                onClick={() => setPropertiesOpen(!propertiesOpen)}
                aria-label="Toggle properties menu"
                aria-expanded={propertiesOpen}
                className="text-[#173D35] p-2"
              >
                <span>{propertiesOpen ? "−" : "+"}</span>
              </button>
            </div>

            {propertiesOpen && (
              <div className="pl-5 pt-4 space-y-4">
                <Link
                  to="/buy.html"
                  onClick={closeMenus}
                  className="block text-[#173D35]/80"
                >
                  Buy a Property
                </Link>

                <Link
                  to="/rent.html"
                  onClick={closeMenus}
                  className="block text-[#173D35]/80"
                >
                  Rent a Property
                </Link>
              </div>
            )}
          </div>

          <Link
            to="/about.html"
            onClick={closeMenus}
            className="block text-[#173D35] font-medium"
          >
            About Us
          </Link>

          <Link
            to="/contact.html"
            onClick={closeMenus}
            className="block text-[#173D35] font-medium"
          >
            Contact
          </Link>

          <Link
            to="/list-property.html"
            onClick={closeMenus}
            className="inline-flex items-center gap-3 bg-[#173D35] !text-white px-6 py-4 text-sm font-bold hover:bg-[#245448] transition-colors"
          >
            List a Property
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      )}
    </header>
  );
}

