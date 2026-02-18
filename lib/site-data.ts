export type ServiceCategory = "residential" | "agricultural" | "industrial" | "custom" | "protection";

export type Service = {
  slug: string;
  category: ServiceCategory;
  title: string;
  shortLabel: string;
  summary: string;
  intro: string;
  bestFor: string;
  timeline: string;
  finishes: string;
  benefits: string[];
  options: string[];
};

export type ProjectCategory = "Residential" | "Agricultural" | "Industrial";

export type Project = {
  id: string;
  title: string;
  category: ProjectCategory;
  location: string;
  challenge: string;
  solution: string;
  outcome: string;
  year: string;
};

export const siteConfig = {
  name: "Barrow Engineering",
  tagline: "Engineered for Strength. Built to Last.",
  description:
    "Carlow-based steel fabrication specialists delivering galvanized and powder-coated structures for residential, agricultural, and industrial clients across Ireland.",
  domain: "https://www.barrowengineering.ie",
  phone: "+353 59 000 0000",
  email: "quotes@barrowengineering.ie",
  hours: "Mon-Fri, 8:00-17:30",
  serviceArea: "Carlow, Kilkenny, Laois, Kildare, Wicklow, Wexford, and Tipperary",
};

export const navItems = [
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const trustMetrics = [
  { label: "Built For", value: "Irish Weather" },
  { label: "Project Types", value: "Residential to Industrial" },
  { label: "Protection", value: "Galvanized and Powder-Coated" },
  { label: "Response Time", value: "1 Business Day" },
];

export const services: Service[] = [
  {
    slug: "garden-residential-sheds",
    category: "residential",
    title: "Garden and Residential Sheds",
    shortLabel: "Residential",
    summary:
      "Durable steel sheds, garages, and home workshop units built to fit your site and usage.",
    intro:
      "Residential steel structures designed around clear spans, access requirements, and long-term weather protection.",
    bestFor: "Homeowners needing secure storage, garages, or hobby/workshop space.",
    timeline: "Typical fabrication and install in 4-8 weeks after approval.",
    finishes: "Galvanized frame with optional powder-coated external finishes.",
    benefits: [
      "Low-maintenance structures that outperform timber in Irish conditions",
      "Custom sizes and door layouts for practical day-to-day use",
      "Clean exterior finish options to match residential settings",
    ],
    options: [
      "Single or double access doors",
      "Insulated panels or ventilated cladding",
      "Integrated storage bays and partition walls",
    ],
  },
  {
    slug: "agricultural-farm-buildings",
    category: "agricultural",
    title: "Agricultural and Farm Buildings",
    shortLabel: "Agricultural",
    summary:
      "Heavy-duty farm sheds and agricultural units engineered for machinery, livestock, and feed storage.",
    intro:
      "Farm buildings designed for throughput, ventilation, and structural reliability under demanding site conditions.",
    bestFor: "Farmers and operators needing reliable, long-span agricultural buildings.",
    timeline: "Typical fabrication and install in 5-10 weeks depending on scale.",
    finishes: "Hot-dip galvanizing and powder-coated upgrades for exposed zones.",
    benefits: [
      "Optimized spans for machinery movement and workflow",
      "Weather-resistant steel systems for year-round operation",
      "Layouts tailored to livestock, storage, and multi-use operations",
    ],
    options: [
      "Ventilated ridge and side cladding options",
      "Roller and sliding access doors",
      "Future-ready expansion bay planning",
    ],
  },
  {
    slug: "industrial-commercial-units",
    category: "industrial",
    title: "Industrial and Commercial Units",
    shortLabel: "Industrial",
    summary:
      "Steel-framed industrial units and commercial buildings configured for performance, access, and longevity.",
    intro:
      "Commercial steel units developed with practical loading, operational access, and service lifecycle in mind.",
    bestFor: "Businesses requiring workshops, light industrial units, and storage facilities.",
    timeline: "Typical fabrication and install in 6-12 weeks based on project complexity.",
    finishes: "Galvanized structural members with optional architectural powder coat.",
    benefits: [
      "Engineered structural frames for high-use environments",
      "Clear specification process to reduce project risk",
      "Fast installation sequencing to support opening timelines",
    ],
    options: [
      "High-bay openings and loading access",
      "Office and mezzanine-ready frame options",
      "Integrated guttering and rainwater management",
    ],
  },
  {
    slug: "custom-steel-fabrication",
    category: "custom",
    title: "Custom Steel Fabrication",
    shortLabel: "Custom",
    summary:
      "Bespoke steel fabrication for one-off structural requirements and specialist build details.",
    intro:
      "Fabrication support for custom steel elements where off-the-shelf options are not sufficient.",
    bestFor: "Clients with site-specific requirements and non-standard geometry.",
    timeline: "Program timelines depend on detailing complexity and material scope.",
    finishes: "Raw, galvanized, or powder-coated outcomes based on specification.",
    benefits: [
      "Fabricated to exact project dimensions",
      "Detail-focused welding and fit-up",
      "Collaborative approach from concept through install",
    ],
    options: [
      "Custom brackets and support members",
      "Retrofit and modification works",
      "Specialized connection and reinforcement details",
    ],
  },
  {
    slug: "galvanized-powder-coated-structures",
    category: "protection",
    title: "Galvanized and Powder-Coated Structures",
    shortLabel: "Protection",
    summary:
      "Corrosion-resistant finishes that extend service life and maintain performance in harsh environments.",
    intro:
      "Protective finish systems that preserve structural performance and improve long-term value.",
    bestFor: "Projects exposed to moisture, corrosive conditions, or high visual standards.",
    timeline: "Integrated into fabrication workflows with schedule impacts defined at quote stage.",
    finishes: "Full galvanizing, duplex systems, and powder-coated topcoat options.",
    benefits: [
      "Reduced corrosion risk and lower maintenance burden",
      "Improved finish durability in exposed locations",
      "Consistent quality control across coating stages",
    ],
    options: [
      "Single-color and two-tone coating options",
      "Surface prep and treatment strategy by exposure class",
      "Touch-up and maintenance guidance",
    ],
  },
];

export const projects: Project[] = [
  {
    id: "proj-01",
    title: "Machinery Storage Shed",
    category: "Agricultural",
    location: "Bagenalstown, Co. Carlow",
    challenge: "Client needed weatherproof large-equipment storage with fast install window.",
    solution: "Delivered a galvanized frame with wide-span access and robust cladding package.",
    outcome: "Improved equipment protection and reduced yard congestion before winter season.",
    year: "2025",
  },
  {
    id: "proj-02",
    title: "Workshop and Garage Unit",
    category: "Residential",
    location: "Tullow, Co. Carlow",
    challenge: "Homeowner required secure combined garage and workshop on a restricted site.",
    solution: "Designed custom footprint with sectional door and internal partitioning.",
    outcome: "Created a durable multi-use unit that fits the site and daily workflow.",
    year: "2025",
  },
  {
    id: "proj-03",
    title: "Commercial Service Depot",
    category: "Industrial",
    location: "Portlaoise, Co. Laois",
    challenge: "Operator needed a steel unit with high-bay access and phased installation.",
    solution: "Fabricated staged steel package with access-first installation sequencing.",
    outcome: "Enabled earlier operations startup and efficient fleet servicing.",
    year: "2024",
  },
  {
    id: "proj-04",
    title: "Livestock Shelter Expansion",
    category: "Agricultural",
    location: "Graiguenamanagh, Co. Kilkenny",
    challenge: "Existing farm required an expansion aligned to current building line.",
    solution: "Produced compatible extension frame with ventilation-focused detailing.",
    outcome: "Increased covered capacity while maintaining practical farm circulation.",
    year: "2024",
  },
  {
    id: "proj-05",
    title: "Retail Storage Annex",
    category: "Industrial",
    location: "Naas, Co. Kildare",
    challenge: "Business needed overflow steel storage tied to existing service yard access.",
    solution: "Delivered custom steel annex with controlled access and durable coatings.",
    outcome: "Reduced off-site storage costs and improved stock turnaround.",
    year: "2023",
  },
  {
    id: "proj-06",
    title: "Garden Studio Shell",
    category: "Residential",
    location: "Wexford Town, Co. Wexford",
    challenge: "Client wanted a long-life studio shell with low maintenance requirements.",
    solution: "Installed powder-coated steel structure with insulated panel envelope.",
    outcome: "Delivered a high-performing studio envelope ready for interior fit-out.",
    year: "2023",
  },
];

export const testimonials = [
  {
    quote:
      "Straightforward process from survey to install. The finished shed is solid and exactly what we needed.",
    name: "Patrick D.",
    role: "Farm Owner, Co. Carlow",
  },
  {
    quote:
      "Clear communication and a very clean installation team. Build quality is excellent.",
    name: "Aoife M.",
    role: "Homeowner, Co. Kilkenny",
  },
  {
    quote:
      "The commercial unit was delivered on schedule and ready when operations needed to start.",
    name: "Liam K.",
    role: "Operations Manager, Co. Laois",
  },
];

export const faqs = [
  {
    question: "How quickly can you provide a quote?",
    answer:
      "Most quote requests receive a response within one business day. Complex projects may require a short follow-up call first.",
  },
  {
    question: "Do you handle both fabrication and installation?",
    answer:
      "Yes. We manage design coordination, fabrication, protective finishes, and installation as a complete delivery process.",
  },
  {
    question: "Can you build custom sizes and layouts?",
    answer:
      "Yes. Most projects are tailored to site conditions, required dimensions, and usage requirements.",
  },
  {
    question: "What areas do you cover?",
    answer:
      "We are based in Carlow and regularly deliver projects across surrounding counties including Kilkenny, Laois, Kildare, Wicklow, Wexford, and Tipperary.",
  },
];

export const counties = ["Carlow", "Kilkenny", "Laois", "Kildare", "Wicklow", "Wexford", "Tipperary"];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

export function getRelatedProjects(service: Service): Project[] {
  if (service.category === "protection") {
    return projects.slice(0, 3);
  }

  let category: ProjectCategory;
  switch (service.category) {
    case "residential":
      category = "Residential";
      break;
    case "agricultural":
      category = "Agricultural";
      break;
    case "industrial":
    case "custom":
      category = "Industrial";
      break;
    default:
      category = "Industrial";
      break;
  }

  return projects.filter((project) => project.category === category).slice(0, 3);
}
