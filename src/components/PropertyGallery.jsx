

import { useEffect, useState } from "react";

function PropertyGallery({ property }) {
  const [activeImage, setActiveImage] = useState(0);

  const images = Array.isArray(property.images)
    ? property.images.map((url, index) => ({
        url,
        label: `Photo ${index + 1}`,
        category: "property",
      }))
    : property.images?.gallery?.length
      ? property.images.gallery
      : property.image
        ? [
            {
              url: property.image,
              label: "Property Cover",
              category: "exterior",
            },
          ]
        : [];

  useEffect(() => {
    setActiveImage(0);
  }, [property.slug]);

  if (images.length === 0) {
    return (
      <div className="w-full aspect-[16/10] bg-[#E8E5DC] flex items-center justify-center">
        <p className="text-sm text-[#292B29]/60">
          No property images available.
        </p>
      </div>
    );
  }

  const selectedImage = images[activeImage];

  return (
    <section className="w-full">
      <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] overflow-hidden bg-[#E8E5DC]">
        <img
          src={selectedImage.url}
          alt={`${property.name} - ${selectedImage.label}`}
          className="w-full h-full object-cover"
        />

        <span className="absolute bottom-4 right-4 bg-[#173D35] text-white px-4 py-2 text-xs font-semibold">
          {activeImage + 1} / {images.length} Photos
        </span>

        {selectedImage.label && (
          <span className="absolute bottom-4 left-4 bg-white/95 text-[#173D35] px-4 py-2 text-xs font-semibold">
            {selectedImage.label}
          </span>
        )}
      </div>

      {images.length > 1 && (
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 mt-3">
          {images.map((image, index) => (
            <button
              key={`${property.slug}-${index}`}
              type="button"
              onClick={() => setActiveImage(index)}
              className={`relative aspect-[4/3] overflow-hidden border-2 transition ${
                activeImage === index
                  ? "border-[#173D35]"
                  : "border-transparent hover:border-[#C5A77A]"
              }`}
              aria-label={`View ${image.label || `photo ${index + 1}`}`}
              aria-pressed={activeImage === index}
            >
              <img
                src={image.url}
                alt={`${property.name} - ${image.label}`}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
      
    </section>
  );
}

export default PropertyGallery;