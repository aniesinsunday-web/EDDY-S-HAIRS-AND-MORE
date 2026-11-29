export const SALON_INFO = {
  name: "Eddy's Hairs & More",
  tagline: "Luxury Hair Styling, Braiding, Custom Wigs & Bespoke Beauty Sanctuary",
  phone: "09049103437",
  whatsapp: "2349049103437",
  email: "hello@eddyshairsandmore.com",
  address: "168 Ikot Ekpene Rd, Uyo",
  hours: {
    workingDays: "Monday – Saturday: 8:00 AM – 8:00 PM",
    sunday: "Closed",
  },
  socials: {
    instagram: "@eddys_hairs_and_more",
    tiktok: "@eddys_hairs",
    facebook: "Eddy's Hairs and More Salon",
  }
};

export const SERVICES = [
  {
    id: "hair-styling",
    name: "Hair Styling & Care",
    category: "Styling",
    tagline: "Precision cutting, silk press, volume blowouts & deep restorative therapies.",
    price: "From ₦10,000",
    duration: "60 - 90 mins",
    image: "/services/styling.jpg",
    features: [
      "Steam hydration & scalp detox treatment",
      "Signature silk press with high-gloss finish",
      "Precision cut, layering & face-framing trims",
      "Formal & bridal styling / updo artistry"
    ]
  },
  {
    id: "braiding",
    name: "Luxury Braiding",
    category: "Braids",
    tagline: "Flawless knotless braids, bohemian curls, sleek cornrows and twist artistry.",
    price: "From ₦15,000",
    duration: "3 - 5 hours",
    image: "/services/braiding.jpg",
    features: [
      "Painless, tension-free knotless box braids",
      "Boho goddess braids with human hair curls",
      "Designer stitch cornrows & tribal patterns",
      "Senegalese, passion & island twists"
    ]
  },
  {
    id: "wig-installation",
    name: "Wig Installation & Customization",
    category: "Wigs",
    tagline: "HD lace melts, glueless installs, hairline customization & revamps.",
    price: "From ₦25,000",
    duration: "90 - 120 mins",
    image: "/services/wigs.jpg",
    features: [
      "Invisible HD/Swiss lace melt & bleach knots",
      "Realistic plucked natural hairline contouring",
      "Glueless and adhesive-based secure installations",
      "Wig deep wash, conditioning, styling & revamp"
    ]
  },
  {
    id: "makeup",
    name: "Glamour Makeup",
    category: "Makeup",
    tagline: "Radiant soft glam, red-carpet perfection, bridal radiance & bespoke beauty.",
    price: "From ₦30,000",
    duration: "60 mins",
    image: "/services/makeup.jpg",
    features: [
      "Custom skin prep & radiant foundation match",
      "Soft glam, smokey eye, or cut-crease finishes",
      "Premium 3D mink lash application included",
      "Bridal, birthday photoshoot & special event packages"
    ]
  },
  {
    id: "manicure-pedicure",
    name: "Manicure & Pedicure",
    category: "Nails",
    tagline: "Indulgent spa treatments, gel polish, acrylic sculpting and nail art.",
    price: "From ₦25,000",
    duration: "45 - 75 mins",
    image: "/services/nails.jpg",
    features: [
      "Exfoliating foot soak, scrub & hot stone massage",
      "Russian precision cuticle care & shaping",
      "Long-lasting gel, builder gel (BIAB) & acrylics",
      "French tips, chrome accents & custom hand-painted art"
    ]
  }
];

export const GALLERY_ITEMS = [
  {
    id: 1,
    title: "Luxe Lace Meltdown & Styling",
    category: "Wigs",
    image: "/gallery/gallery-1.jpg",
    description: "Bespoke hairline melting with flawless, undetectable finish."
  },
  {
    id: 2,
    title: "Glamour Beauty & Hair Artistry",
    category: "Styling",
    image: "/gallery/gallery-2.jpg",
    description: "Precision styling with high-gloss thermal protection."
  },
  {
    id: 3,
    title: "13 Best Mermaid Braids",
    category: "Braids",
    image: "/gallery/gallery-3.jpg",
    description: "Mermaid braids with rich, flowing curls for a goddess look."
  },
  {
    id: 4,
    title: "Modern Elegance Manicure",
    category: "Nails",
    image: "/gallery/gallery-4.jpg",
    description: "Clean Russian shaping, gel finish, and minimalist luxury accents."
  },
  {
    id: 5,
    title: "Knotless Protective Braids",
    category: "Braids",
    image: "/gallery/gallery-5.jpg",
    description: "Zero-tension, painless parting and long-lasting sleek braids."
  },
  {
    id: 6,
    title: "Graduation & Event Braided Look",
    category: "Braids",
    image: "/gallery/gallery-6.jpg",
    description: "Stunning braided crown styling crafted for celebration days."
  },
  {
    id: 7,
    title: "12\" Bone Straight Lace Frontal",
    category: "Wigs",
    image: "/gallery/gallery-7.jpg",
    description: "100% human hair silky bone straight install with invisible lace."
  },
  {
    id: 8,
    title: "Uche Montana Radiant Soft Glam",
    category: "Makeup",
    image: "/gallery/gallery-8.jpg",
    description: "Red-carpet soft glam makeup with luminous skin and velvet lips."
  }
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Vanessa K.",
    role: "Regular Client",
    review: "Eddy transformed my natural hair with the sleekest silk press I've ever had in my life! It lasted for three weeks with zero heat damage. The salon atmosphere is so welcoming and luxurious.",
    rating: 5,
    service: "Hair Styling & Silk Press"
  },
  {
    id: 2,
    name: "Amina R.",
    role: "Bride",
    review: "The entire bridal package was phenomenal. My wig install looked like it grew right out of my scalp, and the makeup was glowy, long-lasting, and photographed like a dream!",
    rating: 5,
    service: "Wig Install & Bridal Makeup"
  },
  {
    id: 3,
    name: "Chelsea M.",
    role: "Braid Enthusiast",
    review: "Cleanest parting, zero scalp tension, and my boho curls stayed fresh for over a month. Plus the complimentary beverage and foot massage while waiting is pure luxury.",
    rating: 5,
    service: "Boho Knotless Braids"
  }
];
