
const propertyImageFiles = import.meta.glob(
  "../assets/optimized-property-images/**/*.webp",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);

function getPropertyImages(folder, coverFilename) {
  const folderImages = Object.entries(propertyImageFiles)
    .filter(([path]) => path.includes(`/optimized-property-images/${folder}/`))
    .sort(([a], [b]) => a.localeCompare(b));

  const cover = folderImages.find(([path]) =>
    path.endsWith(`/${coverFilename}`)
  );

  if (!cover) {
    console.error(`Cover image not found: ${coverFilename}`);
  }

  return {
    cover: cover?.[1] || "",
    gallery: folderImages.map(([path, url]) => ({
      url,
      label: path
        .split("/")
        .pop()
        .replace(/\.webp$/i, "")
        .replace(/ img$/i, "")
        .replace(/[-_]/g, " "),
      category: "property",
    })),
  };
}


export const properties = [
  {
    id: 1,
    slug: "the-palm-residence",
    name: "The Palm Residence",
    location: "Lekki Phase 1, Lagos",
    city: "Lekki",
    state: "Lagos",
    purpose: "buy",
    propertyType: "house",
    price: 85000000,
    bedrooms: 4,
    bathrooms: 4,
    size: 320,
    furnishing: "unfurnished",
    images: getPropertyImages(
      "palm-residence",
      "Palm Residence front view img.webp"
    ),
    description:
      "The Palm Residence is a spacious four-bedroom family home designed to provide comfortable everyday living. It features thoughtfully arranged living spaces, a modern kitchen and en-suite bedrooms that offer added privacy. A private parking area and balcony add to the property's practical appeal, making it a suitable option for families looking for room to settle and grow.",
    features: [
      "Modern kitchen",
      "Private parking",
      "Balcony",
      "En-suite bedrooms",
    ],
    isSample: true,
  },

  {
    id: 5,
    slug: "the-city-office-space",
    name: "The City Office Space",
    location: "Victoria Island, Lagos",
    city: "Victoria Island",
    state: "Lagos",
    purpose: "rent",
    propertyType: "commercial",
    price: 25000000,
    bedrooms: 0,
    bathrooms: 4, officeCount: 5,
    size: 500,
    furnishing: "unfurnished",
    images: getPropertyImages(
      "city-office",
      "City office executive img.webp"
    ),

    description:
      "The City Office Space offers 500 square metres of commercial workspace in Victoria Island, Lagos. Its layout includes an open-plan working area, meeting rooms and a dedicated reception area. The property also provides parking and four bathrooms, making it suitable for businesses looking for a professional environment with space for different workplace activities.",
    features: [
      "Open-plan layout",
      "Meeting rooms",
      "Parking",
      "Reception area",
    ],
    isSample: true,
  },

  {
    id: 3,
    slug: "the-garden-house",
    name: "The Garden House",
    location: "Ibadan, Oyo",
    city: "Ibadan",
    state: "Oyo",
    purpose: "buy",
    propertyType: "house",
    price: 42000000,
    bedrooms: 3,
    bathrooms: 3,
    size: 240,
    furnishing: "unfurnished",
    images: getPropertyImages(
      "garden-house",
      "Garden House backyard img.webp"
    ),

    description:
      "The Garden House is a three-bedroom family property located in Ibadan, Oyo State. It offers comfortable indoor living alongside outdoor space within a private compound. With three bathrooms, spacious rooms, garden space and parking, the property provides a practical setting for families looking for a home with room to relax and enjoy everyday life.",
    features: [
      "Private compound",
      "Garden space",
      "Parking",
      "Spacious rooms",
    ],
    isSample: true,
  },

  {
    id: 4,
    slug: "the-grand-residence",
    name: "The Grand Residence",
    location: "Maitama, Abuja",
    city: "Maitama",
    state: "FCT",
    purpose: "buy",
    propertyType: "mansion",
    price: 450000000,
    bedrooms: 15,
    bathrooms: 10,
    size: 1200,
    furnishing: "furnished",
    images: getPropertyImages(
      "grand-residence",
      "Grand Residence img front view.webp"
    ),

    description:
      "The Grand Residence is a substantial fifteen-bedroom property situated in Maitama, Abuja. Its extensive accommodation includes multiple living rooms, offering generous space for both private living and entertaining. The property also features a swimming pool, private parking and security. With its considerable size and furnished arrangement, it represents a large residential property for buyers seeking extensive accommodation.",
    features: [
      "Swimming pool",
      "Multiple living rooms",
      "Private parking",
      "Security",
    ],
    isSample: true,
  },

  {
    id: 2,
    slug: "the-urban-apartment",
    name: "The Urban Luxury Apartment",
    propertyType: "luxury apartment",
    price: 5000000,
    location: "Yaba, Lagos",
    city: "Yaba",
    state: "Lagos",
    propertyType: "apartment",
    purpose: "rent",
    bedrooms: 2,
    bathrooms: 2,
    size: 110,
    furnishing: "furnished",
    images: getPropertyImages(
      "urban-apartment",
      "Urban Apartment front img.webp"
    ),

    description:
      "The Urban Luxury Apartment offers a refined two-bedroom living experience in Yaba, Lagos. Designed for comfortable modern living, it features thoughtfully arranged interiors, a contemporary fitted kitchen and well-appointed bathrooms. Its furnished arrangement and convenient urban location make it an attractive option for professionals and small families seeking a comfortable rental home.",
    features: [
      "Contemporary fitted kitchen",
      "Furnished interiors",
      "Modern bathrooms",
      "Secure parking",
      "Convenient urban location",
    ],
    isSample: true,
  },


  {
    id: 6,
    slug: "the-riverside-land",
    name: "The Riverside Land",
    location: "Port Harcourt, Rivers",
    city: "Port Harcourt",
    state: "Rivers",
    purpose: "buy",
    propertyType: "land",
    price: 30000000,
    bedrooms: 0,
    bathrooms: 0,
    size: 600,
    furnishing: "unfurnished",
    images: getPropertyImages(
      "riverside-land",
      "Riverside Land Overview img.webp"
    ),

    description:
      "The Riverside Land is a 600-square-metre plot located in Port Harcourt, Rivers State. Presented as a development opportunity, the land may be considered by buyers exploring space for a future building project or other permitted development. Its size and location details provide a starting point for evaluating its suitability, subject to proper inspection, title verification and planning requirements.",
    features: [
      "600 sqm",
      "Development opportunity",
      "Accessible location",
    ],
    isSample: true,
  },

  
  {
    id: 7,
    slug: "the-crest-residence",
    name: "The Crest Residence",
    location: "Ikoyi, Lagos",
    city: "Ikoyi",
    state: "Lagos",
    purpose: "buy",
    propertyType: "house",
    price: 280000000,
    bedrooms: 6,
    bathrooms: 6,
    size: 650,
    furnishing: "unfurnished",
    images: getPropertyImages(
      "crest-residence",
      "Crest residence building img.webp"
    ),
    description:
      "The Crest Residence is a spacious six-bedroom home in Ikoyi, Lagos. Designed with generous interiors and carefully arranged living spaces, it offers a comfortable residential setting with room for family living and entertaining.",
    features: [
      "Spacious living areas",
      "Modern bedrooms",
      "Contemporary interiors",
      "Private parking",
    ],
    isSample: true,
  },

  {
    id: 8,
    slug: "the-bungalow",
    name: "The Bungalow",
    location: "Abeokuta, Ogun",
    city: "Abeokuta",
    state: "Ogun",
    purpose: "buy",
    propertyType: "house",
    price: 48000000,
    bedrooms: 3,
    bathrooms: 3,
    size: 250,
    furnishing: "unfurnished",
    images: getPropertyImages(
      "bungalow",
      "bungalow building img.webp"
    ),
    description:
      "The Bungalow is a three-bedroom residential property in Abeokuta, Ogun State. It offers practical living spaces, a functional kitchen and comfortable bedrooms within a single-storey layout.",
    features: [
      "Single-storey design",
      "Functional kitchen",
      "Comfortable bedrooms",
      "Private outdoor space",
    ],
    isSample: true,
  },

  {
    id: 9,
    slug: "the-furnished-bungalow",
    name: "The Furnished Bungalow",
    location: "Ikeja, Lagos",
    city: "Ikeja",
    state: "Lagos",
    purpose: "rent",
    propertyType: "house",
    price: 6000000,
    bedrooms: 3,
    bathrooms: 3,
    size: 220,
    furnishing: "furnished",
    images: getPropertyImages(
      "furnished-bungalow",
      "furnished bungalow building img.webp"
    ),
    description:
      "The Furnished Bungalow is a three-bedroom rental home in Ikeja, Lagos. It offers furnished living spaces, a fitted kitchen and comfortable bedrooms, providing a convenient residential option for tenants.",
    features: [
      "Furnished bedrooms",
      "Comfortable living room",
      "Fitted kitchen",
      "Modern bathroom",
    ],
    isSample: true,
  },

  {
    id: 10,
    slug: "the-retail-complex",
    name: "The Retail Complex",
    location: "Onitsha, Anambra",
    city: "Onitsha",
    state: "Anambra",
    purpose: "rent",
    propertyType: "commercial",
    price: 35000000,
    bedrooms: 0,
    bathrooms: 6, retailUnits: 3,
    size: 900,
    furnishing: "unfurnished",
    images: getPropertyImages(
      "retail-complex",
      "Retail complex full view img.webp"
    ),
    description:
      "The Retail Complex is a commercial property in Onitsha, Anambra State. It provides dedicated retail spaces and internal commercial areas for businesses seeking premises in a busy commercial location.",
    features: [
      "Multiple retail spaces",
      "Commercial interior areas",
      "Customer access",
      "Dedicated facilities",
    ],
    isSample: true,
  },


];



 