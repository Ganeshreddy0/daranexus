import { NavLink, ServiceLocation } from "@/types";

export const NAV_LINKS: NavLink[] = [
  { label: "Services", href: "#categories" },
  { label: "Popular", href: "#popular-services" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Become a Pro", href: "#partner-with-us" },
];

export const SERVICE_LOCATIONS: ServiceLocation[] = [
  {
    id: "loc-blr",
    city: "Bengaluru",
    area: "Indiranagar, 100 Feet Road",
    fullAddress: "12th Main, HAL 2nd Stage, Indiranagar, Bengaluru 560038",
    etaMinutes: 25,
    isPopular: true,
  },
  {
    id: "loc-del",
    city: "New Delhi",
    area: "Saket, Block H",
    fullAddress: "H-37, Saket District Centre, New Delhi 110017",
    etaMinutes: 25,
    isPopular: true,
  },
  {
    id: "loc-bom",
    city: "Mumbai",
    area: "Bandra West, Pali Hill",
    fullAddress: "16th Road, Pali Hill, Bandra West, Mumbai 400050",
    etaMinutes: 30,
    isPopular: true,
  },
  {
    id: "loc-hyd",
    city: "Hyderabad",
    area: "Jubilee Hills, Road 36",
    fullAddress: "Plot 412, Jubilee Hills, Hyderabad 500033",
    etaMinutes: 28,
    isPopular: true,
  },
  {
    id: "loc-pun",
    city: "Pune",
    area: "Koregaon Park, Lane 7",
    fullAddress: "Lane 7, Koregaon Park, Pune 411001",
    etaMinutes: 35,
  },
  {
    id: "loc-gur",
    city: "Gurugram",
    area: "DLF Phase IV, Galleria",
    fullAddress: "Supermart 1, DLF Phase IV, Gurugram 122009",
    etaMinutes: 22,
  },
];

export const FOOTER_COLUMNS = {
  company: [
    { label: "About Dara Nexus", href: "#why-choose-us" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Dara Care Warranty", href: "#why-choose-us" },
    { label: "Customer Reviews", href: "#testimonials" },
    { label: "FAQ & Help Center", href: "#faq" },
  ],
  categories: [
    { label: "Deep Cleaning & Hygiene", href: "#categories" },
    { label: "Women's Salon & Spa", href: "#categories" },
    { label: "Men's Grooming & Massage", href: "#categories" },
    { label: "AC & Appliance Care", href: "#categories" },
    { label: "Electrician & Plumbing", href: "#categories" },
  ],
  partners: [
    { label: "Register as a Professional", href: "#partner-with-us" },
    { label: "Dara Academy Training", href: "#partner-with-us" },
    { label: "Pro Safety Standards", href: "#why-choose-us" },
    { label: "Get the Mobile App", href: "#app-download" },
  ],
};
