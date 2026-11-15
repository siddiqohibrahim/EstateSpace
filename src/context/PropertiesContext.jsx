
import { createContext, useContext, useEffect, useState } from "react";
import { properties as sampleProperties } from "../data/properties";
import { supabase } from "../lib/supabase";

const PropertiesContext = createContext(null);

function getPublicImageUrl(path) {
  if (!path) return "";

  const { data } = supabase.storage
    .from("published-property-images")
    .getPublicUrl(path);

  return data.publicUrl;
}

function mapPublishedProperty(row) {
  const coverImage = getPublicImageUrl(row.cover_image_path);

  const galleryImages = (row.gallery_image_paths || [])
    .map(getPublicImageUrl)
    .filter(Boolean);

  const allImages = [...new Set([coverImage, ...galleryImages].filter(Boolean))];

  const parsedSize = Number.parseFloat(
    String(row.property_size || "").replace(/,/g, "")
  );

  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    purpose: row.purpose,
    rentalPeriod: row.rental_period,
    propertyType: row.property_type,
    price: Number(row.price),
    state: row.state,
    city: row.city,
    location: `${row.city}, ${row.state}`,
    bedrooms: row.bedrooms ?? 0,
    bathrooms: row.bathrooms ?? 0,
    size: Number.isFinite(parsedSize) ? parsedSize : 0,
    furnishing: "",
    description: row.description,
    features: row.features || [],
    images: {
      cover: coverImage,
      gallery: allImages.map((url, index) => ({
        url,
        label: index === 0 ? "Cover Photo" : `Photo ${index + 1}`,
        category: index === 0 ? "exterior" : "property",
      })),
    },
    createdAt: row.created_at,
    publishedAt: row.published_at,
    isSample: false,
  };
}

export function PropertiesProvider({ children }) {
  const [publishedProperties, setPublishedProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchPublishedProperties() {
      const { data, error: fetchError } = await supabase
        .from("properties")
        .select("*")
        .eq("is_published", true)
        .order("published_at", { ascending: false });

      if (fetchError) {
        setError(fetchError.message);
        setLoading(false);
        return;
      }

      setPublishedProperties((data || []).map(mapPublishedProperty));
      setError(null);
      setLoading(false);
    }

    fetchPublishedProperties();
  }, []);

  const properties = [...publishedProperties, ...sampleProperties];

  return (
    <PropertiesContext.Provider
      value={{ properties, loading, error }}
    >
      {children}
    </PropertiesContext.Provider>
  );
}

export function useProperties() {
  const context = useContext(PropertiesContext);

  if (!context) {
    throw new Error(
      "useProperties must be used inside a PropertiesProvider"
    );
  }

  return context;
}

