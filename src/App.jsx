


import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import PropertySearch from "./components/PropertySearch";
import FeaturedProperties from "./components/FeaturedProperties";
import AboutSection from "./components/AboutSection";
import ExploreLocations from "./components/ExploreLocations";
import WhyChoose from "./components/WhyChoose";
import Testimonials from "./components/Testimonials";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

import { PropertiesProvider } from "./context/PropertiesContext";

const PropertyDetails = lazy(() => import("./pages/PropertyDetails"));
const About = lazy(() => import("./pages/About"));
const Properties = lazy(() => import("./pages/Properties"));
const Contact = lazy(() => import("./pages/Contact"));
const Buy = lazy(() => import("./pages/Buy"));
const Rent = lazy(() => import("./pages/Rent"));
const ListProperty = lazy(() => import("./pages/ListProperty"));
const ListingTerms = lazy(() => import("./pages/ListingTerms"));
const AdminLogin = lazy(() => import("./pages/AdminLogin"));
const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));

function Home() {
  return (
    <>
      <Hero />
      <PropertySearch />
      <FeaturedProperties />
      <AboutSection />
      <ExploreLocations />
      <WhyChoose />
      <Testimonials />
      <FinalCTA />
    </>
  );
}

function AppLayout() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <>
      {!isAdminRoute && <Navbar />}

      <Suspense
        fallback={
          <div className="flex min-h-[60vh] items-center justify-center">
            <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#E8E8E2] border-t-[#173D35]" />
          </div>
        }
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/properties.html" element={<Properties />} />
          <Route path="/properties" element={<Properties />} />
          <Route path="/properties/:slug" element={<PropertyDetails />} />
          <Route path="/about.html" element={<About />} />
          <Route path="/contact.html" element={<Contact />} />
          <Route path="/buy.html" element={<Buy />} />
          <Route path="/rent.html" element={<Rent />} />
          <Route path="/list-property.html" element={<ListProperty />} />
          <Route path="/listing-terms.html" element={<ListingTerms />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
        </Routes>
      </Suspense>

      {!isAdminRoute && <Footer />}
      {!isAdminRoute && <WhatsAppButton />}
    </>
  );
}

function App() {
  return (
    <PropertiesProvider>
      <BrowserRouter basename="/EstateSpace">
        <AppLayout />
      </BrowserRouter>
    </PropertiesProvider>
  );
}

export default App;
