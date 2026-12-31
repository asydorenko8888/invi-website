export const company = {
  name: "IHVI LLC",
  legalName: "IHVI LLC",
  founded: 2023,
  tagline: "Reliability in Every Mile",
  supportLine: "Your cargo is in safe hands.",
  industry: "Trucking / Freight Transportation / Logistics",
  specialization: "Flatbed freight transportation",
  usdot: "4520317",
  phone: "+1 (786) 299-7727",
  phoneHref: "tel:+17862997727",
  email: "ihvillc@gmail.com",
  emailHref: "mailto:ihvillc@gmail.com",
  address: {
    street: "712 S. Oceanshore Blvd.",
    city: "Flagler Beach",
    state: "FL",
    zip: "32136",
    country: "US",
  },
  addressLine: "712 S. Oceanshore Blvd., Flagler Beach, FL 32136",
  siteUrl: "https://www.ihvillc.com",
  currentFleet: {
    trucks: 1,
    trailers: "Flatbed trailer",
    description:
      "IHVI LLC currently operates a modern semi-truck paired with a versatile flatbed trailer.",
  },
  growthPlan: {
    targetTrucks: 5,
    description:
      "Expand the fleet to approximately five modern trucks, increase transportation capacity, and serve a broader customer base while maintaining personal attention and operational discipline.",
  },
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/fleet", label: "Fleet" },
  { href: "/contact", label: "Contact" },
] as const;

export const timeline = [
  {
    period: "2023",
    title: "Company founded",
    description: "IHVI LLC founded.",
  },
  {
    period: "2023–2025",
    title: "Business development",
    description:
      "Business development and establishment of transportation operations.",
  },
  {
    period: "2026",
    title: "Active operations",
    description:
      "Active flatbed transportation operations with the company's first semi-truck.",
  },
  {
    period: "Next",
    title: "Planned expansion",
    description:
      "Planned fleet expansion and increased transportation capacity.",
  },
] as const;
