import type { Product, ProductCategory } from "@/types/product";

const img = (id: string, w = 800) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const categories: {
  slug: ProductCategory;
  name: string;
  description: string;
  image: string;
}[] = [
  {
    slug: "refrigerators",
    name: "Refrigeration",
    description: "Smart cooling for modern kitchens",
    image: img("photo-1584568694244-14fbdf83bd30", 600),
  },
  {
    slug: "tvs",
    name: "Entertainment",
    description: "Cinematic displays & sound",
    image: img("photo-1593359677879-a4bb92f829d1", 600),
  },
  {
    slug: "laundry",
    name: "Laundry",
    description: "Effortless fabric care",
    image: img("photo-1626806787461-102c1bfaaea1", 600),
  },
  {
    slug: "kitchen",
    name: "Kitchen",
    description: "Precision cooking appliances",
    image: img("photo-1556911220-bff31c812dba", 600),
  },
  {
    slug: "vacuums",
    name: "Floor Care",
    description: "Powerful cordless cleaning",
    image: img("photo-1558317374-0bcbf4c8b0e8", 600),
  },
  {
    slug: "climate",
    name: "Climate",
    description: "Pure air, perfect comfort",
    image: img("photo-1631545806609-8fbf42a51c2f", 600),
  },
];

export const brands = [
  "Samsung",
  "Sony",
  "LG",
  "Bosch",
  "Dyson",
  "Whirlpool",
  "Miele",
  "VoltEdge",
];

export const products: Product[] = [
  {
    id: "ve-001",
    slug: "voltedge-quantum-oled-77",
    name: "Quantum OLED 77\" 8K Vision Pro",
    brand: "VoltEdge",
    category: "tvs",
    price: 3499,
    originalPrice: 3999,
    description:
      "Experience cinema at home with self-emissive Quantum OLED pixels, AI upscaling, and a near-invisible bezel. Dolby Vision IQ and Atmos deliver reference-grade immersion.",
    shortDescription: "77\" 8K Quantum OLED with AI Vision Engine",
    images: [
      img("photo-1593359677879-a4bb92f829d1"),
      img("photo-1579547945411-497a4aa7c0b2"),
      img("photo-1526170375885-4d8ecf77b99f"),
    ],
    rating: 4.9,
    reviewCount: 428,
    inStock: true,
    featured: true,
    trending: true,
    tags: ["8K", "OLED", "Smart TV"],
    energyRating: "A",
    specs: [
      { label: "Screen", value: "77\" Quantum OLED" },
      { label: "Resolution", value: "7680 × 4320" },
      { label: "Refresh Rate", value: "144Hz VRR" },
      { label: "HDR", value: "Dolby Vision IQ, HDR10+" },
    ],
    reviews: [
      {
        id: "r1",
        author: "Marcus Chen",
        rating: 5,
        date: "2026-03-12",
        title: "Stunning picture quality",
        body: "The blacks are truly infinite. Gaming at 120Hz is buttery smooth.",
      },
    ],
  },
  {
    id: "ve-002",
    slug: "samsung-bespoke-4-door-flex",
    name: "Bespoke 4-Door Flex Refrigerator",
    brand: "Samsung",
    category: "refrigerators",
    price: 2899,
    originalPrice: 3299,
    description:
      "Customize your kitchen with modular panels, dual cooling zones, and a flex zone that switches between fridge and freezer modes.",
    shortDescription: "29 cu. ft. smart flex cooling system",
    images: [
      img("photo-1584568694244-14fbdf83bd30"),
      img("photo-1571175443880-49e1d25b2bc7"),
    ],
    rating: 4.7,
    reviewCount: 312,
    inStock: true,
    featured: true,
    trending: true,
    tags: ["Smart", "FlexZone", "Energy Star"],
    energyRating: "A+",
    specs: [
      { label: "Capacity", value: "29 cu. ft." },
      { label: "Cooling", value: "Twin Cooling Plus" },
      { label: "Display", value: "21.5\" Family Hub" },
    ],
    reviews: [],
  },
  {
    id: "ve-003",
    slug: "sony-bravia-xr-a95l",
    name: "BRAVIA XR A95L QD-OLED",
    brand: "Sony",
    category: "tvs",
    price: 2799,
    description:
      "Cognitive Processor XR analyzes content like the human eye. QD-OLED panel delivers unmatched color volume and brightness.",
    shortDescription: "65\" QD-OLED with Cognitive Processor XR",
    images: [img("photo-1593784991095-a205069470b6")],
    rating: 4.8,
    reviewCount: 267,
    inStock: true,
    trending: true,
    tags: ["QD-OLED", "Google TV"],
    specs: [
      { label: "Screen", value: "65\" QD-OLED" },
      { label: "Processor", value: "Cognitive Processor XR" },
    ],
    reviews: [],
  },
  {
    id: "ve-004",
    slug: "dyson-v15-detect-absolute",
    name: "V15 Detect Absolute",
    brand: "Dyson",
    category: "vacuums",
    price: 749,
    originalPrice: 849,
    description:
      "Laser reveals microscopic dust. Piezo sensor counts and sizes particles, auto-adjusting suction for optimal cleaning.",
    shortDescription: "Cordless vacuum with laser dust detection",
    images: [img("photo-1558317374-0bcbf4c8b0e8")],
    rating: 4.6,
    reviewCount: 891,
    inStock: true,
    trending: true,
    tags: ["Cordless", "Laser"],
    specs: [
      { label: "Runtime", value: "Up to 60 min" },
      { label: "Suction", value: "240 AW" },
    ],
    reviews: [],
  },
  {
    id: "ve-005",
    slug: "lg-washtower-ai-direct-drive",
    name: "WashTower AI Direct Drive",
    brand: "LG",
    category: "laundry",
    price: 2199,
    description:
      "Single-unit washer and heat-pump dryer with AI fabric detection. TurboWash 360° cuts cycle times without compromising care.",
    shortDescription: "All-in-one laundry with AI fabric sensing",
    images: [img("photo-1626806787461-102c1bfaaea1")],
    rating: 4.5,
    reviewCount: 198,
    inStock: true,
    tags: ["AI", "Heat Pump"],
    energyRating: "A++",
    specs: [
      { label: "Washer", value: "5.0 cu. ft." },
      { label: "Dryer", value: "7.4 cu. ft. heat pump" },
    ],
    reviews: [],
  },
  {
    id: "ve-006",
    slug: "bosch-series-8-steam-oven",
    name: "Series 8 Steam Convection Oven",
    brand: "Bosch",
    category: "kitchen",
    price: 1899,
    description:
      "Full-surface induction with PerfectBake and PerfectRoast sensors. Integrated steam for artisan bread and delicate proteins.",
    shortDescription: "30\" steam convection with smart sensors",
    images: [img("photo-1556911220-bff31c812dba")],
    rating: 4.7,
    reviewCount: 156,
    inStock: true,
    featured: true,
    tags: ["Steam", "Convection"],
    specs: [
      { label: "Capacity", value: "4.6 cu. ft." },
      { label: "Modes", value: "Steam, Convection, Broil" },
    ],
    reviews: [],
  },
  {
    id: "ve-007",
    slug: "miele-complete-c3-cat-dog",
    name: "Complete C3 Cat & Dog",
    brand: "Miele",
    category: "vacuums",
    price: 1099,
    description:
      "German-engineered sealed system with Active AirClean filter. Electrobrush removes pet hair from deep pile carpets.",
    shortDescription: "Premium canister vacuum for pet owners",
    images: [img("photo-1581578731548-c64695cc6952")],
    rating: 4.8,
    reviewCount: 234,
    inStock: true,
    tags: ["Canister", "HEPA"],
    specs: [
      { label: "Power", value: "1200W" },
      { label: "Cord", value: "24 ft" },
    ],
    reviews: [],
  },
  {
    id: "ve-008",
    slug: "whirlpool-smart-dishwasher",
    name: "Smart Dishwasher with Third Rack",
    brand: "Whirlpool",
    category: "kitchen",
    price: 899,
    originalPrice: 1049,
    description:
      "Adaptive wash technology senses soil levels. Quiet 42 dBA operation with stainless steel tub and WiFi connectivity.",
    shortDescription: "Quiet smart dishwasher with third rack",
    images: [img("photo-1556910103-1c02745aae4d")],
    rating: 4.4,
    reviewCount: 445,
    inStock: true,
    tags: ["Smart", "Quiet"],
    energyRating: "A",
    specs: [
      { label: "Place Settings", value: "16" },
      { label: "Noise", value: "42 dBA" },
    ],
    reviews: [],
  },
  {
    id: "ve-009",
    slug: "voltedge-pureflow-air-purifier",
    name: "PureFlow HEPA Air Purifier Pro",
    brand: "VoltEdge",
    category: "climate",
    price: 549,
    description:
      "Medical-grade H13 HEPA captures 99.97% of particles. Real-time PM2.5 display with auto mode and whisper-quiet night setting.",
    shortDescription: "Smart HEPA purifier for rooms up to 600 sq ft",
    images: [img("photo-1631545806609-8fbf42a51c2f")],
    rating: 4.6,
    reviewCount: 178,
    inStock: true,
    trending: true,
    tags: ["HEPA", "Smart"],
    specs: [
      { label: "Coverage", value: "600 sq ft" },
      { label: "Filter", value: "H13 HEPA" },
    ],
    reviews: [],
  },
  {
    id: "ve-010",
    slug: "voltedge-symphony-soundbar",
    name: "Symphony Dolby Atmos Soundbar",
    brand: "VoltEdge",
    category: "audio",
    price: 799,
    description:
      "11.1.4 channel virtualization with upward-firing drivers. Wireless subwoofer and rear satellites for true surround immersion.",
    shortDescription: "Premium Dolby Atmos soundbar system",
    images: [img("photo-1545454675-3531b543be5d")],
    rating: 4.7,
    reviewCount: 203,
    inStock: true,
    featured: true,
    tags: ["Dolby Atmos", "Wireless"],
    specs: [
      { label: "Channels", value: "11.1.4" },
      { label: "Connectivity", value: "HDMI eARC, WiFi" },
    ],
    reviews: [],
  },
  {
    id: "ve-011",
    slug: "lg-instaview-french-door",
    name: "InstaView French Door Refrigerator",
    brand: "LG",
    category: "refrigerators",
    price: 2499,
    description:
      "Knock twice to see inside without opening. Craft Ice maker produces slow-melting spheres for premium beverages.",
    shortDescription: "26 cu. ft. InstaView with Craft Ice",
    images: [img("photo-1571175443880-49e1d25b2bc7")],
    rating: 4.5,
    reviewCount: 289,
    inStock: false,
    tags: ["InstaView", "Craft Ice"],
    specs: [{ label: "Capacity", value: "26 cu. ft." }],
    reviews: [],
  },
  {
    id: "ve-012",
    slug: "voltedge-nexus-smart-hub",
    name: "Nexus Smart Home Hub",
    brand: "VoltEdge",
    category: "audio",
    price: 299,
    description:
      "Central command for Matter-compatible devices. Spatial audio room calibration and voice assistant with on-device privacy.",
    shortDescription: "Matter-ready smart home command center",
    images: [img("photo-1543512214-318c7553f230")],
    rating: 4.3,
    reviewCount: 92,
    inStock: true,
    tags: ["Smart Home", "Matter"],
    specs: [{ label: "Protocol", value: "Matter, Thread, WiFi" }],
    reviews: [],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getTrendingProducts(): Product[] {
  return products.filter((p) => p.trending);
}

export function getProductsByCategory(category: ProductCategory): Product[] {
  return products.filter((p) => p.category === category);
}

export const priceRange = {
  min: Math.min(...products.map((p) => p.price)),
  max: Math.max(...products.map((p) => p.price)),
};
